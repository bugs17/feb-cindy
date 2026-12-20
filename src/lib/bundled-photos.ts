export const BUNDLED_PHOTOS = [
  "cindy-febrian.jpg",
  "cindy-febrian-adat.jpg",
  "cindy-febrian-grotto.jpg",
] as const;

export function isBundledPhoto(filename: string) {
  return (BUNDLED_PHOTOS as readonly string[]).includes(filename);
}
