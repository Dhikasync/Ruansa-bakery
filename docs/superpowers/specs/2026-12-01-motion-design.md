# Motion Design — Short Design

> **Tanggal:** 2026-12-01
> **Status:** Diminta langsung oleh pengguna

## Intent

Seluruh halaman terasa "hidup" dengan animasi yang halus dan tidak mengganggu.
Spesifikasi sudah melarang library animasi dan efek berlebihan, jadi semua
gerakan memakai CSS transisi/keyframes yang sudah ada di browser.

## Goals

- Konten masuk dengan lembut saat muncul di viewport di semua halaman.
- Kartu, tombol, dan elemen navigasi punya respons hover/active yang konsisten.
- Menu mobile, notifikasi keranjang, dan FAQ punya gerakan masuk keluar.
- Pengguna dengan `prefers-reduced-motion` tetap mendapat konten yang terbaca.

## Non-goals

- Framer Motion atau dependency baru.
- Parallax, efek scroll berat, atau animasi yang terus berputar.
- Mengubah warna, tipografi, atau layout yang sudah disetujui.

## Keputusan implementasi

- Reveal memakai atribut `data-reveal` + `IntersectionObserver` di `SiteLayout`,
  dengan transisi opacity/translateY, bukan animation library.
- Stagger ringan lewat `transition-delay` berdasarkan posisi sibling.
- Micro-interaction memakai transisi warna/transform 150–250ms.
- `prefers-reduced-motion` sudah mematikan transisi/animasi di `index.css`;
  observer juga langsung menandai semua elemen sebagai terlihat.

## Yang tersisa untuk builder

Ubah `src/index.css`, `src/components/layout/SiteLayout.tsx`, dan komponen
terkait, lalu verifikasi build dan lint.
