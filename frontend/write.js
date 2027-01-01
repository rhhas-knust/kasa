// The Write tab, and the checker used wherever the learner types. Loaded after course.js and art.js.
// It uses helpers from index.html, which are ready by the time any of this runs.

// ---------- Checking English ----------
// Two checks work together: the small rules below, always there, and the Harper checker, downloaded once.
// An issue is { start, end, fixes, why, spelling }. "fixes" holds the replacements, best first.

const NUMBER_WORDS = "two|three|four|five|six|seven|eight|nine|ten|many|several";
const PLURALS = { brother: "brothers", sister: "sisters", child: "children", boy: "boys", girl: "girls", friend: "friends", customer: "customers", book: "books", biscuit: "biscuits", sweet: "sweets", bottle: "bottles", day: "days", week: "weeks", month: "months", year: "years", problem: "problems", question: "questions", cedi: "cedis" };
const ING = { go: "going", come: "coming", sell: "selling", work: "working", cook: "cooking", eat: "eating", buy: "buying", wait: "waiting", do: "doing", make: "making", write: "writing", look: "looking", ask: "asking", talk: "talking", live: "living", pray: "praying", feel: "feeling", think: "thinking" };
const PAST = { go: "went", sell: "sold", buy: "bought", come: "came", eat: "ate", cook: "cooked", take: "took", give: "gave", meet: "met", write: "wrote", call: "called", visit: "visited", close: "closed", bring: "brought" };
const EATEN = { eat: "eaten", ate: "eaten", go: "gone", went: "gone", do: "done", did: "done", see: "seen", saw: "seen", come: "come", came: "come", wrote: "written", write: "written", took: "taken", take: "taken" };
const words = (map) => Object.keys(map).join("|");

const bigFirst = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// Names and places, then food and everyday words, that an English dictionary does not know.
const NAMES = ("kwame kwasi kwadwo kwabena kwaku yaw kofi kwesi akosua adwoa abena akua yaa afia ama esi efua ekua adjoa araba mansa kojo kobina ebo mensah owusu boateng osei asante addo ofori appiah agyemang " +
  "accra kumasi tamale takoradi sekondi tema sunyani koforidua ghana").split(" ");
const LOCAL_WORDS = new Set([...NAMES, ...("orpah boaz naomi elisha goliath bethlehem jericho nana naa nii maame papa cedi cedis pesewa pesewas ghanaian ghanaians twi fante ewe akwaaba medaase " +
  "waakye kenkey banku fufu kelewele jollof shito gari koko kontomire abenkwan trotro tro momo susu kente mum mums dvla nhis ecg").split(" ")]);

// [pattern, how to fix the match, why]. Keep these to mistakes that are wrong every time.
const RULES = [
  [/\bchildrens\b(?!['’])/gi, () => "children", "“Children” already means more than one child."],
  [/\bpeoples\b(?!['’])/gi, () => "people", "“People” already means more than one person."],
  [/(?:^|[.!?\n]\s*|\b(?:and|because|but|when) )(?:my|our|your|the|these) (?:children|childrens|people|peoples) (?:is|was|has)\b/gi, (m) => m.replace(/childrens/i, "children").replace(/peoples/i, "people").replace(/\bis$/i, "are").replace(/\bwas$/i, "were").replace(/\bhas$/i, "have"), "“Children” and “people” mean more than one."],
  [/\bhow is you\b/gi, (m) => m.replace(/is/i, "are"), "Use “are” with “you”."],
  [new RegExp(`\\bI(?: am|['’]m) (${words(ING)})\\b`, "gi"), (m, verb) => m.slice(0, -verb.length) + ING[verb.toLowerCase()], "After “am”, the action word ends in -ing."],
  [new RegExp(`\\b(?:I|you|we|they) have (${words(EATEN).replace("come|", "")})\\b(?! to\\b)`, "gi"), (m, verb) => m.slice(0, -verb.length) + EATEN[verb.toLowerCase()], "This word changes after “have”."],
  [new RegExp(`\\bhave you (${words(EATEN).replace("come|", "")})\\b`, "gi"), (m, verb) => m.slice(0, -verb.length) + EATEN[verb.toLowerCase()], "This word changes after “have”."],
  [/\bthere is (?=(?:many|several|two|three|four|five|six|seven|eight|nine|ten)\b)/gi, (m) => m.replace(/is/i, "are"), "Use “there are” for more than one."],
  [/\bhow much is (?=(?:these|those)\b)/gi, (m) => m.replace(/is/i, "are"), "“These” and “those” mean more than one, so use “are”."],
  [new RegExp(`\\b(?:${NUMBER_WORDS}) (${words(PLURALS)})\\b(?![-'’]| old\\b)`, "gi"), (m, noun) => m.slice(0, -noun.length) + PLURALS[noun.toLowerCase()], "More than one, so this word changes."],
  [/\b(?:help|give|tell|show) we\b(?! )/gi, (m) => m.replace(/we$/i, "us"), "After an action word, “we” becomes “us”."],
  [/\bfor you (?=(?:help|time|support|answer|reply|kindness)\b)/gi, (m) => m.replace(/you/i, "your"), "Use “your” before a thing that belongs to someone."],
  [/\bin my (?:own )?opinion,? I think\b/gi, () => "I think", "“In my opinion” and “I think” mean the same. One is enough."],
  [/\b(?:my|your|his|her|our|their) (?:son|daughter|mother|father|sister|brother|husband|wife|child) (?:he|she) /gi, (m) => m.replace(/(?:he|she) $/i, ""), "Say the person once: “my son came”, not “my son he came”."],
  [new RegExp(`\\b(?:${NAMES.join("|")})\\b`, "g"), (m) => bigFirst(m), "Names begin with a big letter."],
  [/\bi\b(?=[ '’])(?!['’]s)/g, () => "I", "“I” is always a big letter."],
  [/\bgood (?:morning|afternoon|evening) how\b/gi, (m) => m.replace(/ how$/i, ", how"), "Put a small stop between the greeting and the question."],
  [/ +(?=[,.!?](?:\s|$))/g, () => "", "No space before this mark."]
];


const KIND_WHY = { Agreement: "This word should match the person or thing.", Spelling: "Check the spelling.", Typo: "Check the spelling.", Capitalization: "Check the big and small letters.", Punctuation: "Check the marks, like . , ?", Repetition: "This word is there twice.", Grammar: "This form is not right here." };
const HELPFUL_KINDS = ["Agreement", "Capitalization", "Grammar", "Miscellaneous", "Punctuation", "Repetition", "Spelling", "Typo", "Usage", "WordChoice", "WordOrder"];

const startsSentence = (text, at) => /(?:^|[.!?\n]["”]?)\s*["“]?$/.test(text.slice(0, at));

function ruleIssues(text) {
  const issues = [];
  for (const [pattern, fix, why] of RULES) {
    for (const match of text.matchAll(pattern)) {
      issues.push({ start: match.index, end: match.index + match[0].length, fixes: [fix(...match)], why });
    }
  }
  // "Yesterday I sell": in a sentence about a finished time, the action words change.
  for (const sentence of text.matchAll(/[^.!?\n]+/g)) {
    if (!/\b(?:yesterday|last (?:night|week|month|year)|ago)\b/i.test(sentence[0]) || /\b(?:every|always|usually|often|now|today|tomorrow|did|if)\b/i.test(sentence[0])) continue;
    for (const match of sentence[0].matchAll(new RegExp(`\\b(I|we|they|he|she)((?: am| is| are|['’]m)?) (${words(PAST)})\\b`, "gi"))) {
      const start = sentence.index + match.index;
      issues.unshift({ start, end: start + match[0].length, fixes: [`${match[1]} ${PAST[match[3].toLowerCase()]}`], why: "It is finished, so use the past." });
    }
  }
  for (const issue of issues) if (startsSentence(text, issue.start)) issue.fixes = issue.fixes.map(bigFirst);
  for (const match of text.matchAll(/(?:^|[.!?]\s+|\n\s*)([a-z])(?=[\w'’]*)/g)) {
    const at = match.index + match[0].length - 1;
    if (/\b[a-z]\.[a-z]\.\s+$/i.test(text.slice(0, at))) continue; // after "a.m."
    const word = text.slice(at).match(/^[\w'’]+/)[0];
    issues.push({ start: at, end: at + word.length, fixes: [word[0].toUpperCase() + word.slice(1)], why: "Begin a sentence with a big letter." });
  }
  // A message in one piece should end with a mark. Letters end with a name, so they are left alone.
  const end = text.trimEnd();
  if (end && !end.includes("\n") && end.split(" ").length > 2 && /[\w'’]$/.test(end) && !/[.!?]\s+[A-Z][\w'’]*$/.test(end)) {
    const lastSentence = end.split(/[.!?]\s+/).pop();
    const question = /\bhow (?:are|is) (?:you|your)\b[^,]*$/i.test(lastSentence) || /^(?:good \w+,? |hello,? |hi,? )?(?:how|what|when|where|which|who|why|do|does|did|can|could|would|will|are|is|have|has) /i.test(lastSentence);
    const word = end.match(/[\w'’]+$/)[0];
    issues.push({ start: end.length - word.length, end: end.length, fixes: [word + (question ? "?" : ".")], why: question ? "A question ends with a question mark." : "End with a full stop." });
  }
  return issues;
}

// Joins both checks, in reading order and without two answers for the same words.
function mergeIssues(text, own, harper) {
  const known = new Set(loadJSON(STORAGE_KEYS.knownWords, []));
  const extra = harper.filter((issue) => {
    if (!HELPFUL_KINDS.includes(issue.kind)) return false;
    const problem = text.slice(issue.start, issue.end);
    if (problem !== issue.problem) return false;
    const word = problem.toLowerCase().replace(/['’]s$/, "");
    if (LOCAL_WORDS.has(word) || known.has(word)) return false;
    // "bank card" and "bankcard" are both fine.
    const fixes = issue.fixes.filter((f) => f !== problem && f !== problem.replace(/ /g, ""))
      .map((f) => (startsSentence(text, issue.start) ? bigFirst(f) : f));
    if (!fixes.length) return false;
    // A doubled or missing letter is the most common slip, so that suggestion goes first.
    const plain = (w) => w.toLowerCase().replace(/(.)\1/g, "$1");
    issue.fixes = fixes.sort((x, y) => (plain(y) === plain(problem)) - (plain(x) === plain(problem)));
    issue.spelling = issue.kind === "Spelling" || issue.kind === "Typo";
    issue.why = KIND_WHY[issue.kind] || "This is not the usual way to say it.";
    if (!issue.spelling) return true;
    return !/^[A-Z]/.test(problem) || startsSentence(text, issue.start); // a name in the middle of a sentence
  });
  const taken = [];
  for (const issue of [...own, ...extra]) {
    if (!taken.some((t) => issue.start < t.end && t.start < issue.end || issue.start === t.start)) taken.push(issue);
  }
  return taken.sort((a, b) => a.start - b.start);
}

let grammarWorker = null;
let grammarReady = false;
let grammarCalls = 0;
const grammarWaiting = new Map();

function askGrammar(action, payload) {
  if (!grammarWorker) {
    grammarWorker = new Worker("grammar-worker.js", { type: "module" });
    grammarWorker.onmessage = ({ data }) => {
      const call = grammarWaiting.get(data.id);
      grammarWaiting.delete(data.id);
      if (data.error) call.reject(new Error(data.error));
      else call.resolve(data.result);
    };
    grammarWorker.onerror = () => {
      grammarWaiting.forEach((call) => call.reject(new Error("The checker stopped")));
      grammarWaiting.clear();
      grammarWorker = null;
      grammarReady = false;
    };
  }
  return new Promise((resolve, reject) => {
    const id = ++grammarCalls;
    grammarWaiting.set(id, { resolve, reject });
    grammarWorker.postMessage({ id, action, payload });
  });
}

const canCheckGrammar = () => Boolean(window.Worker && window.caches && navigator.serviceWorker);

async function loadGrammar() {
  await navigator.serviceWorker.ready;
  await askGrammar("load");
  grammarReady = true;
}

// Starts the checker if it was downloaded before. Never downloads by itself.
async function wakeGrammar() {
  if (grammarReady || !canCheckGrammar()) return;
  if (await askGrammar("saved")) await loadGrammar();
}

async function checkEnglish(text) {
  let harper = [];
  if (grammarReady) {
    try { harper = await askGrammar("check", text); } catch (error) { console.error(error); }
  }
  return mergeIssues(text, ruleIssues(text), harper);
}

// The text with every sure fix made. Spelling is left out: only the writer knows the word they meant.
async function correctedText(text) {
  let better = text;
  for (let round = 0; round < 3; round++) { // one fix can uncover another
    const issues = (await checkEnglish(better)).filter((issue) => !issue.spelling);
    if (!issues.length) break;
    better = issues.reduceRight((out, { start, end, fixes }) => out.slice(0, start) + fixes[0] + out.slice(end), better);
  }
  return better;
}

// ---------- The Write tab ----------
const writeListView = document.getElementById("writeListView");
const writePadView = document.getElementById("writePadView");
const writePad = document.getElementById("writePad");
const PEN = '<path d="M4 20l1.500-5L16 4.500l3.500 3.500L9 18.500z"></path>';
let writingTask = null;
let writeIssues = [];
let writeFrom = "write";

const FREE_TASK = { id: "free", title: "Your own message", scene: "Write anything: a message, a letter or a post. Kasa checks it, then you send it yourself.", parts: [] };

const topicTask = ([question, starters]) => ({ id: `topic-${TOPICS.findIndex((t) => t[0] === question)}`, title: question, scene: "Write four or five sentences.", parts: [], starters });
const storyTask = (story) => ({ id: `about-${story.id}`, title: story.title, scene: story.write || "What happened in the story? Tell it in your own words.", parts: [] });
const loadWriting = () => ({ drafts: {}, done: [], ...loadJSON(STORAGE_KEYS.writing, {}) });

function saveWriting(change) {
  const writing = loadWriting();
  change(writing);
  localStorage.setItem(STORAGE_KEYS.writing, JSON.stringify(writing));
}

function renderWrite() {
  writeListView.hidden = false;
  writePadView.hidden = true;
  const { drafts, done } = loadWriting();
  const topic = topicTask(todaysTopic());
  const row = (t) => `
    <button type="button" class="row" data-task="${t.id}">
      <span class="txt"><strong>${escapeHTML(t.title)}</strong><span>${drafts[t.id] && !done.includes(t.id) ? "You started this" : escapeHTML(t.scene)}</span></span>
      ${done.includes(t.id) ? doneMark : ""}
    </button>`;
  writeListView.innerHTML = `
    <button type="button" class="question-card" data-task="free">
      <span class="mic-dot">${icon(PEN)}</span>
      <span><small>${drafts.free ? "Go on with" : "Write and check"}</small><strong>Your own message</strong></span>
    </button>
    <h2 class="list-title">Today's question</h2>
    <div class="row-list">${row(topic)}</div>
    ${WRITING_GROUPS.map(([group, title]) => `<h2 class="list-title">${title}</h2><div class="row-list">${WRITING.filter((t) => t.group === group).map(row).join("")}</div>`).join("")}`;
  writeListView.querySelectorAll("[data-task]").forEach((btn) => btn.addEventListener("click", () => {
    const { task: id } = btn.dataset;
    openWriting(id === "free" ? FREE_TASK : id === topic.id ? topic : WRITING.find((t) => t.id === id));
  }));
}

function openWriting(chosen, from = "write") {
  writingTask = chosen;
  writeFrom = from;
  switchScreen("write");
  setNow({ task: chosen.id, from });
  setFocus(true);
  writeListView.hidden = true;
  writePadView.hidden = false;
  const starters = chosen.starters ? chosen.starters.map((s) => s.replace(/…/g, "").trim() + " ") : chosen.parts.map((p) => p.start);
  document.getElementById("writeTitle").innerHTML = wordsHTML(chosen.title);
  document.getElementById("writeScene").innerHTML = wordsHTML(chosen.scene);
  document.getElementById("writeParts").innerHTML = chosen.parts.map((p) => `<li><span class="dot" aria-hidden="true">${icon(TICK, 18)}</span>${wordsHTML(p.goal)}<span class="sr-only"></span></li>`).join("");
  document.getElementById("writeStarters").innerHTML = starters.length ? `
    <details class="look-back"><summary>Help me begin</summary>
      <div class="chips">${starters.map((s, i) => `<button type="button" class="chip" data-start="${i}">${escapeHTML(s.trim())}\u00a0…</button>`).join("").replace(/([.?!,])\u00a0…/g, "$1")}</div>
    </details>` : "";
  document.getElementById("writeExample").innerHTML = chosen.example ? `
    <details class="look-back"><summary>See an example</summary><p class="example">${wordsHTML(chosen.example)}</p></details>` : "";
  document.querySelectorAll("#writeStarters [data-start]").forEach((btn) => btn.addEventListener("click", () => {
    const before = writePad.value;
    setPad(before + (before && !/\s$/.test(before) ? " " : "") + starters[Number(btn.dataset.start)]);
    writePad.focus();
    writePad.setSelectionRange(writePad.value.length, writePad.value.length);
  }));
  setPad(loadWriting().drafts[chosen.id] || "");
  window.scrollTo(0, 0);
  speakEnglish(chosen.starters ? chosen.title : chosen.scene, 0.92);
  wakeGrammar().catch((error) => console.error(error));
}

function setPad(text) {
  writePad.value = text;
  padChanged();
}

// Runs on every change: keeps the draft, grows the box and ticks what is already there.
function padChanged() {
  const text = writePad.value;
  saveWriting((w) => { if (text.trim()) w.drafts[writingTask.id] = text; else delete w.drafts[writingTask.id]; });
  writePad.style.height = "auto";
  writePad.style.height = `${writePad.scrollHeight + 4}px`;
  document.querySelectorAll("#writeParts li").forEach((li, i) => {
    const there = Boolean(text.trim()) && answersGoal([writingTask.parts[i].keys], text);
    li.classList.toggle("on", there);
    li.querySelector(".sr-only").textContent = there ? ", done" : "";
  });
  document.getElementById("writeResult").innerHTML = "";
  document.getElementById("checkWritingBtn").textContent = "Check my writing";
}

async function checkWriting() {
  const text = writePad.value;
  if (!text.trim()) { showToast("Write something first."); writePad.focus(); return; }
  stopAudio();
  const button = document.getElementById("checkWritingBtn");
  button.disabled = true;
  writeIssues = await checkEnglish(text);
  button.disabled = false;
  if (writePad.value !== text) return; // still typing
  if (text.trim().split(/\s+/).length >= 5) {
    saveWriting((w) => { if (writingTask.id !== "free" && !w.done.includes(writingTask.id)) w.done.push(writingTask.id); });
    markPractice();
  }
  renderIssues();
  button.textContent = "Check again";
  document.getElementById("writeResult").scrollIntoView({ block: "start", behavior: "smooth" });
}

function renderIssues() {
  const text = writePad.value;
  const missing = writingTask.parts.filter((p) => !answersGoal([p.keys], text));
  const shown = writeIssues.slice(0, 5); // more than this at once is discouraging
  const more = writeIssues.length - shown.length;
  const getChecker = canCheckGrammar() && !grammarReady ? `
    <div class="note">
      <p>Get the full checker to find more mistakes (8 MB, once). Your writing stays on this phone.</p>
      <button type="button" id="getCheckerBtn" class="btn btn-block">Get the checker</button>
    </div>` : "";
  document.getElementById("writeResult").innerHTML = `
    <h2 class="list-title" id="writeSummary" role="status">${shown.length ? (writeIssues.length === 1 ? "One thing to look at" : `${writeIssues.length} things to look at`) : "I found nothing to fix"}</h2>
    ${shown.map((issue, i) => {
      const before = text.slice(0, issue.start).split(/[.!?\n]/).pop().split(" ").slice(-4).join(" ");
      const after = text.slice(issue.end).split(/[.!?\n]/)[0].split(" ").slice(0, 4).join(" ");
      return `
        <div class="fix">
          <p class="line">${escapeHTML(before)}<mark>${escapeHTML(text.slice(issue.start, issue.end)) || "&nbsp;"}</mark>${escapeHTML(after)}</p>
          <p class="helper-text">${issue.why}${issue.spelling ? " Which word did you mean?" : ""}</p>
          <div class="fix-row">
            ${issue.fixes.slice(0, issue.spelling ? 3 : 1).map((f, n) => `<button type="button" class="btn go" data-fix="${i}" data-n="${n}">${f.trim() ? escapeHTML(f) : "Take it out"}</button>`).join("")}
            <button type="button" class="btn" data-keep="${i}">Keep mine</button>
          </div>
        </div>`;
    }).join("")}
    ${more > 0 ? `<p class="helper-text">Fix these first. There ${more === 1 ? "is one more" : `are ${more} more`} after them.</p>` : ""}
    ${missing.length ? `<div class="note"><p><strong>You could still add:</strong></p><ul>${missing.map((p) => `<li>${escapeHTML(p.goal)}</li>`).join("")}</ul></div>` : ""}
    ${shown.length ? "" : `<p class="helper-text">Kasa can miss some mistakes. Listen once before you send it.</p>`}
    ${getChecker}`;
  const root = document.getElementById("writeResult");
  root.querySelectorAll("[data-fix]").forEach((btn) => btn.addEventListener("click", () => {
    applyFix(shown[Number(btn.dataset.fix)], Number(btn.dataset.n));
  }));
  root.querySelectorAll("[data-keep]").forEach((btn) => btn.addEventListener("click", () => {
    const issue = shown[Number(btn.dataset.keep)];
    if (issue.spelling) {
      const word = text.slice(issue.start, issue.end).toLowerCase().replace(/['’]s$/, "");
      localStorage.setItem(STORAGE_KEYS.knownWords, JSON.stringify([...new Set([...loadJSON(STORAGE_KEYS.knownWords, []), word])]));
    }
    writeIssues = writeIssues.filter((other) => other !== issue);
    renderIssues();
  }));
  const get = document.getElementById("getCheckerBtn");
  if (get) get.addEventListener("click", async () => {
    get.disabled = true;
    get.textContent = "Downloading…";
    try {
      await loadGrammar();
      showToast("The checker is ready.");
      if (get.isConnected) checkWriting();
    } catch (error) {
      console.error(error);
      get.disabled = false;
      get.textContent = "Get the checker";
      showToast(navigator.onLine ? "The download did not finish. Try again." : "You need the internet for this download.");
    }
  });
}

function applyFix(issue, n) {
  const text = writePad.value;
  const fix = issue.fixes[n];
  const shift = fix.length - (issue.end - issue.start);
  const rest = writeIssues.filter((other) => other !== issue)
    .map((other) => (other.start >= issue.end ? { ...other, start: other.start + shift, end: other.end + shift } : other));
  setPad(text.slice(0, issue.start) + fix + text.slice(issue.end));
  if (issue.spelling) saveHardWord(fix, splitSentences(writePad.value.replace(/\n+/g, " ")).find((s) => s.split(/\s+/).some((w) => wordKey(w) === wordKey(fix))) || fix);
  writeIssues = rest;
  renderIssues();
  document.getElementById("checkWritingBtn").textContent = "Check again";
}

async function shareWriting() {
  const text = writePad.value.trim();
  if (!text) { showToast("Write something first."); return; }
  if (navigator.share) {
    try { await navigator.share({ text }); return; } catch (error) { if (error.name === "AbortError") return; }
  }
  try {
    await navigator.clipboard.writeText(text);
    showToast("Copied. Paste it where you want to send it.");
  } catch {
    writePad.focus();
    writePad.select();
    showToast("Hold the text, then choose Copy.");
  }
}

writePad.addEventListener("input", padChanged);
document.getElementById("checkWritingBtn").addEventListener("click", checkWriting);
document.getElementById("shareWritingBtn").addEventListener("click", shareWriting);
document.getElementById("hearWritingBtn").addEventListener("click", () => speakEnglish(writePad.value.replace(/\n+/g, " "), 0.88));
document.getElementById("exitWriteBtn").addEventListener("click", () => switchScreen(writeFrom));
document.getElementById("clearWritingBtn").addEventListener("click", () => {
  const old = writePad.value;
  if (!old || !window.confirm("Clear everything you wrote here?")) return;
  setPad("");
  writePad.focus();
});
