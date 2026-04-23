import { NextRequest, NextResponse } from "next/server";
import { Segment } from "@/lib/types";
import path from "path";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const segments: Segment[] = body.segments;

    if (!segments || !Array.isArray(segments) || segments.length === 0) {
      return NextResponse.json({ error: "No segments provided" }, { status: 400 });
    }

    const outputDir = path.join(process.cwd(), "public", "podcasts", "segments");
    const audioSegments = [];

    for (const segment of segments) {
      const res = await fetch("http://localhost:8000/synthesize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: segment.text,
          speaker: segment.speaker,
          voice: segment.voice,
          output_dir: outputDir,
        }),
      });

      if (!res.ok) {
        throw new Error(`TTS server error: ${res.status}`);
      }

      const data = await res.json();
      audioSegments.push({ ...segment, audioFile: data.filename });
    }

    return NextResponse.json({ segments: audioSegments });
  } catch (e) {
    console.error("Audio generation error:", e);
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
