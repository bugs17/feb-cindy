import { NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { isValidWhatsApp, normalizeWhatsApp } from "@/lib/whatsapp";

export async function GET() {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const guests = await prisma.guest.findMany({
    orderBy: { createdAt: "desc" },
    include: { rsvp: true },
  });

  return NextResponse.json({ guests });
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as { name?: string; whatsapp?: string };
  const name = body.name?.trim() ?? "";
  const whatsapp = normalizeWhatsApp(body.whatsapp ?? "");

  if (!name || !isValidWhatsApp(whatsapp)) {
    return NextResponse.json(
      { error: "Nama dan nomor WhatsApp wajib diisi dengan benar." },
      { status: 400 },
    );
  }

  const existing = await prisma.guest.findUnique({ where: { whatsapp } });
  if (existing) {
    return NextResponse.json(
      { error: "Nomor WhatsApp sudah terdaftar." },
      { status: 409 },
    );
  }

  const guest = await prisma.guest.create({
    data: { name, whatsapp, slug: nanoid(8) },
    include: { rsvp: true },
  });

  return NextResponse.json({ guest });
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
    return NextResponse.json({ error: "ID tamu diperlukan." }, { status: 400 });
  }

  await prisma.guest.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
