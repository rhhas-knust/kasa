// Lists every recording the course needs: node tools/voice/list.mjs > lines.json
import fs from "node:fs";
const dir = new URL("../../frontend/", import.meta.url);
const read = (f) => fs.readFileSync(new URL(f, dir), "utf8");
const stubs = "const window = {}, addEventListener = () => {}, CLIPS = new Set(); var Audio;";
const { STAGES, STORIES, TALKS, DAY_PHRASES, splitSentences, clipKey, stepLines } =
  new Function(`${stubs}${read("voice.js")}${read("course.js")};return { STAGES, STORIES, TALKS, DAY_PHRASES, splitSentences, clipKey, stepLines }`)();
const out = new Map();
const add = (text, voice, word = false) => splitSentences(text).forEach((s) => {
  const key = clipKey(s, voice);
  if (!out.has(key)) out.set(key, { key, text: s, word });
  else if (!word) out.get(key).word = false;
});
[...STAGES.flatMap((s) => s.lessons), ...TALKS].forEach((l) => l.steps.forEach((step) => stepLines(step).forEach(([t, v]) => add(t, v))));
DAY_PHRASES.forEach((g) => g.phrases.forEach((p) => add(p, "g")));
STORIES.forEach((s) => {
  s.text.split("\n\n").forEach((p) => add(p, "g"));
  s.text.split(/\s+/).forEach((w) => { const word = w.replace(/[^\w'-]/g, ""); if (word) add(word, "g", true); });
});
console.log(JSON.stringify([...out.values()]));
