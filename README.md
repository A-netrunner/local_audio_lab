# AI Podcast Generator

A local-first podcast generator built with Next.js, a local Qwen2.5 7B LLM, [kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx)  text-to-speech, and ffmpeg audio merging.

The app turns a topic into a two-speaker podcast script, lets you choose Kokoro voices for each speaker, synthesizes each segment locally, and produces a downloadable MP3.

## Features

- Topic-to-script generation with a local OpenAI-compatible LLM endpoint.
- Host and guest voice dropdowns backed by Kokoro voice IDs.
- Segment preview with selected speaker voices.
- Local Kokoro TTS synthesis through the backend server.
- ffmpeg-based audio merge into a final podcast file.

## Project Structure

```text
app/                 Next.js app and API routes
components/          UI components
lib/                 Shared types, voice options, and LLM helpers
public/podcasts/     Generated podcast output
tts-server/          FastAPI Kokoro TTS backend
```

## Requirements

- Node.js | Bun js
- Python with `uv` for the TTS server
- ffmpeg installed and available on your PATH
- Local OpenAI-compatible LLM server running Qwen2.5 7B
- `kokoro-v0_19.onnx` and `voices.bin` in `tts-server/`

See [AI_AND_KOKORO_FILES.md](./AI_AND_KOKORO_FILES.md) for the model files and ports used by the project.

## Frontend Setup

Install dependencies:

```bash
npm install | bun install 
```

Start the Next.js app:

```bash
npm run dev | bun run dev
```

Open:

```text
http://localhost:3000
```

## Backend Setup

The Kokoro TTS backend setup lives in [tts-server/README.md](./tts-server/README.md).

Start the backend before generating audio so `/api/generate-audio` can call:

```text
http://localhost:8000/synthesize
```

## Local LLM Setup

Run Qwen2.5 7B in LM Studio or another OpenAI-compatible server at:

```text
http://localhost:1234/v1
```

The frontend API route uses `lib/llm.ts` to request script JSON from that local endpoint.

## Scripts

```bash
bun run dev
```

Note: production builds also compile API routes. If `uuid` is missing, install it or replace the merge route ID generation before building.
