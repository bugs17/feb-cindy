import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [guests, attending, declining, wishes, music] = await Promise.all([
    prisma.guest.count(),
    prisma.rsvp.count({ where: { attending: true } }),
    prisma.rsvp.count({ where: { attending: false } }),
    prisma.wish.count(),
    prisma.music.findFirst({ where: { isActive: true } }),
  ]);

  return NextResponse.json({
    guests,
    attending,
    declining,
    pending: guests - attending - declining,
    wishes,
    activeMusic: music?.title ?? null,
  });
}
