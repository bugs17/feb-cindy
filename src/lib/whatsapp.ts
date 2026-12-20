export function normalizeWhatsApp(input: string): string {
  let digits = input.replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) {
    digits = digits.slice(1);
  }
  if (digits.startsWith("0")) {
    digits = `62${digits.slice(1)}`;
  } else if (digits.startsWith("8")) {
    digits = `62${digits}`;
  }
  return digits;
}

export function isValidWhatsApp(number: string): boolean {
  return /^62\d{8,13}$/.test(number);
}

export function buildInviteMessage(name: string, url: string) {
  return [
    "Salam sejahtera dalam kasih Kristus,",
    "",
    `Yth. ${name}`,
    "",
    "Dengan penuh syukur kepada Tuhan Yang Maha Kasih, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri Perayaan Sakramen Perkawinan Cindy & Febrian.",
    "",
    `Undangan digital: ${url}`,
    "",
    "Merupakan suatu kehormatan apabila berkenan hadir dan memberikan doa restu.",
    "",
    "Tuhan memberkati.",
  ].join("\n");
}

export function buildWhatsAppLink(whatsapp: string, text: string) {
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
}
