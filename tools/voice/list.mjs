// Lists every recording the course needs: node tools/voice/list.mjs > lines.json
import fs from "node:fs";
const dir = new URL("../../frontend/", import.meta.url);
const read = (f) => fs.readFileSync(new URL(f, dir), "utf8");
const stubs = "const window = {}, addEventListener = () => {}, CLIPS = new Set(); var Audio;";
const { bareWord, STAGES, STORIES, TALKS, TOPICS, WRITING, DAY_PHRASES, splitSentences, clipKey, stepLines } =
  new Function(`${stubs}${read("voice.js")}${read("course.js")};return { bareWord, STAGES, STORIES, TALKS, TOPICS, WRITING, DAY_PHRASES, splitSentences, clipKey, stepLines }`)();
const out = new Map();
const add = (text, voice) => splitSentences(text).forEach((s) => {
  const key = clipKey(s, voice);
  if (!out.has(key)) out.set(key, { key, text: s, word: !/\s/.test(s) });
});
// Every word that can be tapped.
const addWords = (...texts) => texts.forEach((text) => (text || "").split(/\s+/).forEach((w) => { const word = bareWord(w); if (/\p{L}/u.test(word)) add(word, "g"); }));
[...STAGES.flatMap((s) => s.lessons), ...TALKS].forEach((l) => l.steps.forEach((step) => stepLines(step).forEach(([t, v]) => add(t, v))));
DAY_PHRASES.forEach((g) => g.phrases.forEach((p) => add(p, "g")));
STORIES.forEach((s) => {
  s.text.split("\n\n").forEach((p) => add(p, "g"));
  addWords(s.text, s.title, s.write);
  s.questions.forEach(({ q, options }) => [q, ...options].forEach((t) => add(t, "g")));
  add(s.write || "What happened in the story? Tell it in your own words.", "g");
});
TOPICS.forEach(([question]) => add(question, "g"));
WRITING.forEach((task) => add(task.scene, "g"));
add("Write anything: a message, a letter or a post. Kasa checks it, then you send it yourself.", "g");
[...STAGES.flatMap((s) => s.lessons), ...TALKS].forEach((l) => l.steps.forEach((step) =>
  addWords(l.scene, step.them, step.say, step.goal, step.prompt, step.hint, step.title, step.text, step.sentence, step.target, step.why, ...(step.options || []), ...(step.examples || []))));
TOPICS.forEach(([question]) => addWords(question));
WRITING.forEach((t) => addWords(t.title, t.scene, t.example, ...t.parts.map((p) => p.goal)));
addWords("Not quite. Try another one. Listen again and. Yes, that's right. The right answer is. Write anything a letter or a post Kasa checks it then you send it yourself.");
console.log(JSON.stringify([...out.values()]));
