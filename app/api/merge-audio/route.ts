import { NextRequest, NextResponse } from "next/server";
import ffmpeg from "fluent-ffmpeg";
import path from "path";
import fs from "fs";
import { v4 as uuid } from "uuid";

export async function POST(req: NextRequest) {
  const { filenames }: { filenames: string[] } = await req.json();
  const segDir = path.join(process.cwd(), "public", "podcasts", "segments");
  const outDir = path.join(process.cwd(), "public", "podcasts");
  const outFile = `podcast-${uuid()}.mp3`;
  const outPath = path.join(outDir, outFile);

  // Write ffmpeg concat list
  const listPath = path.join(segDir, "list.txt");
  const listContent = filenames
    .map((f) => `file '${path.join(segDir, f)}'`)
    .join("\n");
  fs.writeFileSync(listPath, listContent);

  await new Promise((resolve, reject) => {
    ffmpeg()
      .input(listPath)
      .inputOptions(["-f concat", "-safe 0"])
      .audioCodec("libmp3lame")
      .audioBitrate("128k")
      .output(outPath)
      .on("end", resolve)
      .on("error", reject)
      .run();
  });

  return NextResponse.json({ url: `/podcasts/${outFile}` });
}
