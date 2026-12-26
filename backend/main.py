"""Kasa translation API, implementing frontend/BACKEND_CONTRACT.md.

From the backend/ directory:

    pip install -r requirements.txt
    uvicorn main:app --host 0.0.0.0 --port 8000

Checkpoints are read at startup from backend/models/:

    twi-en-pt   Twi -> English
    en-twi-pt   English -> Twi (optional; /translate answers 501 without it)
"""

import logging
import threading
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Literal

import torch
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from transformers import MarianMTModel, MarianTokenizer

logger = logging.getLogger("uvicorn.error")

MODELS_DIR = Path(__file__).resolve().parent / "models"
MODEL_PATHS = {
    "tw-en": MODELS_DIR / "twi-en-pt",
    "en-tw": MODELS_DIR / "en-twi-pt",
}
MAX_NEW_TOKENS = 256


class InputTooLongError(ValueError):
    pass


class Translator:
    def __init__(self, path: Path):
        self.device = "cuda" if torch.cuda.is_available() else "cpu"
        self.tokenizer = MarianTokenizer.from_pretrained(path, local_files_only=True)
        self.model = MarianMTModel.from_pretrained(path, local_files_only=True)
        self.model.to(self.device).eval()
        # Endpoints run in a thread pool, and MarianTokenizer is stateful.
        self.lock = threading.Lock()

    def translate(self, text: str) -> str:
        with self.lock, torch.inference_mode():
            inputs = self.tokenizer(text, return_tensors="pt").to(self.device)
            length = inputs["input_ids"].shape[1]
            limit = self.model.config.max_position_embeddings
            if length > limit:
                raise InputTooLongError(
                    f"Text is too long: {length} tokens, but the model accepts {limit}."
                )
            output = self.model.generate(**inputs, max_new_tokens=MAX_NEW_TOKENS)
            return self.tokenizer.decode(output[0], skip_special_tokens=True).strip()


translators: dict[str, Translator] = {}


@asynccontextmanager
async def lifespan(_: FastAPI):
    for direction, path in MODEL_PATHS.items():
        if not path.is_dir():
            logger.warning("No %s model found at %s", direction, path)
            continue
        try:
            translators[direction] = Translator(path)
            logger.info("Loaded %s model from %s", direction, path)
        except Exception:
            # One bad checkpoint should not take the other direction down.
            logger.exception("Could not load %s model from %s", direction, path)
    yield
    translators.clear()


app = FastAPI(title="Kasa Translation API", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class TranslateRequest(BaseModel):
    text: str = Field(max_length=5000)
    source_lang: Literal["tw", "en"] = "tw"
    target_lang: Literal["tw", "en"] = "en"


class TranslateResponse(BaseModel):
    source_text: str
    translated_text: str
    english: str
    twi: str
    direction: str


@app.get("/health")
def health():
    return {"status": "ok", "directions": [d for d in MODEL_PATHS if d in translators]}


@app.post("/translate", response_model=TranslateResponse)
def translate(request: TranslateRequest):
    text = request.text.strip()
    if not text:
        raise HTTPException(422, "text must not be empty.")
    if request.source_lang == request.target_lang:
        raise HTTPException(422, "source_lang and target_lang must be different.")

    direction = f"{request.source_lang}-{request.target_lang}"
    translator = translators.get(direction)
    if translator is None:
        if direction == "en-tw" and not MODEL_PATHS[direction].is_dir():
            raise HTTPException(
                501, "English to Twi is not implemented: no model at models/en-twi-pt."
            )
        raise HTTPException(
            503, f"The {direction} model is not loaded. Check the server startup log."
        )

    try:
        translated = translator.translate(text)
    except InputTooLongError as error:
        raise HTTPException(413, str(error)) from error

    is_twi_source = direction == "tw-en"
    return TranslateResponse(
        source_text=text,
        translated_text=translated,
        english=translated if is_twi_source else text,
        twi=text if is_twi_source else translated,
        direction=direction,
    )
