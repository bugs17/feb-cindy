#!/bin/sh
set -e

mkdir -p /app/realDb /app/uploads/music /app/uploads/gallery
if ls /app/public/music/*.mp3 >/dev/null 2>&1; then
  cp -n /app/public/music/*.mp3 /app/uploads/music/ 2>/dev/null || true
fi

export DATABASE_URL="${DATABASE_URL:-file:/app/realDb/undangan.db}"

echo "Prisma migrate deploy (buat SQLite jika belum ada, tidak menghapus data yang sudah ada)"
npx prisma migrate deploy

echo "Salin foto pasangan ke volume gallery jika belum ada"
npx tsx prisma/ensure-bundled-photos.ts

exec "$@"
