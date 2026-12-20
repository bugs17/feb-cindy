import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    slug?: string;
    attending?: boolean;
    guestCount?: number;
    message?: string;
  };

  const slug = body.slug?.trim();
  if (!slug || typeof body.attending !== "boolean") {
    return NextResponse.json({ error: "Data RSVP tidak lengkap." }, { status: 400 });
  }

  const guest = await prisma.guest.findUnique({ where: { slug } });
  if (!guest) {
    return NextResponse.json({ error: "Tamu tidak ditemukan." }, { status: 404 });
  }

  const guestCount = Math.min(20, Math.max(1, Number(body.guestCount ?? 1)));
  const rsvp = await prisma.rsvp.upsert({
    where: { guestId: guest.id },
    update: {
      attending: body.attending,
      guestCount,
      message: body.message?.trim() || null,
    },
    create: {
      guestId: guest.id,
      attending: body.attending,
      guestCount,
      message: body.message?.trim() || null,
    },
  });

  return NextResponse.json({ rsvp });
}
