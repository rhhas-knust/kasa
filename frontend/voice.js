// Kasa's voice. Course English is recorded ahead of time (see tools/voice/README.md):
// "g" is George, who reads lessons and stories; "f" is Fable, the other person in a conversation.
// Text with no recording, such as the learner's own writing, uses the phone's voice.
const splitSentences = (text) => (text.match(/.+?(?:[.!?]+[’”"]*(?=\s|$)|$)/g) || []).map((s) => s.trim()).filter(Boolean);

// The name of a recording: the voice, then a short hash of the words. Quotes and capitals make no difference.
function clipKey(text, voice = "g") {
  const s = text.toLowerCase().replace(/[“”"]/g, "").replace(/’/g, "'").replace(/\s+/g, " ").trim();
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return `${voice}-${(4294967296 * (2097151 & b) + (a >>> 0)).toString(36)}`;
}

// A word without the marks around it, as it is said when its tile is tapped.
const bareWord = (word) => word.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");

// Everything a lesson or conversation step can say, as [text, voice], in the order it is needed.
const stepLines = (step) => [
  [step.them, "f"],
  [step.say, "g"],
  [step.goal, "g"],
  [step.prompt, "g"],
  [step.hint, "g"],
  [step.text, "g"],
  [step.sentence, "g"], // "___" is recorded as a short tone
  ...(step.examples || []).map((ex) => [ex, "g"]),
  ...(step.options || []).map((option) => [option, "g"]),
  ...(step.kind === "build" ? step.target.split(" ").map((word) => [bareWord(word), "g"]) : []),
  [step.target, "g"],
  [step.kind === "gap" && step.sentence.replace("___", step.options[0]), "g"]
].filter(([text]) => text);

const VOICE_CACHE = "kasa-voice-1"; // change the number when a recording is replaced
const voicePlayer = typeof Audio === "undefined" ? null : new Audio();
let voiceRun = 0;

if (voicePlayer) {
  // Phones only let a page play sound later on if the player was first used during a tap.
  const silence = "data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==";
  addEventListener("pointerup", () => { voicePlayer.src = silence; voicePlayer.play().catch(() => {}); }, { once: true, capture: true });
  if ("caches" in window) {
    caches.keys().then((keys) => keys.filter((k) => k.startsWith("kasa-voice-") && k !== VOICE_CACHE).forEach((k) => caches.delete(k))).catch(() => {});
  }
}

const clipFor = (sentence, voice, slow) => {
  const key = clipKey(sentence, voice);
  // Single words have no slow recording.
  return CLIPS.has(key) ? `audio/${key}${slow && /\s/.test(sentence) ? "s" : ""}.mp3` : null;
};

// Gets a recording from this phone, or downloads and keeps it.
async function loadClip(url) {
  const cache = "caches" in window ? await caches.open(VOICE_CACHE).catch(() => null) : null;
  const kept = cache && await cache.match(url);
  if (kept) return kept.blob();
  const res = await fetch(url, { signal: AbortSignal.timeout?.(8000) });
  if (!res.ok) throw new Error(`Recording not found: ${url}`);
  if (cache) await cache.put(url, res.clone()).catch(() => {});
  return res.blob();
}

// Downloads recordings that will be needed soon. lines: [[text, voice], …]
async function prepareVoice(lines) {
  if (navigator.connection?.saveData) return;
  for (const [text, voice] of lines) {
    for (const sentence of splitSentences(text)) {
      const url = clipFor(sentence, voice, false);
      if (url) { try { await loadClip(url); } catch { return; } }
    }
  }
}

function stopSpeaking() {
  voiceRun++;
  if (voicePlayer) voicePlayer.pause();
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  markSentence(-1);
  document.querySelectorAll(".reading").forEach((el) => el.classList.remove("reading"));
}

// text is a string, or [[text, voice], …] for a conversation.
// onSentence, if given, is called with the number of each sentence as it starts, and with -1 at the end.
function speakEnglish(text, rate = 1.0, onSentence, voice = "g") {
  stopSpeaking();
  const lines = (Array.isArray(text) ? text : [[text, voice]]).flatMap(([t, v]) => splitSentences(t).map((sentence) => [sentence, v]));
  const urls = lines.map(([sentence, v]) => clipFor(sentence, v, rate < 0.8));
  const sentences = lines.map(([sentence]) => sentence);
  // One voice throughout: if any sentence has no recording, the phone reads them all.
  if (urls.length && urls.every(Boolean)) playClips(urls, sentences, rate, onSentence);
  else phoneSpeak(sentences, rate, onSentence);
}

// Reads the parts of a question one after another: [[text, voice, element], …].
// The element, if there is one, is marked while its text is read.
function readParts(parts, rate = 0.92) {
  const owners = parts.flatMap(([text, , el]) => splitSentences(text).map(() => el));
  speakEnglish(parts, rate, (i) => {
    owners.forEach((el) => el?.classList.remove("reading"));
    owners[i]?.classList.add("reading");
  });
}

async function playClips(urls, sentences, rate, onSentence) {
  const run = voiceRun;
  for (let i = 0; i < urls.length; i++) {
    let src;
    try {
      const clip = loadClip(urls[i]);
      if (urls[i + 1]) loadClip(urls[i + 1]).catch(() => {});
      src = URL.createObjectURL(await clip);
    } catch {
      if (run === voiceRun) phoneSpeak(sentences, rate, onSentence, i);
      return;
    }
    if (run !== voiceRun) { URL.revokeObjectURL(src); return; }
    try {
      voicePlayer.src = src;
      const over = new Promise((done, failed) => {
        voicePlayer.onended = voicePlayer.onpause = done;
        voicePlayer.onerror = failed;
      });
      over.catch(() => {});
      if (onSentence) onSentence(i);
      await voicePlayer.play();
      await over;
    } catch (error) {
      if (run !== voiceRun) return;
      if (error?.name === "NotAllowedError") { if (onSentence) onSentence(-1); return; } // no tap yet: stay quiet
      phoneSpeak(sentences, rate, onSentence, i);
      return;
    } finally {
      URL.revokeObjectURL(src);
    }
    if (run !== voiceRun) return;
  }
  if (onSentence) onSentence(-1);
}

function phoneSpeak(sentences, rate, onSentence, from = 0) {
  if (!("speechSynthesis" in window)) {
    showToast("Audio playback is not available on this device.");
    return;
  }
  const voices = window.speechSynthesis.getVoices();
  const gb = voices.find((v) => v.lang.replace("_", "-") === "en-GB") || voices.find((v) => v.lang.startsWith("en"));
  // One sentence at a time: some phones stop speaking part-way through long text.
  sentences.forEach((sentence, i) => {
    if (i < from) return;
    const u = new SpeechSynthesisUtterance(sentence.replace(/_+/g, "…"));
    u.lang = "en-GB";
    u.rate = rate;
    if (gb) u.voice = gb;
    if (onSentence) {
      u.onstart = () => onSentence(i);
      if (i === sentences.length - 1) u.onend = () => onSentence(-1);
    }
    window.speechSynthesis.speak(u);
  });
}
