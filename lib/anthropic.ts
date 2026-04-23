import Anthropic from "@anthropic-ai/sdk";
import { PodcastScript } from "./types";

const client = new Anthropic();

export async function generatePodcastScript(topic: string): Promise<PodcastScript> {
  const response = await client.messages.create({
    model: "claude-opus-4-5",
    max_tokens: 4000,
    messages: [
      {
        role: "user",
        content: `Create a natural, engaging podcast script about: "${topic}"

The podcast has two speakers:
- HOST: Sarah (curious, asks great questions, guides the conversation)
- GUEST: Adam (the expert, gives detailed but accessible explanations)

Return ONLY valid JSON, no markdown, no backticks, no extra text. Use this exact format:
{
  "title": "Episode title",
  "description": "One sentence description",
  "segments": [
    { "speaker": "host", "text": "..." },
    { "speaker": "guest", "text": "..." }
  ]
}

Rules:
- 8-12 segments total
- Each segment: 2-4 natural sentences
- Conversational tone
- End with a closing from the host`,
      },
    ],
  });

  const raw = (response.content[0] as { text: string }).text;

  // Strip markdown fences if present
  const clean = raw
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();

  // Extract JSON object if there's surrounding text
  const jsonMatch = clean.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("No valid JSON found in response");
  }

  const parsed = JSON.parse(jsonMatch[0]) as PodcastScript;

  if (!Array.isArray(parsed.segments)) {
    throw new Error("Parsed script has no segments array");
  }

  return parsed;
}