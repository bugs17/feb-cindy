import { prisma } from "./prisma";

export type StoryBeat = {
  title: string;
  text: string;
};

export type WeddingSettings = {
  groomName: string;
  brideName: string;
  groomFullName: string;
  brideFullName: string;
  groomParents: string;
  brideParents: string;
  weddingDate: string;
  akadDate: string;
  akadTime: string;
  akadVenue: string;
  akadAddress: string;
  resepsiDate: string;
  resepsiTime: string;
  resepsiVenue: string;
  resepsiAddress: string;
  mapsUrl: string;
  mapsEmbedUrl: string;
  quote: string;
  quoteSource: string;
  openingMessage: string;
  ceremonyTitle: string;
  story: StoryBeat[];
  bankName: string;
  bankAccount: string;
  bankHolder: string;
  closingMessage: string;
};

export const defaultSettings: WeddingSettings = {
  groomName: "Febrian",
  brideName: "Cindy",
  groomFullName: "Ignasius Febrian Silubun, S.H.",
  brideFullName: "Aureilia Desindiyani Dosom, S.T.",
  groomParents:
    "Putra Bungsu dari Sembilan Bersaudara, Bapak Bonefasius Silubun & Ibu Maria Theresa Layanan",
  brideParents:
    "Putri Tunggal dari Bapak Agustinus Subardi Dosom, S.Pd. & Ibu Maria Imakutilda Tadimah",
  weddingDate: "2026-12-28T10:00:00+09:00",
  akadDate: "Senin, 28 Desember 2026",
  akadTime: "10.00 WIT – Selesai",
  akadVenue: "Gereja Katholik Santo Yoseph Vert",
  akadAddress: "Tanah Merah, Boven Digoel",
  resepsiDate: "Senin, 28 Desember 2026",
  resepsiTime: "18.00 WIT – Selesai",
  resepsiVenue: "Aula Kodim 1711/Boven Digoel",
  resepsiAddress: "Jalan Trans Papua Km. 6, Tanah Merah",
  mapsUrl: "https://maps.google.com/?q=Kodim+1711+Boven+Digoel+Tanah+Merah",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Kodim%201711%20Boven%20Digoel%20Tanah%20Merah&t=&z=15&ie=UTF8&iwloc=&output=embed",
  quote:
    "Demikianlah mereka bukan lagi dua, melainkan satu. Karena itu, apa yang telah dipersatukan Allah, tidak boleh diceraikan manusia.",
  quoteSource: "Matius 19:6",
  openingMessage:
    "Dengan penuh syukur kepada Tuhan Yang Maha Kasih, atas berkat dan penyertaan-Nya, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri Perayaan Sakramen Perkawinan putra-putri kami.",
  ceremonyTitle: "Pemberkatan",
  story: [
    {
      title: "Pertemuan",
      text: "Tuhan mempertemukan dua hati di waktu yang paling indah. Dari senyum yang sederhana, tumbuh rasa yang tak terduga.",
    },
    {
      title: "Menjalin Hati",
      text: "Hari-hari terasa lebih hangat. Kami belajar merawat, mendengar, dan tumbuh bersama dalam doa yang sama.",
    },
    {
      title: "Ikatan Suci",
      text: "Dengan restu orang tua dan berkat Tuhan, kami melangkah ke altar untuk menyatakan janji setia dalam Sakramen Perkawinan.",
    },
  ],
  bankName: "BRI",
  bankAccount: "380901014893531",
  bankHolder: "Aureilia Desindiyani Dosom",
  closingMessage:
    "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai.",
};

export async function getSettings(): Promise<WeddingSettings> {
  const rows = await prisma.setting.findMany();
  const map = Object.fromEntries(rows.map((row) => [row.key, row.value]));
  const storyRaw = map.story;

  let story = defaultSettings.story;
  if (storyRaw) {
    try {
      const parsed = JSON.parse(storyRaw) as StoryBeat[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        story = parsed;
      }
    } catch {
      story = defaultSettings.story;
    }
  }

  return {
    groomName: map.groomName ?? defaultSettings.groomName,
    brideName: map.brideName ?? defaultSettings.brideName,
    groomFullName: map.groomFullName ?? defaultSettings.groomFullName,
    brideFullName: map.brideFullName ?? defaultSettings.brideFullName,
    groomParents: map.groomParents ?? defaultSettings.groomParents,
    brideParents: map.brideParents ?? defaultSettings.brideParents,
    weddingDate: map.weddingDate ?? defaultSettings.weddingDate,
    akadDate: map.akadDate ?? defaultSettings.akadDate,
    akadTime: map.akadTime ?? defaultSettings.akadTime,
    akadVenue: map.akadVenue ?? defaultSettings.akadVenue,
    akadAddress: map.akadAddress ?? defaultSettings.akadAddress,
    resepsiDate: map.resepsiDate ?? defaultSettings.resepsiDate,
    resepsiTime: map.resepsiTime ?? defaultSettings.resepsiTime,
    resepsiVenue: map.resepsiVenue ?? defaultSettings.resepsiVenue,
    resepsiAddress: map.resepsiAddress ?? defaultSettings.resepsiAddress,
    mapsUrl: map.mapsUrl ?? defaultSettings.mapsUrl,
    mapsEmbedUrl: map.mapsEmbedUrl ?? defaultSettings.mapsEmbedUrl,
    quote: map.quote ?? defaultSettings.quote,
    quoteSource: map.quoteSource ?? defaultSettings.quoteSource,
    openingMessage: map.openingMessage ?? defaultSettings.openingMessage,
    ceremonyTitle: map.ceremonyTitle ?? defaultSettings.ceremonyTitle,
    story,
    bankName: map.bankName ?? defaultSettings.bankName,
    bankAccount: map.bankAccount ?? defaultSettings.bankAccount,
    bankHolder: map.bankHolder ?? defaultSettings.bankHolder,
    closingMessage: map.closingMessage ?? defaultSettings.closingMessage,
  };
}

export async function saveSettings(payload: WeddingSettings) {
  const entries: Array<[string, string]> = [
    ["groomName", payload.groomName],
    ["brideName", payload.brideName],
    ["groomFullName", payload.groomFullName],
    ["brideFullName", payload.brideFullName],
    ["groomParents", payload.groomParents],
    ["brideParents", payload.brideParents],
    ["weddingDate", payload.weddingDate],
    ["akadDate", payload.akadDate],
    ["akadTime", payload.akadTime],
    ["akadVenue", payload.akadVenue],
    ["akadAddress", payload.akadAddress],
    ["resepsiDate", payload.resepsiDate],
    ["resepsiTime", payload.resepsiTime],
    ["resepsiVenue", payload.resepsiVenue],
    ["resepsiAddress", payload.resepsiAddress],
    ["mapsUrl", payload.mapsUrl],
    ["mapsEmbedUrl", payload.mapsEmbedUrl],
    ["quote", payload.quote],
    ["quoteSource", payload.quoteSource],
    ["openingMessage", payload.openingMessage],
    ["ceremonyTitle", payload.ceremonyTitle],
    ["story", JSON.stringify(payload.story)],
    ["bankName", payload.bankName],
    ["bankAccount", payload.bankAccount],
    ["bankHolder", payload.bankHolder],
    ["closingMessage", payload.closingMessage],
  ];

  await prisma.$transaction(
    entries.map(([key, value]) =>
      prisma.setting.upsert({
        where: { key },
        update: { value },
        create: { key, value },
      }),
    ),
  );
}
