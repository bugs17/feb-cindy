import { createReadStream } from "fs";
import { Readable } from "stream";
import { NextResponse } from "next/server";
import { resolveGalleryFile, safeGalleryName } from "@/lib/media-paths";

export const dynamic = "force-dynamic";

function contentType(filename: string) {
  if (filename.endsWith(".png")) return "image/png";
  if (filename.endsWith(".webp")) return "image/webp";
  return "image/jpeg";
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ filename: string }> },
) {
  const { filename: raw } = await context.params;
  const filename = safeGalleryName(raw);
  if (!filename) {
    return NextResponse.json({ error: "File tidak valid." }, { status: 400 });
  }

  const resolved = await resolveGalleryFile(filename);
  if (!resolved) {
    return NextResponse.json({ error: "Foto tidak ditemukan." }, { status: 404 });
  }

  const stream = Readable.toWeb(createReadStream(resolved.filePath)) as ReadableStream;
  return new NextResponse(stream, {
    headers: {
      "Content-Type": contentType(filename.toLowerCase()),
      "Content-Length": String(resolved.size),
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
