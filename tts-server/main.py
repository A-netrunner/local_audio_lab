import os
import uuid

import soundfile as sf
from fastapi import FastAPI
from fastapi.responses import FileResponse
from kokoro_onnx import Kokoro
from pydantic import BaseModel

app = FastAPI()
kokoro = Kokoro("kokoro-v0_19.onnx", "voices.bin")

VOICES = {
    "host": "af_sarah",  # Female host voice
    "guest": "am_adam",  # Male guest voice
}


class TTSRequest(BaseModel):
    text: str
    speaker: str  # "host" or "guest"
    voice: str | None = None
    output_dir: str


@app.post("/synthesize")
def synthesize(req: TTSRequest):
    voice = req.voice or VOICES.get(req.speaker, "af_sarah")
    samples, sample_rate = kokoro.create(req.text, voice=voice, speed=1.0)

    filename = f"{uuid.uuid4()}.wav"
    filepath = os.path.join(req.output_dir, filename)
    os.makedirs(req.output_dir, exist_ok=True)
    sf.write(filepath, samples, sample_rate)

    return {"file": filepath, "filename": filename}


@app.get("/health")
def health():
    return {"status": "ok"}
