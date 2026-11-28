import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const audioDir = path.join(process.cwd(), "public", "audio");
    if (!existsSync(audioDir)) {
      return NextResponse.json({ src: null });
    }

    const files = readdirSync(audioDir);
    const audioFile = files.find((f) =>
      /\.(mp3|m4a|wav|ogg)$/i.test(f)
    );

    if (!audioFile) {
      return NextResponse.json({ src: null });
    }

    return NextResponse.json({
      src: `/audio/${encodeURIComponent(audioFile)}`,
    });
  } catch {
    return NextResponse.json({ src: null });
  }
}
