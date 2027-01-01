# Kasa's voice

The recordings in `frontend/audio/` are made ahead of time with [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0), so the phone only plays small MP3 files. George reads lessons and stories; Fable is the other person in conversations. Text with no recording uses the phone's own voice. Questions, every answer and every word that can be tapped are recorded too; in a sentence with a missing word, a short tone stands for "___".

After changing English text in `frontend/course.js`, record the new lines from the root of the repository:

```bash
pip install kokoro-onnx   # ffmpeg is needed too
node tools/voice/list.mjs > /tmp/lines.json
python tools/voice/make.py /tmp/lines.json MODEL_DIR frontend/audio
node tools/voice/index.mjs /tmp/lines.json
```

`MODEL_DIR` holds `kokoro-v1.0.onnx` and `voices-v1.0.bin` from the [kokoro-onnx releases](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0). They are not kept in this repository.

Only missing files are recorded. To correct how a name sounds, change `SAY` in `make.py`, delete the recordings that contain it, record again, and raise the number in `VOICE_CACHE` (`frontend/voice.js`) so phones fetch the new ones. Raise `CACHE_NAME` in `frontend/sw.js` too.
