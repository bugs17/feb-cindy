import { NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { parseGuestCsv } from "@/lib/csv";

export async function POST(request: Request) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "File CSV belum dipilih." },
      { status: 400 },
    );
  }

  const content = await file.text();
  const { guests, errors } = parseGuestCsv(content);

  if (guests.length === 0) {
    return NextResponse.json(
      {
        error: "Tidak ada data tamu yang valid di CSV.",
        errors,
        imported: 0,
        skipped: 0,
      },
      { status: 400 },
    );
  }

  let imported = 0;
  let skipped = 0;

  for (const guest of guests) {
    const existing = await prisma.guest.findUnique({
      where: { whatsapp: guest.whatsapp },
    });
    if (existing) {
      skipped += 1;
      continue;
    }
    await prisma.guest.create({
      data: {
        name: guest.name,
        whatsapp: guest.whatsapp,
        slug: nanoid(8),
      },
    });
    imported += 1;
  }

  return NextResponse.json({
    imported,
    skipped,
    errors,
    totalParsed: guests.length,
  });
}
