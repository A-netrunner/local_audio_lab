"use client";
import { useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import type { Speaker } from "@/lib/types";
import { VOICE_OPTIONS, type VoiceSelection } from "@/lib/voices";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;
const PROMPT_PRESETS = [
  "Neural audio codecs",
  "Black holes and time",
  "The future of agents",
];

export default function TopicForm({
  onGenerate,
  voices,
  onVoiceChange,
}: {
  onGenerate: (t: string) => void;
  voices: VoiceSelection;
  onVoiceChange: (speaker: Speaker, voiceId: VoiceSelection[Speaker]) => void;
}) {
  const [topic, setTopic] = useState("");
  const hasHydrated = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const isTopicEmpty = topic.trim().length === 0;

  return (
    <Card className="studio-selection-dot">
      <CardHeader>
        <p className="studio-label">Prompt console</p>
        <CardTitle>Episode brief</CardTitle>
        <CardDescription>
          Define the topic, angle, or question the hosts should work through.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <Textarea
          placeholder="e.g. How black holes bend space and time..."
          autoComplete="off"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
        <div className="flex flex-wrap gap-2">
          {PROMPT_PRESETS.map((preset) => {
            const isActive = topic === preset;
            return (
              <Button
                key={preset}
                type="button"
                variant="outline"
                size="sm"
                aria-pressed={isActive}
                className={isActive ? "studio-card-active" : ""}
                onClick={() => setTopic(preset)}
              >
                {preset}
              </Button>
            );
          })}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {(["host", "guest"] as const).map((speaker) => (
            <label key={speaker} className="space-y-2">
              <span className="studio-label">
                {speaker === "host" ? "Host voice" : "Guest voice"}
              </span>
              <select
                className="h-10 w-full rounded-none border border-input bg-[var(--surface-input)] px-3 text-xs text-foreground outline-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50"
                value={voices[speaker]}
                onChange={(event) =>
                  onVoiceChange(
                    speaker,
                    event.target.value as VoiceSelection[Speaker],
                  )
                }
              >
                {VOICE_OPTIONS.map((voice) => (
                  <option key={voice.id} value={voice.id}>
                    {voice.label} - {voice.tone}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <Button
          onClick={() => {
            if (isTopicEmpty) return;
            onGenerate(topic);
          }}
          aria-disabled={isTopicEmpty}
          disabled={hasHydrated && isTopicEmpty}
          className="w-full"
        >
          Generate Episode
        </Button>
      </CardContent>
    </Card>
  );
}
