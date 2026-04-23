"use client";
import { useEffect, useRef } from "react";
import WaveSurfer from "wavesurfer.js";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function PodcastPlayer({
  url,
  title,
}: {
  url: string;
  title: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wsRef = useRef<WaveSurfer | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    wsRef.current = WaveSurfer.create({
      container: containerRef.current,
      waveColor: "#2a2a2a",
      progressColor: "#b49aff",
      cursorColor: "#5a3fa0",
      barWidth: 2,
      barGap: 2,
      barRadius: 2,
      height: 92,
      url,
    });
    return () => wsRef.current?.destroy();
  }, [url]);

  return (
    <Card className="studio-selection-dot">
      <CardHeader>
        <p className="studio-label">Master output</p>
        <CardTitle>{title}</CardTitle>
        <CardDescription>MP3 render with waveform inspection.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div
          ref={containerRef}
          className="overflow-hidden rounded-[12px] border-[0.5px] border-[var(--border)] bg-[#0f0f0f] p-3"
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <Button
            onClick={() => wsRef.current?.playPause()}
            className="w-full"
          >
            Play / Pause
          </Button>
          <Button variant="outline" className="w-full" asChild>
            <a href={url} download>
              Download MP3
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
