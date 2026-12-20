#!/bin/sh
set -e

mkdir -p /app/realDb /app/uploads/music /app/uploads/gallery

if [ ! -L /app/public/music ]; then
  rm -rf /app/public/music
  ln -sfn /app/uploads/music /app/public/music
fi

if [ ! -L /app/public/gallery ]; then
  rm -rf /app/public/gallery
  ln -sfn /app/uploads/gallery /app/public/gallery
fi

export DATABASE_URL="${DATABASE_URL:-file:/app/realDb/undangan.db}"

echo "Prisma migrate deploy (buat SQLite jika belum ada, tidak menghapus data yang sudah ada)"
npx prisma migrate deploy

exec "$@"
