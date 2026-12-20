import { copyFile, mkdir } from "fs/promises";
import { existsSync } from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";

const photos = [
  { filename: "cindy-febrian-adat.jpg", caption: "Busana adat", sortOrder: 1 },
  { filename: "cindy-febrian-grotto.jpg", caption: "Gua Maria", sortOrder: 2 },
  { filename: "cindy-febrian.jpg", caption: "Cindy & Febrian", sortOrder: 3 },
];

async function main() {
  const srcDir = path.join(process.cwd(), "public", "images");
  const destDir =
    process.env.GALLERY_DIR ?? path.join(process.cwd(), "public", "gallery");
  await mkdir(destDir, { recursive: true });

  for (const photo of photos) {
    const src = path.join(srcDir, photo.filename);
    const dest = path.join(destDir, photo.filename);
    if (existsSync(src) && !existsSync(dest)) {
      await copyFile(src, dest);
    }
  }

  const prisma = new PrismaClient();
  try {
    for (const photo of photos) {
      const existing = await prisma.galleryImage.findFirst({
        where: { filename: photo.filename },
      });
      if (!existing) {
        await prisma.galleryImage.create({ data: photo });
      }
    }
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error("ensure-bundled-photos failed", error);
  process.exit(1);
});
