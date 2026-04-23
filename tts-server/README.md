# Kokoro TTS Backend

FastAPI service for local Kokoro ONNX text-to-speech.

## Required Files

Place these files in this directory:

```console 
https://github.com/thewh1teagle/kokoro-onnx/releases
```

```text
kokoro-v0_19.onnx
voices.bin
```

The server loads them from `main.py`:

```python
kokoro = Kokoro("kokoro-v0_19.onnx", "voices.bin")
```

## Install

From `tts-server/`:

```bash
uv sync
```

## Run

```bash
uv run fastapi dev main.py --host 0.0.0.0 --port 8000
```

The Next.js app calls:

```text
POST http://localhost:8000/synthesize
```

## Request Shape

```json
{
  "text": "Segment text to synthesize",
  "speaker": "host",
  "voice": "af_sarah",
  "output_dir": "/absolute/path/to/public/podcasts/segments"
}
```

`voice` is optional. If omitted, the server falls back to the default voice for `host` or `guest`.
