import { stat } from "fs/promises";
import path from "path";

export const BUNDLED_PHOTOS = [
  "cindy-febrian.jpg",
  "cindy-febrian-adat.jpg",
  "cindy-febrian-grotto.jpg",
] as const;

export function musicDir() {
  return process.env.MUSIC_DIR ?? path.join(process.cwd(), "uploads", "music");
}

export function galleryDir() {
  return process.env.GALLERY_DIR ?? path.join(process.cwd(), "public", "gallery");
}

export function imagesDir() {
  return path.join(process.cwd(), "public", "images");
}

export function safeMusicName(filename: string) {
  return /^[A-Za-z0-9._-]+\.mp3$/i.test(filename) ? filename : null;
}

export function safeGalleryName(filename: string) {
  return /^[A-Za-z0-9._-]+\.(jpe?g|png|webp)$/i.test(filename) ? filename : null;
}

export function isBundledPhoto(filename: string) {
  return (BUNDLED_PHOTOS as readonly string[]).includes(filename);
}

export async function resolvePublicImage(filename: string) {
  const candidates = [
    path.join(imagesDir(), filename),
    path.join(process.cwd(), "public", "gallery", filename),
    path.join(galleryDir(), filename),
  ];
  for (const filePath of candidates) {
    try {
      const info = await stat(filePath);
      if (info.isFile()) return { filePath, size: info.size };
    } catch {
      // try next
    }
  }
  return null;
}

export function musicPublicUrl(filename: string) {
  return `/api/media/music/${filename}`;
}

export async function resolveMusicFile(filename: string) {
  const candidates = [
    path.join(musicDir(), filename),
    path.join(process.cwd(), "uploads", "music", filename),
    path.join("/app/uploads/music", filename),
    path.join(process.cwd(), "public", "music", filename),
  ];
  const unique = [...new Set(candidates)];
  for (const filePath of unique) {
    try {
      const info = await stat(filePath);
      if (info.isFile()) return { filePath, size: info.size };
    } catch {
      // try next
    }
  }
  return null;
}

export async function resolveGalleryFile(filename: string) {
  const candidates = [
    path.join(galleryDir(), filename),
    path.join(process.cwd(), "public", "gallery", filename),
    path.join(imagesDir(), filename),
  ];
  for (const filePath of candidates) {
    try {
      const info = await stat(filePath);
      if (info.isFile()) return { filePath, size: info.size };
    } catch {
      // try next
    }
  }
  return null;
}
