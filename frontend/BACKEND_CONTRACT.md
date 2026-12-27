# Kasa Backend API Contract (v3 — Two-Way Twi ⇄ English)

The Android-first **Kasa v3** frontend (`index.html`) supports:
- The app itself is `index.html`, with its look in `style.css` its drawings in `art.js`, and the Write tab in `write.js`. Writing is checked on the device by `grammar-worker.js` (Harper, from jsDelivr) and is never sent or synced
- English course in `course.js`: units, lessons, stories and word meanings, with read-aloud (`SpeechRecognition` `en-GB`) checks
- Short English stories with word-tap help and comprehension questions
- Two-way **Twi ⇄ English** translator toggle with offline fuzzy phrasebook lookup

All lessons, stories, progress, and saved phrases live locally in the browser.

## Endpoints

### 1. Health check
`GET /health`

Response (`200 OK`):
```json
{
  "status": "ok",
  "directions": ["tw-en", "en-tw"]
}
```
If only `twi-en-pt` is loaded, return `"directions": ["tw-en"]`.

### 2. Translate (Two-Way)
`POST /translate`

Request body:
```json
{
  "text": "How are you?",
  "source_lang": "en",
  "target_lang": "tw"
}
```
- If `source_lang` and `target_lang` are omitted, default to `"tw"` → `"en"` for backwards compatibility.

Response (`200 OK`):
```json
{
  "source_text": "How are you?",
  "translated_text": "Wo ho te sɛn?",
  "english": "How are you?",
  "twi": "Wo ho te sɛn?",
  "direction": "en-tw"
}
```

## Notes
- Enable CORS (`allow_origins=["*"]` during local testing).
- Existing Twi → English model (`backend/models/twi-en-pt`): `MarianMTModel`, `d_model=512`, 6 encoder / 6 decoder layers, `vocab_size=64172`, `pad_token_id=64171`, `decoder_start_token_id=64171`, `eos_token_id=0`, `transformers==4.49.0`.
- For English → Twi (`en-tw`), either load a second `MarianMTModel` checkpoint (e.g. `backend/models/en-twi-pt`) or return `501 Not Implemented` with a clear message so the frontend falls back to its offline reverse phrase lookup.
- The frontend calls no backend by default. To use one, enter its address (e.g. `http://localhost:8000`) under **Settings** → **Translation server**.
