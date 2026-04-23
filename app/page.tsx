"use client";
import { useState } from "react";
import { PodcastScript, GenerationStep, Segment } from "@/lib/types";
import TopicForm from "@/components/TopicForm";
import ScriptPreview from "@/components/ScriptPreview";
import GenerationProgress from "@/components/GenerationProgress";
import PodcastPlayer from "@/components/PodcastPlayer";
import {
  DEFAULT_VOICE_SELECTION,
  type VoiceSelection,
} from "@/lib/voices";

export default function Home() {
  const [step, setStep] = useState<GenerationStep>("idle");
  const [script, setScript] = useState<PodcastScript | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [voices, setVoices] = useState<VoiceSelection>(DEFAULT_VOICE_SELECTION);

  function handleVoiceChange(
    speaker: keyof VoiceSelection,
    voiceId: VoiceSelection[keyof VoiceSelection],
  ) {
    setVoices((current) => ({ ...current, [speaker]: voiceId }));
  }

  async function handleGenerate(topic: string) {
    try {
      // 1. Generate script
      setStep("generating-script");
      const scriptRes = await fetch("/api/generate-script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });
      const scriptData: PodcastScript = await scriptRes.json();
      const scriptWithVoices: PodcastScript = {
        ...scriptData,
        segments: scriptData.segments.map((segment) => ({
          ...segment,
          voice: voices[segment.speaker],
        })),
      };
      setScript(scriptWithVoices);

      // 2. Generate audio per segment
      setStep("generating-audio");
      const audioRes = await fetch("/api/generate-audio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ segments: scriptWithVoices.segments }),
      });
      const { segments }: { segments: Segment[] } = await audioRes.json();

      // 3. Merge audio
      setStep("merging");
      const mergeRes = await fetch("/api/merge-audio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          filenames: segments
            .map((segment) => segment.audioFile)
            .filter((filename): filename is string => Boolean(filename)),
        }),
      });
      const { url } = await mergeRes.json();
      setAudioUrl(url);
      setStep("done");
    } catch {
      setStep("error");
    }
  }

  return (
    <main className="studio-shell min-h-screen">
      <header className="space-y-5">
        <p className="studio-eyebrow">Local audio lab</p>
        <div className="space-y-4">
          <h1 className="text-5xl font-extrabold leading-[0.95] text-foreground sm:text-6xl">
            AI Podcast Generator
          </h1>
          <p className="max-w-[38rem] text-sm leading-7 text-[var(--body-text)]">
            Turn a research prompt into a structured two-voice podcast script,
            then render the episode with local synthesis and a minimal mixing
            pass.
          </p>
        </div>
        <p className="studio-meta">SYSTEM · podcast-generator · local render</p>
      </header>

      <section className="studio-section">
        {step === "idle" && (
          <TopicForm
            onGenerate={handleGenerate}
            voices={voices}
            onVoiceChange={handleVoiceChange}
          />
        )}
        {step !== "idle" && step !== "done" && (
          <GenerationProgress step={step} />
        )}
      </section>

      {script && (
        <section className="studio-section">
          <ScriptPreview script={script} />
        </section>
      )}

      {audioUrl && (
        <section className="studio-section">
          <PodcastPlayer url={audioUrl} title={script?.title ?? "Your Podcast"} />
        </section>
      )}
    </main>
  );
}
