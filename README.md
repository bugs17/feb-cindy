# Feb Undangan

Undangan nikah online dengan dashboard admin. Setiap hadirin mendapat tautan unik yang bisa disalin dan dikirim lewat WhatsApp secara manual.

## Fitur

- Undangan personal per tamu (`/invite/[slug]`) bertema putih–maroon + animasi
- Import CSV nama + nomor WhatsApp
- Salin tautan undangan / buka chat WhatsApp siap kirim
- Pilih lagu yang diputar saat undangan dibuka
- RSVP, ucapan, galeri, dan pengaturan isi undangan

## Mulai

```bash
npm install
npx prisma migrate dev
npm run db:seed
npm run dev
```

Buka [http://localhost:3000/admin](http://localhost:3000/admin)

- Password default: `admin123` (ubah di `.env`)
- Pratinjau undangan: [http://localhost:3000/invite/preview](http://localhost:3000/invite/preview)

## CSV tamu

```csv
nama,whatsapp
Budi Santoso,081234567890
Siti Aminah,082345678901
```

Contoh file ada di `public/contoh-tamu.csv`.
