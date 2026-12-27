"""Records the lines that have no recording yet. See README.md.

python make.py lines.json MODEL_DIR AUDIO_DIR [shard shards]
"""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np
import onnxruntime as rt
from kokoro_onnx import Kokoro

VOICES = {"g": "bm_george", "f": "bm_fable"}
SPEED = {"g": 0.92, "f": 0.88}
SLOW = {"g": 0.7, "f": 0.68}

# How to say Ghanaian names and words, in the phonetic letters the model reads.
SAY = {
    "Abena": "abˈɛnɑː", "Accra": "əkɹˈɑː", "Addo": "ˈɑːdəʊ", "Adwoa": "ɑːdʒwˈəʊə", "Afia": "ɑːfˈiːɑː",
    "Akos": "ɑːkˈɒs", "Akosua": "ɑːkˈɒsuːɑː", "Akua": "ɑːkˈuːɑː", "Ama": "ˈɑːmɑː", "Araba": "aɹˈɑːbɑː",
    "Asante": "ɑːsˈanteɪ", "Auntie": "ˈɑːnti", "Boateng": "bwˈɑːtɛŋ", "Dede": "dˈɛdeɪ", "Efua": "ɛfˈuːɑː",
    "Kumasi": "kuːmˈɑːsi", "Kwabena": "kwˈɑːbɪnɑː", "Kwame": "kwˈɑːmeɪ", "Mansa": "mˈansɑː", "Mansah": "mˈansɑː",
    "Mensa": "mˈɛnsɑː", "Mensah": "mˈɛnsɑː", "Osei": "əʊsˈeɪ", "Takoradi": "tˌɑːkəɹˈɑːdi", "Tema": "tˈeɪmɑː",
    "Twi": "tʃwˈiː", "Yaw": "jˈaʊ", "cedis": "sˈiːdiz", "cedi": "sˈiːdi",
}


def spoken(text):
    text = re.sub(r"\b(\d{1,2}):00\b", r"\1 o'clock", text)
    text = re.sub(r"\b(\d{1,2}):0(\d)\b", r"\1 oh \2", text)
    return re.sub(r"\b(\d{1,2}):(\d\d)\b", r"\1 \2", text)


def phonemes(tok, text):
    text = spoken(text)
    ipa = tok.phonemize(text, "en-gb")
    for word in re.findall(r"\w+", text):
        if word not in SAY:
            continue
        plain = re.sub("[ˈˌ]", "", tok.phonemize(word, "en-gb"))
        # The usual sounds, with stress marks anywhere and a last vowel that may change before another word.
        pattern = "[ˈˌ]*" + "[ˈˌ]*".join(map(re.escape, plain))
        ipa, n = re.subn(pattern, SAY[word], ipa, count=1)
        if not n and SAY[word] not in ipa:
            print("NAME NOT FIXED", word, "|", text, "|", ipa, flush=True)
    return ipa


def save(samples, rate, path):
    voiced = samples[np.abs(samples) > 0.02]
    if not len(voiced):
        raise ValueError(f"silent: {path}")
    samples = samples * (0.12 / np.sqrt(np.mean(voiced ** 2)))
    peak = np.abs(samples).max()
    if peak > 0.95:
        samples = samples * (0.95 / peak)
    samples = np.concatenate([np.zeros(int(rate * 0.04)), samples, np.zeros(int(rate * 0.22))]).astype("<f4")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(rate), "-ac", "1", "-i", "-",
                    "-map_metadata", "-1", "-b:a", "40k", str(path)], input=samples.tobytes(), check=True)


def main():
    lines, models, out = json.loads(Path(sys.argv[1]).read_text()), Path(sys.argv[2]), Path(sys.argv[3])
    shard, shards = (int(sys.argv[4]), int(sys.argv[5])) if len(sys.argv) > 4 else (0, 1)
    options = rt.SessionOptions()
    options.intra_op_num_threads = 1 if shards > 1 else 0
    kokoro = Kokoro.from_session(rt.InferenceSession(str(models / "kokoro-v1.0.onnx"), options), str(models / "voices-v1.0.bin"))
    for line in lines[shard::shards]:
        voice = line["key"][0]
        # Single words have no slow recording.
        for path, speed in [(out / f"{line['key']}.mp3", SPEED[voice])] + ([] if line["word"] else [(out / f"{line['key']}s.mp3", SLOW[voice])]):
            if path.exists():
                continue
            samples, rate = kokoro.create(phonemes(kokoro.tokenizer, line["text"]), voice=VOICES[voice], speed=speed, lang="en-gb", is_phonemes=True)
            save(samples, rate, path)
    print("done", flush=True)


if __name__ == "__main__":
    main()
