import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const wishes = await prisma.wish.findMany({
    orderBy: { createdAt: "desc" },
    take: 40,
  });
  return NextResponse.json({ wishes });
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    slug?: string;
    name?: string;
    message?: string;
  };

  const message = body.message?.trim() ?? "";
  const name = body.name?.trim() ?? "";
  if (!name || !message) {
    return NextResponse.json(
      { error: "Nama dan ucapan wajib diisi." },
      { status: 400 },
    );
  }

  let guestId: string | null = null;
  if (body.slug) {
    const guest = await prisma.guest.findUnique({ where: { slug: body.slug } });
    guestId = guest?.id ?? null;
  }

  const wish = await prisma.wish.create({
    data: {
      name,
      message,
      guestId,
    },
  });

  return NextResponse.json({ wish });
}
