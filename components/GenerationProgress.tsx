import { Progress } from "@/components/ui/progress";
import { GenerationStep } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const STEPS = {
  "generating-script": { label: "Writing script with Claude...", value: 33 },
  "generating-audio": {
    label: "Synthesizing voices with Kokoro...",
    value: 66,
  },
  merging: { label: "Mixing audio with ffmpeg...", value: 90 },
  error: { label: "Something went wrong.", value: 0 },
};

export default function GenerationProgress({ step }: { step: GenerationStep }) {
  const info = STEPS[step as keyof typeof STEPS];
  if (!info) return null;
  return (
    <Card className="studio-selection-dot">
      <CardHeader>
        <p className="studio-label">Render state</p>
        <CardTitle>{step === "error" ? "Process interrupted" : "Working"}</CardTitle>
        <CardDescription>{info.label}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="studio-meta">ENGINE · active · generation</span>
          <span className="studio-meta">{info.value}%</span>
        </div>
        <Progress value={info.value} />
      </CardContent>
    </Card>
  );
}
