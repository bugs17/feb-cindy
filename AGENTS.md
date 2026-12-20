# Feb Undangan

Undangan nikah digital (Next.js App Router + Prisma). Setiap tamu punya tautan unik. Admin mengelola tamu via CSV, lagu, galeri, dan naskah undangan.

## Stack

- Next.js 16 (App Router, TypeScript, Tailwind v4)
- Prisma 6 + SQLite (`prisma/dev.db`)
- Framer Motion untuk animasi undangan
- Auth admin: cookie JWT (`jose`), password dari `ADMIN_PASSWORD`

## Perintah

```bash
npm install
npx prisma migrate dev
npm run db:seed
npm run dev
```

- App: http://localhost:3000
- Admin: http://localhost:3000/admin (password default `admin123`)
- Pratinjau undangan: http://localhost:3000/invite/preview

Jangan commit `.env`, file SQLite, atau hasil upload di `public/music` dan `public/gallery`.

## Dev server & browser

Jangan buka browser di dalam Cursor (browser tools / Simple Browser). Jangan jalankan `npm run dev` dari agent.

User menjalankan dev server sendiri di terminal, lalu membuka app di browser terpisah. Agent cukup menulis kode, lalu sebutkan URL/perintah jika perlu.

## Arsitektur

| Area | Path |
| --- | --- |
| Undangan tamu | `src/app/invite/[slug]/page.tsx` + `src/components/invitation/` |
| Dashboard | `src/app/admin/(panel)/` |
| Login admin | `src/app/admin/login/page.tsx` |
| API admin | `src/app/api/admin/` |
| RSVP / ucapan | `src/app/api/rsvp/route.ts`, `src/app/api/wishes/route.ts` |
| Prisma | `prisma/schema.prisma`, helper `src/lib/prisma.ts` |
| Naskah undangan | `src/lib/settings.ts` |

Middleware `src/middleware.ts` melindungi `/admin` kecuali `/admin/login`.

## Model data

- `Guest`: `name`, `whatsapp` (unik, format `62...`), `slug` (unik, 8 karakter) → URL `/invite/{slug}`
- `Rsvp`: 1:1 dengan tamu
- `Wish`: ucapan, opsional terhubung ke tamu
- `Music`: file MP3 di `public/music`; tepat satu `isActive`
- `GalleryImage`: file di `public/gallery`
- `Setting`: key-value untuk nama, jadwal, lokasi, rekening, kisah

## Tamu & CSV

Format CSV: `nama,whatsapp`. Header lain yang dikenali: `name`, `no_wa`, `phone`, `hp`.

Alur import (`src/app/api/admin/guests/import/route.ts`): parse CSV → normalisasi nomor (`08xx` / `8xx` → `62xx`) → loop insert ke DB, skip nomor yang sudah ada.

Admin menyalin tautan unik atau membuka WhatsApp dengan pesan siap kirim. Pengiriman WhatsApp tetap manual.

Contoh file: `public/contoh-tamu.csv`.

## Undangan

Pernikahan Kristen Katolik: **Cindy** (Aureilia Desindiyani Dosom) & **Febrian** (Ignasius Febrian Silubun). Upacara adalah **Pemberkatan / Sakramen Perkawinan**, bukan akad. Naskah memakai ayat Injil (bukan Al-Qur'an) dan salam Kristiani.

Tema tetap putih + maroon (`src/app/globals.css`). Musik mulai setelah tamu menekan **Buka Undangan** (syarat gesture browser).

Ubah copy/jadwal lewat `/admin/pengaturan`, bukan hardcode di komponen kecuali fallback di `defaultSettings`.

## Konvensi

- Bahasa UI: Indonesia
- Server Component untuk fetch; `"use client"` hanya untuk interaksi/animasi
- Route API admin memanggil `requireAdmin()`
- Nomor WhatsApp selalu disimpan dalam format internasional `62`
- Jangan menambah dependency kecuali diperlukan
- Setelah ubah `schema.prisma`, jalankan `npx prisma migrate dev`
- Jangan buka browser Cursor dan jangan start dev server; user yang menjalankan di terminal dan browser sendiri

## Docker (server)

Jangan commit `.env` atau file SQLite. Di server, buat `.env` dan folder `realDb/` + `uploads/`.

`docker-entrypoint.sh` menjalankan `prisma migrate deploy` setiap container start: membuat SQLite di volume jika belum ada, dan **tidak** mereset data yang sudah ada.

```bash
# .env di server
DATABASE_URL="file:/app/realDb/undangan.db"
docker compose up -d --build
```

## Env

Lihat `.env.example`: `DATABASE_URL`, `ADMIN_PASSWORD`, `JWT_SECRET`, `NEXT_PUBLIC_APP_URL`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
