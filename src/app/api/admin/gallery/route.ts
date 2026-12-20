import { NextResponse } from "next/server";
import { mkdir, unlink, writeFile } from "fs/promises";
import path from "path";
import { nanoid } from "nanoid";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { galleryDir } from "@/lib/media-paths";

const GALLERY_DIR = galleryDir();
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp"]);

export async function GET() {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const images = await prisma.galleryImage.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return NextResponse.json({ images });
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const form = await request.formData();
  const file = form.get("file");
  const caption = String(form.get("caption") ?? "").trim();

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "File foto belum dipilih." }, { status: 400 });
  }
  if (!ALLOWED.has(file.type)) {
    return NextResponse.json(
      { error: "Gunakan JPG, PNG, atau WEBP." },
      { status: 400 },
    );
  }

  const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  await mkdir(GALLERY_DIR, { recursive: true });
  const filename = `${nanoid(10)}.${ext}`;
  await writeFile(path.join(GALLERY_DIR, filename), Buffer.from(await file.arrayBuffer()));

  const last = await prisma.galleryImage.findFirst({
    orderBy: { sortOrder: "desc" },
  });
  const image = await prisma.galleryImage.create({
    data: {
      filename,
      caption,
      sortOrder: (last?.sortOrder ?? 0) + 1,
    },
  });

  return NextResponse.json({ image });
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
    return NextResponse.json({ error: "ID foto diperlukan." }, { status: 400 });
  }

  const image = await prisma.galleryImage.findUnique({ where: { id } });
  if (!image) {
    return NextResponse.json({ error: "Foto tidak ditemukan." }, { status: 404 });
  }

  await prisma.galleryImage.delete({ where: { id } });
  try {
    await unlink(path.join(GALLERY_DIR, image.filename));
  } catch {
    // ignore missing file
  }

  return NextResponse.json({ ok: true });
}
