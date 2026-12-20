import { PrismaClient } from "@prisma/client";
import { nanoid } from "nanoid";
import { defaultSettings } from "../src/lib/settings";

const prisma = new PrismaClient();

const sampleGuests = [
  { name: "Tamu Undangan", whatsapp: "628111000001", slug: "preview" },
  { name: "Budi Santoso", whatsapp: "628121000001", slug: nanoid(8) },
  { name: "Siti Aminah", whatsapp: "628131000002", slug: nanoid(8) },
  { name: "Andi Wijaya & Keluarga", whatsapp: "628141000003", slug: nanoid(8) },
];

async function main() {
  const settingEntries: Array<[string, string]> = [
    ["groomName", defaultSettings.groomName],
    ["brideName", defaultSettings.brideName],
    ["groomFullName", defaultSettings.groomFullName],
    ["brideFullName", defaultSettings.brideFullName],
    ["groomParents", defaultSettings.groomParents],
    ["brideParents", defaultSettings.brideParents],
    ["weddingDate", defaultSettings.weddingDate],
    ["akadDate", defaultSettings.akadDate],
    ["akadTime", defaultSettings.akadTime],
    ["akadVenue", defaultSettings.akadVenue],
    ["akadAddress", defaultSettings.akadAddress],
    ["resepsiDate", defaultSettings.resepsiDate],
    ["resepsiTime", defaultSettings.resepsiTime],
    ["resepsiVenue", defaultSettings.resepsiVenue],
    ["resepsiAddress", defaultSettings.resepsiAddress],
    ["mapsUrl", defaultSettings.mapsUrl],
    ["mapsEmbedUrl", defaultSettings.mapsEmbedUrl],
    ["quote", defaultSettings.quote],
    ["quoteSource", defaultSettings.quoteSource],
    ["openingMessage", defaultSettings.openingMessage],
    ["ceremonyTitle", defaultSettings.ceremonyTitle],
    ["story", JSON.stringify(defaultSettings.story)],
    ["bankName", defaultSettings.bankName],
    ["bankAccount", defaultSettings.bankAccount],
    ["bankHolder", defaultSettings.bankHolder],
    ["closingMessage", defaultSettings.closingMessage],
    ["hostsBride", JSON.stringify(defaultSettings.hostsBride)],
    ["hostsGroom", JSON.stringify(defaultSettings.hostsGroom)],
  ];

  for (const [key, value] of settingEntries) {
    await prisma.setting.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
  }

  for (const guest of sampleGuests) {
    await prisma.guest.upsert({
      where: { whatsapp: guest.whatsapp },
      update: { name: guest.name, slug: guest.slug },
      create: guest,
    });
  }

  const galleryPhotos = [
    { filename: "cindy-febrian-adat.jpg", caption: "Busana adat", sortOrder: 1 },
    { filename: "cindy-febrian-grotto.jpg", caption: "Gua Maria", sortOrder: 2 },
    { filename: "cindy-febrian.jpg", caption: "Cindy & Febrian", sortOrder: 3 },
  ];

  for (const photo of galleryPhotos) {
    const existing = await prisma.galleryImage.findFirst({
      where: { filename: photo.filename },
    });
    if (!existing) {
      await prisma.galleryImage.create({ data: photo });
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
