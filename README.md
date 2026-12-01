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

Deploy statis: build command `npm run build`, publish directory `dist`.

- **Netlify:** `public/_redirects` menangani akses langsung ke rute seperti
  `/menu/croissant-butter`.
- **Vercel:** `vercel.json` berisi rewrite `/(.*)` → `/index.html` supaya
  deep link dan refresh pada rute SPA tidak 404.

## Stack

React 19, Vite 8, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`),
React Router, Lucide React, Fontsource (DM Serif Display + Plus Jakarta Sans).
Semua token warna, tipografi, dan spacing didefinisikan di
`src/index.css` melalui `@theme`.

## Aset logo

File logo sumber ada di `public/images/` (`Logo 1`, `Logo 2`, `Logo 3`, dan
`logo 4 ruansa`). Untuk tampilan, digunakan turunan yang sudah di-crop agar
tidak terkubur padding:

- `logo-header.png` — dari `Logo 3 ruansa.png`, dipakai di header.
- `logo-icon.png` — dari `logo 4 ruansa.png`, dipakai sebagai favicon 64×64.

## Kredit gambar

Seluruh gambar berasal dari [Unsplash](https://unsplash.com/license) (free
license), diunduh dalam format WebP dan disimpan di `public/images/`.
Kredit berupa ID foto Unsplash:

| File | ID foto |
| --- | --- |
| `roti-tawar-susu.webp` | `photo-1509440159596-0249088772ff` |
| `roti-tawar-gandum.webp` | `photo-1549931319-a545dcf3bc73` |
| `roti-sobek-cokelat.webp` | `photo-1606313564200-e75d5e30476c` |
| `sourdough-loaf.webp` | `photo-1534620808146-d33bb39128b2` |
| `croissant-butter.webp` | `photo-1623334044303-241021148842` |
| `pain-au-chocolat.webp` | `photo-1555507036-ab1f4038808a` |
| `danish-apel-kayu-manis.webp` | `photo-1509365465985-25d11c17e812` |
| `roti-abon-pedas.webp` | `photo-1612203985729-70726954388c` |
| `banana-cake-potong.webp` | `photo-1565958011703-44f9829ba187` |
| `brownies-panggang.webp` | `photo-1597318181409-cf64d0b5d8a2` |
| `bolu-pandan-mini.webp` | `photo-1519869325930-281384150729` |
| `chiffon-pandan-utuh.webp` | `photo-1578985545062-69928b1d9587` |
| `es-kopi-susu-gula-aren.webp` | `photo-1461023058943-07fcbe16d735` |
| `teh-melati-dingin.webp` | `photo-1544787219-7f47ccb76574` |
| `cokelat-panas.webp` | `photo-1542990253-0d0f5be5f0ed` |
| `hero-bakery.webp` | `photo-1608198093002-ad4e005484ec` |
