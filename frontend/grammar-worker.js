// Runs the Harper grammar checker (Apache-2.0, https://writewithharper.com) on this device.
// What the learner writes is never sent anywhere: only the checker itself is downloaded, once.
const HOST = "https://cdn.jsdelivr.net/npm/harper.js@3.2.0/dist/";
const CACHE = "kasa-grammar-3.2.0";
// Each file must match its hash, or the browser refuses it. Change the version and the hashes together.
const FILES = {
  "BinaryModule-DMhzYB6c.js": "sha384-Cw+f/bw23i8Gy2ipz6M5hdER0RRZ6Q4EL5TgfXarIWEk8pZZEsloUsZCdjsOHRc/",
  "index.js": "sha384-zLvtQiJ9DyLR8tXTRcBTzH0TIWjj96R2/mjzTTtq8xg5wzAFXywgczCTti2MukxE",
  "slimBinary.js": "sha384-+mDOnYru9A7FRvoJ7qX+rCQlcy8TgIajpWE6e7iQMOi0+5ytdTUlgjurj+hMeP6k",
  "harper_wasm_slim_bg.wasm": "sha384-1gmJdK1HVAamiDOvLR3jLOw9BrtPIalazHCBltMbIb78CEReIQU/PZ2XcL+whGwW"
};

let checker = null;

async function saved() {
  const cache = await caches.open(CACHE);
  const found = await Promise.all(Object.keys(FILES).map((name) => cache.match(HOST + name)));
  return found.every(Boolean);
}

// A phone connection often drops for a moment, so try three times.
async function download(url, integrity) {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, { integrity, cache: attempt > 1 ? "reload" : "default" });
      if (!response.ok) throw new Error(`Download failed: ${response.status}`);
      return response;
    } catch (error) {
      if (attempt === 3) throw error;
      await new Promise((resolve) => setTimeout(resolve, attempt * 1000));
    }
  }
}

async function load() {
  const cache = await caches.open(CACHE);
  for (const [name, integrity] of Object.entries(FILES)) {
    if (await cache.match(HOST + name)) continue;
    await cache.put(HOST + name, await download(HOST + name, integrity));
  }
  // The service worker answers these from the cache, so this works offline.
  const { LocalLinter, Dialect } = await import(`${HOST}index.js`);
  const { slimBinary } = await import(`${HOST}slimBinary.js`);
  const linter = new LocalLinter({ binary: slimBinary, dialect: Dialect.British });
  await linter.setup();
  return linter;
}

function getChecker() {
  if (!checker) {
    checker = load();
    checker.catch(() => { checker = null; });
  }
  return checker;
}

async function check(text) {
  const linter = await getChecker();
  const lints = await linter.lint(text, { language: "plaintext" });
  return lints.map((lint) => {
    const span = lint.span();
    const problem = lint.get_problem_text();
    return {
      start: span.start,
      end: span.end,
      problem,
      kind: lint.lint_kind(),
      // Suggestion kinds: 0 replace, 1 remove, 2 insert after.
      fixes: lint.suggestions().slice(0, 3).map((s) => (s.kind() === 1 ? "" : s.kind() === 2 ? problem + s.get_replacement_text() : s.get_replacement_text()))
    };
  });
}

const actions = { saved, load: () => getChecker().then(() => true), check };

self.onmessage = async ({ data: { id, action, payload } }) => {
  try {
    self.postMessage({ id, result: await actions[action](payload) });
  } catch (error) {
    self.postMessage({ id, error: String(error && error.message || error) });
  }
};
