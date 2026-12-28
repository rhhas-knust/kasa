// Writes frontend/audio-index.js, the list of recordings that exist, and names files no longer needed.
// node tools/voice/index.mjs lines.json
import fs from "node:fs";
const dir = new URL("../../frontend/", import.meta.url);
const lines = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const files = new Set(fs.readdirSync(new URL("audio/", dir)));
const ready = lines.filter((l) => files.has(`${l.key}.mp3`) && (l.word || files.has(`${l.key}s.mp3`)));
fs.writeFileSync(new URL("audio-index.js", dir),
  `// Made by tools/voice/index.mjs. The recordings in audio/, by the name clipKey() gives them.\nconst CLIPS = new Set("${ready.map((l) => l.key).join(" ")}".split(" "));\n`);
const needed = new Set(lines.flatMap((l) => [`${l.key}.mp3`, `${l.key}s.mp3`]));
console.log(`${ready.length} of ${lines.length} lines recorded`);
const old = [...files].filter((f) => !needed.has(f));
if (old.length) console.log("No longer needed:", old.join(" "));
