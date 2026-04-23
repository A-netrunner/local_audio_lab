# AI and Kokoro Model Files

This project expects two local model systems to be available:

- A local OpenAI-compatible LLM server running Qwen2.5 7B.
- A Kokoro ONNX text-to-speech server with the Kokoro model and voice bank files.

## LLM

The app is configured to call a local OpenAI-compatible endpoint at:

```text
http://localhost:1234/v1
```

Use LM Studio, llama.cpp server, or another OpenAI-compatible runtime with the Qwen2.5 7B parameter model loaded. The app sends chat completion requests from `lib/llm.ts` and expects the model to return valid JSON for the podcast script.

Recommended local model:

```text
Qwen2.5 7B
```

## Kokoro Files

The backend TTS server loads these files from the `tts-server/` directory:

```text
tts-server/kokoro-v0_19.onnx
tts-server/voices.bin
```

`kokoro-v0_19.onnx` is the Kokoro voice model. `voices.bin` contains the voice embeddings used by IDs such as `af_sarah`, `am_adam`, and other Kokoro voices exposed in the UI dropdown.

Keep both files beside `tts-server/main.py`, or update the paths in that file if you store them elsewhere.

## Runtime Ports

- Next.js app: `http://localhost:3000`
- Local LLM endpoint: `http://localhost:1234/v1`
- Kokoro TTS server: `http://localhost:8000`
