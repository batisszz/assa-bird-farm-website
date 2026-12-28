# Assa Bird Farm: website landing page (statis)

Next.js + TypeScript + Tailwind CSS v4, diekspor menjadi **situs statis murni**: tanpa server, tanpa database, tanpa panel admin, tanpa login. Hasil build berupa folder `out/` berisi HTML, CSS, dan JavaScript kecil yang bisa dipasang di hosting statis mana pun.

## Menjalankan di komputer sendiri

Butuh Node.js 20 atau lebih baru.

```bash
npm install
npm run dev        # buka http://localhost:3000
npm run build      # menghasilkan folder out/ (siap diunggah)
npx serve out      # mencoba hasil build secara lokal
```

## Cara mengubah isi website (tanpa admin)

Semua isi yang sering berubah ada di satu berkas: **`lib/data.ts`**.

| Mau mengubah | Edit di `lib/data.ts` |
|---|---|
| Menambah burung | Tambah satu baris di daftar `rows` |
| Menyembunyikan burung yang sudah terjual | Ubah `visible` menjadi `false` (atau hapus barisnya) |
| Ganti foto | Simpan foto (WebP) di `public/foto/`, lalu tulis `"/foto/nama.webp"` |
| Ulasan, prestasi, langkah, FAQ | Ubah teks atau foto di daftar masing-masing |
| Nomor WhatsApp, alamat, jam buka | `lib/config.ts` |

Setelah mengubah, jalankan `npm run build` lalu unggah ulang isi folder `out/` (atau dorong ke Git bila memakai hosting yang otomatis membangun).

## Struktur

| Berkas | Isi |
|---|---|
| `app/page.tsx` | Seluruh halaman (Tailwind), dirender statis saat build |
| `app/globals.css` | Token desain (`@theme`), komponen kecil, dan motion berbasis CSS |
| `app/layout.tsx` | Metadata SEO dan font Hanken Grotesk (`next/font`, dihosting sendiri) |
| `components/` | `Navbar`, galeri (`BirdGallery`, `PrestasiGallery`, `TestimonialGallery`), `LeadForm`, `FloatingWA`, `MotionInit` |
| `lib/config.ts`, `lib/data.ts` | Pengaturan situs dan isi (data contoh) |

## Motion (ringan)

- Muncul saat gulir: galeri memakai CSS transition + `IntersectionObserver`; `PrestasiGallery` memakai pustaka **motion** untuk drag dan animasi kartu, hanya `transform` dan `opacity`.
- Hero (muncul berurutan, foto mengendap pelan), paralaks hero, dan bilah progres gulir: **CSS murni**, tanpa JavaScript.
- Akordeon FAQ membuka halus lewat CSS di browser yang mendukung.
- Semua motion mati otomatis bila pengguna memilih "kurangi gerakan".

## Masih contoh

Foto (Wikimedia Commons dan EOL, hanya prototipe), kode burung A01-A10, teks ulasan, dan galeri prestasi. Ganti sebelum diterbitkan. Setelah foto asli ada, kompres ke WebP (hero maks sekitar 150 KB, foto kartu sekitar 60 KB).

## Menerbitkan

Setelah domain dan hosting disepakati: unggah isi `out/` ke hosting statis (Vercel, Cloudflare Pages, Netlify, atau hosting biasa), isi `NEXT_PUBLIC_SITE_URL` dengan alamat asli, lalu daftarkan di Google Search Console dan buat Google Business Profile.
