# Ruansa — Demo Toko Roti

Situs toko roti demo untuk portofolio. **Demo project**: seluruh nama, alamat,
jam buka, nomor telepon, dan harga adalah data contoh, bukan bisnis nyata.

Tagline: *Hangatnya Roti, Dekatnya Cerita.*

## Yang bisa dilakukan

- Menjelajahi katalog produk (roti, pastry, kue, minuman).
- Memfilter menu berdasarkan kategori lewat URL, misalnya
  `/menu?kategori=pastry`.
- Melihat detail produk dan menambahkannya ke keranjang.
- Mengubah jumlah produk, menghapus item, dan mengosongkan keranjang.
- Mempersiapkan pesanan dalam format teks dan membukanya di WhatsApp.

Ini **bukan** sistem pemesanan sungguhan. Tidak ada pembayaran, backend,
database, atau konfirmasi otomatis. Pesanan dianggap dikonfirmasi hanya
setelah penjual membalas pesanan WhatsApp.

## Placeholder yang harus diganti

| Item | Lokasi | Catatan |
| --- | --- | --- |
| Nomor WhatsApp | `src/lib/whatsapp.ts` (`WHATSAPP_NUMBER`) | Format internasional tanpa `+` atau nol depan (`62...`) |
| Nama, alamat, jam buka | `src/components/layout/Footer.tsx`, `src/pages/ContactPage.tsx` | Data fiktif |
| Harga produk | `src/data/products.ts` | Data contoh |
| Judul dan meta | `index.html`, tiap file di `src/pages/` | Sesuaikan bila dipakai sungguhan |

## Menjalankan proyek

```bash
npm install
npm run dev
```

Skrip lain:

```bash
npm run build   # tsc -b && vite build
npm run lint    # oxlint
npm run preview # preview hasil build
```

Deploy statis ke Netlify: build command `npm run build`, publish directory
`dist`. File `public/_redirects` menangani akses langsung ke rute seperti
`/menu/croissant-butter`.

## Stack

React 19, Vite 8, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`),
React Router, Lucide React, Fontsource (DM Serif Display + Plus Jakarta Sans).
Semua token warna, tipografi, dan spacing didefinisikan di
`src/index.css` melalui `@theme`.

## Kredit gambar

Gambar produk dan lifestyle akan ditambahkan pada tahap aset. Setiap sumber
free-license akan dicantumkan di sini bersama tautan dan nama penciptanya.
