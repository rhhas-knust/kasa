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

# espeak writes these sounds with two letters; Kokoro was trained with one, and says "change" badly without it.
ONE_LETTER = {"tʃ": "ʧ", "dʒ": "ʤ", "eɪ": "A", "aɪ": "I", "ɔɪ": "Y", "əʊ": "Q", "aʊ": "W"}


def spoken(text):
    if re.fullmatch(r"\d{3}", text):  # the end of a phone number
        return " ".join(text)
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
    for two, one in ONE_LETTER.items():
        ipa = ipa.replace(two, one)
    return ipa


FRAME = 240  # 10 ms


def loudness(samples):
    return np.array([np.sqrt(np.mean(samples[i:i + FRAME] ** 2)) for i in range(0, len(samples) - FRAME, FRAME)])


def cut_tail(samples):
    """Takes off the faint sound the model adds after the last word."""
    level = loudness(samples)
    last = np.where(level > level.max() * 10 ** (-30 / 20))[0][-1]
    samples = samples[:(last + 3) * FRAME].copy()
    fade = min(480, len(samples))
    samples[-fade:] *= np.linspace(1, 0, fade)
    return samples


def cut_release(samples, ipa, keep=6):
    """After a last p, t, k, b, d or g the model adds a short vowel ("hat-uh"). Keeps only its start."""
    if not re.search("[ptkbdɡ][^\\w]*$", ipa):
        return samples
    level = 20 * np.log10(loudness(samples) + 1e-6)
    first = max(0, len(level) - 45)
    # The mouth closes at the last dip that is followed by a clear rise.
    for i in range(len(level) - 5, first, -1):
        if level[i] == level[max(0, i - 3):i + 4].min() and level[i:i + 20].max() - level[i] > 3 and level[max(0, i - 14):i].max() - level[i] > 3:
            samples = samples[:(i + keep) * FRAME].copy()
            fade = min(5 * FRAME, len(samples))
            samples[-fade:] *= np.linspace(1, 0, fade)
            return samples
    return samples


def style(voice):
    """The voice, with the style for longer text used for short text too. The styles for short text slur."""
    voice = voice.copy()
    voice[:120] = voice[120]
    return voice


def record_word(kokoro, voice, text):
    """One word alone comes out badly, so it is said after "Say this word:" and cut out at the pause."""
    ipa = f"{phonemes(kokoro.tokenizer, 'Say this word')}: {phonemes(kokoro.tokenizer, text).rstrip('.')}."
    samples, rate = kokoro.create(ipa, voice=voice, speed=0.85, lang="en-gb", is_phonemes=True, clause_pause=0.4)
    quiet = loudness(samples) < loudness(samples).max() * 0.02
    longest, start, since = 0, 0, None
    for i, q in enumerate(quiet):
        if q and since is None:
            since = i
        elif not q and since is not None:
            if since > 10 and i - since >= longest:
                longest, start = i - since, i
            since = None
    if longest < 15:
        print("NO PAUSE FOUND", text, flush=True)
    return samples[max(0, start - 4) * FRAME:], rate


def record_gap(kokoro, voices, text, speed):
    """A sentence with a missing word: a short soft tone stands where "___" is."""
    plain, steady = voices
    rate = 24000
    t = np.arange(int(rate * 0.32)) / rate
    tone = 0.1 * np.sin(2 * np.pi * 440 * t) * np.minimum(1, np.minimum(t, t[::-1]) / 0.04)
    gap = np.zeros(int(rate * 0.12))

    def side(words):
        words = words.strip()
        if not re.search(r"\w", words):
            return []
        if " " not in words:
            samples, _ = record_word(kokoro, plain, words)
        else:
            samples, _ = kokoro.create(phonemes(kokoro.tokenizer, words), voice=steady, speed=speed, lang="en-gb", is_phonemes=True)
        samples = cut_release(cut_tail(samples), phonemes(kokoro.tokenizer, words))
        return [samples * (0.12 / np.sqrt(np.mean(samples[np.abs(samples) > 0.02] ** 2)))]

    before, after = text.split("___")
    return np.concatenate([*side(before), gap, tone, gap, *side(after)]), rate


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
    plain = {v: kokoro.get_voice_style(name) for v, name in VOICES.items()}
    steady = {v: style(s) for v, s in plain.items()}
    for line in lines[shard::shards]:
        voice = line["key"][0]
        # Single words have no slow recording.
        for path, speed in [(out / f"{line['key']}.mp3", SPEED[voice])] + ([] if line["word"] else [(out / f"{line['key']}s.mp3", SLOW[voice])]):
            if path.exists():
                continue
            if "___" in line["text"]:
                samples, rate = record_gap(kokoro, (plain[voice], steady[voice]), line["text"], speed)
                save(samples, rate, path)
                continue
            if line["word"]:
                samples, rate = record_word(kokoro, plain[voice], line["text"])
            else:
                samples, rate = kokoro.create(phonemes(kokoro.tokenizer, line["text"]), voice=steady[voice], speed=speed, lang="en-gb", is_phonemes=True)
            save(cut_release(cut_tail(samples), phonemes(kokoro.tokenizer, line["text"])), rate, path)
    print("done", flush=True)


if __name__ == "__main__":
    main()
