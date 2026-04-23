import type { KokoroVoiceId } from "@/lib/voices";

export interface PodcastScript {
  title: string;
  description: string;
  segments: Segment[];
}

export type Speaker = "host" | "guest";

export interface Segment {
  speaker: Speaker;
  text: string;
  voice?: KokoroVoiceId;
  audioFile?: string;
}

export type GenerationStep =
  | "idle"
  | "generating-script"
  | "generating-audio"
  | "merging"
  | "done"
  | "error";
