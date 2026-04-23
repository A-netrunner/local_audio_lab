import type { Speaker } from "@/lib/types";

export const VOICE_OPTIONS = [
  { id: "af_sarah", label: "Sarah", tone: "American female" },
  { id: "am_adam", label: "Adam", tone: "American male" },
  { id: "af_bella", label: "Bella", tone: "American female" },
  { id: "af_nicole", label: "Nicole", tone: "American female" },
  { id: "af_sky", label: "Sky", tone: "American female" },
  { id: "am_michael", label: "Michael", tone: "American male" },
  { id: "am_echo", label: "Echo", tone: "American male" },
  { id: "bf_emma", label: "Emma", tone: "British female" },
  { id: "bm_george", label: "George", tone: "British male" },
] as const;

export type KokoroVoiceId = (typeof VOICE_OPTIONS)[number]["id"];

export type VoiceSelection = Record<Speaker, KokoroVoiceId>;

export const DEFAULT_VOICE_SELECTION: VoiceSelection = {
  host: "af_sarah",
  guest: "am_adam",
};

export function getVoiceLabel(voiceId?: string) {
  return VOICE_OPTIONS.find((voice) => voice.id === voiceId)?.label ?? voiceId;
}
