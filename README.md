# Portfolio - Mochammad Hifzhi Syaukani

Portfolio modern berbasis Next.js (App Router) + Tailwind CSS dengan admin panel untuk mengelola konten.

## Fitur
- Landing page premium (hero, about, skills, proyek, sertifikat, CTA)
- Halaman Proyek, Sertifikat (filter + preview), Kontak (form tersimpan)
- Admin panel (`/admin`) untuk edit profil, proyek, sertifikat, dan melihat pesan masuk
- Data disimpan di `data/content.json` dan `data/messages.json`

## Menjalankan lokal
```bash
npm install
npm run dev
```
Buka http://localhost:3000

## Admin
- URL: `/admin/login`
- Password default: `admin123`
- Ganti password dengan env `ADMIN_PASSWORD` (lihat `.env.example`)

## Deploy (Vercel)
1. Push project ke GitHub
2. Import ke Vercel
3. Set Environment Variable `ADMIN_PASSWORD`
4. Deploy

> Catatan: pada hosting serverless (Vercel), penulisan file JSON runtime tidak persisten. Untuk penyimpanan persisten & production-grade, sambungkan ke Supabase (Auth + Database + Storage) dan ganti layer di `src/lib/content.ts`.

## Struktur penting
- `src/app/page.tsx` - Home
- `src/app/projects` - Halaman proyek
- `src/app/certificates` - Halaman sertifikat
- `src/app/contact` - Halaman kontak
- `src/app/admin` - Admin dashboard
- `data/content.json` - Konten situs
- `public/assets` - Gambar/foto/sertifikat
