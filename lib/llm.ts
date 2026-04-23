import OpenAI from "openai";
import { PodcastScript } from "./types";

const client = new OpenAI({
  baseURL: "http://localhost:1234/v1",
  apiKey: "lm-studio", 
});

export async function generatePodcastScript(topic: string): Promise<PodcastScript> {
  const response = await client.chat.completions.create({
    model: "local-model", // LM Studio ignores this, uses loaded model
    max_tokens: 4000,
    temperature: 0.7,
    messages: [
      {
        role: "system",
        content: "You are a podcast script writer. You always respond with valid JSON only. No markdown, no backticks, no explanation.",
      },
      {
        role: "user",
        content: `Create a natural, engaging podcast script about: "${topic}"

The podcast has two speakers:
- HOST: Sarah (curious, asks great questions)
- GUEST: Adam (the expert, gives clear explanations)

Return ONLY this JSON format:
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
- Each segment: 2-4 sentences
- Conversational tone
- End with host closing`,
      },
    ],
  });

  const raw = response.choices[0]?.message?.content ?? "";

  // Strip markdown fences if model ignores system prompt
  const clean = raw
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();

  const jsonMatch = clean.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("No valid JSON in response");

  const parsed = JSON.parse(jsonMatch[0]) as PodcastScript;
  if (!Array.isArray(parsed.segments)) throw new Error("No segments in script");

  return parsed;
}