# Kasa Backend API Contract (v2 — for Claude)

The Android-first **Kasa v2** frontend (`index.html`) now includes a staged English learning path, short English stories with comprehension questions, and browser-based read-aloud checks. All stages, stories, progress, and saved phrases are stored locally in the browser.

Your backend only needs to serve the local `twi-en-pt` (`MarianMTModel`) translator:

## Endpoints

### 1. Health check
`GET /health`
```json
{ "status": "ok" }
```

### 2. Translate Twi → English
`POST /translate`
Request:
```json
{ "text": "Wo ho te sɛn?" }
```
Response:
```json
{ "twi": "Wo ho te sɛn?", "english": "How are you?" }
```

## Notes
- Enable CORS (`allow_origins=["*"]` during local testing).
- Model config: `MarianMTModel`, `d_model=512`, 6 encoder / 6 decoder layers, `vocab_size=64172`, `pad_token_id=64171`, `decoder_start_token_id=64171`, `eos_token_id=0`, `transformers==4.49.0`.
- Frontend API URL defaults to `http://localhost:8000` (editable inside **Settings** in the top-right corner).
