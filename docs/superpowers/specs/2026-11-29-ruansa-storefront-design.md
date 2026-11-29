# Ruansa Storefront — Execution Design

> **Tanggal:** 2026-11-29
> **Sumber kebenaran:** `.opencode/skills/ruansa-design-system.md` (revision 2)
> **Status:** Disetujui untuk dieksekusi bertahap per modul

## Intent & why

Membangun **Ruansa**, situs toko roti demo *frontend-only* untuk portofolio
ELORA. Tujuannya menunjukkan kemampuan membuat website yang rapi, responsif,
dan mudah dipakai untuk UMKM Indonesia — bukan membangun platform commerce
penuh. Semua data bisnis (nama, alamat, jam, telepon, harga) adalah demo dan
footer wajib menampilkan label "Demo project".

Seluruh spesifikasi visual, stack, data model, dan kriteria selesai sudah
ada di file sumber di atas. Dokumen ini hanya mencatat keputusan eksekusi
yang diambil selama sesi brainstorming dan tidak mengulang isi tersebut.

## Goals

- Situs multi-halaman yang bisa dinavigasi: Beranda, Menu, detail produk,
  Tentang, Kontak, Keranjang, dan 404.
- Design system lengkap (token warna, tipografi, spacing) terpasang sejak
  awal agar tidak ada pekerjaan ulang.
- Keranjang dengan `localStorage` dan handoff pesanan via WhatsApp.
- Memenuhi kriteria aksesibilitas, responsivitas, dan Lighthouse di
  *definition of done* file sumber.

## Non-goals

- Backend, database, CMS, autentikasi, admin dashboard.
- Pembayaran online, ongkir otomatis, pelacakan pengiriman.
- Varian produk, integrasi WhatsApp API, analitik kompleks.

## Anti-goals

- Mengklaim pesanan "terkonfirmasi" hanya karena WhatsApp terbuka.
- Menampilkan data demo seolah-olah bisnis nyata.
- Menambah library tanpa kebutuhan nyata (Redux, Framer Motion, UI kit).

## Constraints

- React + Vite + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`),
  React Router, Lucide React, Fontsource. Stack ini sudah diputuskan di
  file sumber dan tidak dibuka ulang.
- UI berbahasa Indonesia; kode, route, dan nama token berbahasa Inggris.
- Navigasi dan kontrol minimal 44 × 44px; fokus terlihat; `prefers-reduced-motion`
  dihormati; skip link tersedia.
- Folder/package masih bernama `toko-roti`, tetapi brand di UI adalah
  **Ruansa**.

## Approaches

| Pendekatan | Tradeoff | Keputusan |
| --- | --- | --- |
| **A. Fondasi + router + placeholder page** | Sedikit lebih banyak kerja di awal, tapi nav benar-benar bekerja dan tidak ada revisi saat konten masuk | **Dipilih** |
| B. Shell statis tanpa router | Lebih cepat terlihat, tetapi link inert dan router harus dipasang ulang | Ditolak |
| C. Spike visual saja | Cepat cek warna/tipografi, tapi bukan fondasi yang bisa dilanjutkan | Ditolak |

## Keputusan kecil (call saya, bisa dikoreksi)

- Badge keranjang di modul awal menampilkan angka `0` sebagai placeholder
  karena state keranjang belum dibangun.
- Tiap halaman placeholder memakai judul dan `<title>`/meta sementara.

## Urutan eksekusi per modul

Eksekusi bertahap, bukan sekali jadi. Satu modul diselesaikan dan
diverifikasi sebelum lanjut:

1. **Setup** — Tailwind v4, token `@theme`, Fontsource, base styles,
   struktur folder, dependency (React Router, Lucide).
2. **Halaman** — layout bersama (header, mobile nav, footer, skip link),
   React Router, 7 halaman placeholder, judul/meta per halaman.
3. **Katalog** — tipe data, `products.ts` (15 produk), product card
   (standar + kompak), product grid.
4. **Filter** — filter kategori berbasis URL (`?kategori=`), pencarian bila
   dibutuhkan, empty state.
5. **Keranjang** — Context + `useReducer`, `localStorage` defensif,
   quantity controls, halaman keranjang, state kosong dan "Habis".
6. **WhatsApp** — shared rupiah formatter, generator pesan, tautan
   `wa.me` dengan `encodeURIComponent`, copy "belum dikonfirmasi".
7. **Polishing / responsif** — detail produk, About/Contact konten, 404,
   aksesibilitas, WebP + alt text, `_redirects`, README credits, verifikasi
   akhir sesuai *definition of done*.

## Yang tersisa untuk builder

Seluruh langkah 1–12 di file sumber, dikerjakan mengikuti urutan modul di
atas. Setiap modul diverifikasi (build/lint, dan pengecekan manual di
browser bila tersedia) sebelum modul berikutnya dimulai.
