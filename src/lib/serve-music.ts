import { readFile } from "fs/promises";
import { NextResponse } from "next/server";
import { resolveMusicFile, safeMusicName } from "@/lib/media-paths";

export async function serveMusic(request: Request, rawName: string) {
  const filename = safeMusicName(rawName);
  if (!filename) {
    return NextResponse.json({ error: "File tidak valid." }, { status: 400 });
  }

  const resolved = await resolveMusicFile(filename);
  if (!resolved) {
    return NextResponse.json({ error: "Lagu tidak ditemukan." }, { status: 404 });
  }

  const file = await readFile(resolved.filePath);
  const size = resolved.size;
  const range = request.headers.get("range");

  if (range) {
    const match = /bytes=(\d+)-(\d*)/.exec(range);
    if (match) {
      const start = Number(match[1]);
      const end = match[2] ? Number(match[2]) : size - 1;
      if (start >= size || end >= size || start > end) {
        return new NextResponse(null, {
          status: 416,
          headers: { "Content-Range": `bytes */${size}` },
        });
      }
      return new NextResponse(file.subarray(start, end + 1), {
        status: 206,
        headers: {
          "Content-Type": "audio/mpeg",
          "Content-Length": String(end - start + 1),
          "Content-Range": `bytes ${start}-${end}/${size}`,
          "Accept-Ranges": "bytes",
          "Cache-Control": "public, max-age=31536000, immutable",
        },
      });
    }
  }

  return new NextResponse(file, {
    headers: {
      "Content-Type": "audio/mpeg",
      "Content-Length": String(size),
      "Accept-Ranges": "bytes",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
