import { PodcastScript } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { getVoiceLabel } from "@/lib/voices";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ScriptPreview({ script }: { script: PodcastScript }) {
  if (!script?.segments?.length) return null;

  return (
    <Card>
      <CardHeader>
        <p className="studio-label">Script deck</p>
        <CardTitle>{script.title}</CardTitle>
        <CardDescription>{script.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {script.segments.map((seg, i) => (
          <div
            key={i}
            className="rounded-[12px] border-[0.5px] border-[var(--border)] bg-[#0f0f0f] p-4"
          >
            <Badge
              variant={seg.speaker === "host" ? "default" : "secondary"}
              className="mb-3 shrink-0"
            >
              {seg.speaker === "host"
                ? `HOST · ${getVoiceLabel(seg.voice)}`
                : `GUEST · ${getVoiceLabel(seg.voice)}`}
            </Badge>
            <p className="text-sm leading-7 text-[var(--body-text)]">
              {seg.text}
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
