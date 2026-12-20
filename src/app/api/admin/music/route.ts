import { NextResponse } from "next/server";
import { mkdir, unlink, writeFile } from "fs/promises";
import path from "path";
import { nanoid } from "nanoid";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

const MUSIC_DIR = path.join(process.cwd(), "public", "music");

export async function GET() {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const tracks = await prisma.music.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ tracks });
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const form = await request.formData();
  const file = form.get("file");
  const title = String(form.get("title") ?? "").trim();

  if (!(file instanceof File) || !title) {
    return NextResponse.json(
      { error: "Judul dan file lagu wajib diisi." },
      { status: 400 },
    );
  }

  const original = file.name.toLowerCase();
  if (!original.endsWith(".mp3") && !original.endsWith(".mpeg") && file.type !== "audio/mpeg") {
    return NextResponse.json(
      { error: "Hanya file MP3 yang didukung." },
      { status: 400 },
    );
  }

  await mkdir(MUSIC_DIR, { recursive: true });
  const filename = `${nanoid(10)}.mp3`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(MUSIC_DIR, filename), buffer);

  const count = await prisma.music.count();
  const track = await prisma.music.create({
    data: {
      title,
      filename,
      isActive: count === 0,
    },
  });

  return NextResponse.json({ track });
}

export async function PATCH(request: Request) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as { id?: string };
  if (!body.id) {
    return NextResponse.json({ error: "ID lagu diperlukan." }, { status: 400 });
  }

  await prisma.$transaction([
    prisma.music.updateMany({ data: { isActive: false } }),
    prisma.music.update({
      where: { id: body.id },
      data: { isActive: true },
    }),
  ]);

  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "ID lagu diperlukan." }, { status: 400 });
  }

  const track = await prisma.music.findUnique({ where: { id } });
  if (!track) {
    return NextResponse.json({ error: "Lagu tidak ditemukan." }, { status: 404 });
  }

  await prisma.music.delete({ where: { id } });
  try {
    await unlink(path.join(MUSIC_DIR, track.filename));
  } catch {
    // file might already be missing
  }

  if (track.isActive) {
    const nextTrack = await prisma.music.findFirst({
      orderBy: { createdAt: "desc" },
    });
    if (nextTrack) {
      await prisma.music.update({
        where: { id: nextTrack.id },
        data: { isActive: true },
      });
    }
  }

  return NextResponse.json({ ok: true });
}
