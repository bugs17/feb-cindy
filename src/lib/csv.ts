import Papa from "papaparse";
import { isValidWhatsApp, normalizeWhatsApp } from "@/lib/whatsapp";

export type CsvGuestRow = {
  name: string;
  whatsapp: string;
};

export type CsvParseResult = {
  guests: CsvGuestRow[];
  errors: string[];
};

function pickField(
  row: Record<string, string>,
  aliases: string[],
): string | undefined {
  const keys = Object.keys(row);
  for (const alias of aliases) {
    const match = keys.find(
      (key) => key.trim().toLowerCase().replace(/[\s._-]+/g, "") === alias,
    );
    if (match && row[match]?.trim()) {
      return row[match].trim();
    }
  }
  return undefined;
}

export function parseGuestCsv(content: string): CsvParseResult {
  const parsed = Papa.parse<Record<string, string>>(content, {
    header: true,
    skipEmptyLines: "greedy",
    transformHeader: (header) => header.replace(/^\uFEFF/, "").trim(),
  });

  const guests: CsvGuestRow[] = [];
  const errors: string[] = [];
  const seen = new Set<string>();

  if (parsed.errors.length > 0) {
    for (const error of parsed.errors.slice(0, 5)) {
      errors.push(`Baris ${error.row ?? "?"}: ${error.message}`);
    }
  }

  parsed.data.forEach((row, index) => {
    const line = index + 2;
    const name = pickField(row, [
      "nama",
      "namatamu",
      "name",
      "guest",
      "guestname",
      "namahadirin",
    ]);
    const rawWhatsapp = pickField(row, [
      "whatsapp",
      "nowa",
      "nowhatsapp",
      "nomorwhatsapp",
      "nomorwa",
      "hp",
      "phone",
      "telepon",
      "nohp",
    ]);

    if (!name && !rawWhatsapp) {
      return;
    }
    if (!name) {
      errors.push(`Baris ${line}: nama kosong`);
      return;
    }
    if (!rawWhatsapp) {
      errors.push(`Baris ${line}: nomor WhatsApp kosong (${name})`);
      return;
    }

    const whatsapp = normalizeWhatsApp(rawWhatsapp);
    if (!isValidWhatsApp(whatsapp)) {
      errors.push(`Baris ${line}: nomor tidak valid (${rawWhatsapp})`);
      return;
    }
    if (seen.has(whatsapp)) {
      errors.push(`Baris ${line}: nomor duplikat di CSV (${whatsapp})`);
      return;
    }

    seen.add(whatsapp);
    guests.push({ name, whatsapp });
  });

  return { guests, errors };
}
