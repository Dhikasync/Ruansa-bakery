# Page Polish — Menu, Tentang, Kontak, Footer

> **Tanggal:** 2026-12-01
> **Status:** Diminta langsung oleh pengguna, lanjutan pendekatan A

## Intent

Melengkapi halaman yang masih terasa kosong setelah beranda diperbaiki:
Menu, Tentang, Kontak, dan footer. Fokusnya mengisi area kosong dengan
informasi yang benar-benar berguna bagi pengunjung demo, bukan dekorasi.

## Goals

- Menu: memberi konteks visual dan jumlah hasil filter tanpa mengubah URL filter.
- Tentang: menambah ringkasan angka, proses, dan penutup yang mengarah ke menu.
- Kontak: kartu informasi dengan ikon dan FAQ singkat berbasis aturan demo.
- Footer: memakai logo yang sudah disetujui dan menampilkan kontak dengan ikon.

## Non-goals

- Dependency baru, token warna/font baru, atau perubahan design system.
- Mengubah perilaku filter, keranjang, atau WhatsApp.
- Menyentuh `src/data/products.ts` — ada perubahan milik pengguna yang belum di-commit.

## Keputusan implementasi

- Ikon memakai `lucide-react` yang sudah terpasang.
- FAQ Kontak memakai `<details>` native (tanpa library) agar tetap accessible.
- sosial di footer ditampilkan sebagai teks placeholder yang jelas, bukan tautan palsu.
- Semua elemen interaktif tetap memenuhi target 44px dan fokus terlihat.

## Yang tersisa untuk builder

Ubah `src/pages/MenuPage.tsx`, `AboutPage.tsx`, `ContactPage.tsx`, dan
`src/components/layout/Footer.tsx`, lalu verifikasi build dan lint.
