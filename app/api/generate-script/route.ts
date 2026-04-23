import { NextRequest, NextResponse } from "next/server";
import { generatePodcastScript } from "@/lib/llm";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { topic } = body;

    if (!topic?.trim()) {
      return NextResponse.json({ error: "Topic required" }, { status: 400 });
    }

    const script = await generatePodcastScript(topic);

    // Validate before returning
    if (!script?.segments || !Array.isArray(script.segments)) {
      return NextResponse.json({ error: "Invalid script generated" }, { status: 500 });
    }

    return NextResponse.json(script);
  } catch (e) {
    console.error("Script generation error:", e);
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}