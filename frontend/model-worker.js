// Runs the Twi models trained in rhhas-knust/Video-Compressor (Ketewa) on this device:
//   twi-en   Twi -> English translation (Marian, int8)
//   twi-asr  Twi speech recognition (Whisper base, int8)
// The page starts each download; files are then kept in a browser cache.
const LIBRARY_URL = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.0/dist/transformers.min.js";
const TASKS = { "twi-en": "translation", "twi-asr": "automatic-speech-recognition" };
const MAX_WORDS = 50;

// Look-alike letters some keyboards produce -> the Twi letters the models were trained on.
const LOOKALIKES = { "ԑ": "ɛ", "Ԑ": "Ɛ", "ε": "ɛ", "ᴐ": "ɔ", "Ↄ": "Ɔ", "ↄ": "ɔ" };

// Set by the page's first message.
let modelHost = "";
let modelCache = "";

let libraryPromise = null;
const pipelines = {};

function loadLibrary() {
  if (!libraryPromise) {
    libraryPromise = (async () => {
      // Saved next to the models so the service worker can serve it offline.
      const cache = await caches.open(modelCache);
      if (!(await cache.match(LIBRARY_URL))) await cache.add(LIBRARY_URL);
      const lib = await import(LIBRARY_URL);
      lib.env.allowLocalModels = false;
      lib.env.remoteHost = modelHost;
      lib.env.remotePathTemplate = "{model}/";
      lib.env.cacheKey = modelCache;
      return lib;
    })();
    libraryPromise.catch(() => { libraryPromise = null; });
  }
  return libraryPromise;
}

function loadPipeline(name) {
  if (!pipelines[name]) {
    const files = {};
    const onProgress = (e) => {
      if (e.status !== "progress") return;
      files[e.file] = e.loaded;
      self.postMessage({ progress: name, loaded: Object.values(files).reduce((a, b) => a + b, 0) });
    };
    pipelines[name] = loadLibrary().then((lib) =>
      lib.pipeline(TASKS[name], name, { dtype: "q8", device: "wasm", progress_callback: onProgress })
    );
    pipelines[name].catch(() => { delete pipelines[name]; });
  }
  return pipelines[name];
}

function splitText(text) {
  const clean = text.normalize("NFC").replace(/[ԑԐεᴐↃↄ]/g, (c) => LOOKALIKES[c]);
  const pieces = [];
  for (const sentence of clean.match(/[^.!?\n]+[.!?]*/g) || []) {
    const words = sentence.trim().split(/\s+/).filter(Boolean);
    for (let i = 0; i < words.length; i += MAX_WORDS) pieces.push(words.slice(i, i + MAX_WORDS).join(" "));
  }
  return pieces;
}

async function translate(text) {
  const translator = await loadPipeline("twi-en");
  const out = [];
  // One at a time: batching pads the inputs, which shifts the int8 model's output.
  for (const piece of splitText(text)) {
    const [result] = await translator(piece, { max_new_tokens: 128 });
    out.push(result.translation_text.trim());
  }
  return out.join(" ");
}

async function transcribe(audio) {
  const recogniser = await loadPipeline("twi-asr");
  // Whisper has no Twi token; the model was trained on the Yoruba slot.
  const result = await recogniser(audio, { language: "yoruba", task: "transcribe", return_timestamps: false });
  return result.text.trim();
}

self.onmessage = async ({ data: { id, action, payload } }) => {
  if (action === "configure") {
    modelHost = payload.host;
    modelCache = payload.cache;
    return;
  }
  try {
    let result = null;
    if (action === "load") await loadPipeline(payload);
    else if (action === "translate") result = await translate(payload);
    else if (action === "transcribe") result = await transcribe(payload);
    self.postMessage({ id, result });
  } catch (error) {
    self.postMessage({ id, error: String((error && error.message) || error) });
  }
};
