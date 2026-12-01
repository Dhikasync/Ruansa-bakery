# Homepage Visual Enrichment — Short Design

> **Tanggal:** 2026-12-01
> **Status:** Disetujui (pendekatan A dipilih pengguna)

## Intent

Beranda dan halaman detail produk masih punya area kosong yang besar di desktop:
kategori hanya berupa pill teks, bagian cerita dan CTA hanya judul + satu
paragraf, dan detail produk berhenti setelah tombol tambah keranjang. Tujuan
perubahan ini adalah mengisi ruang itu dengan konten yang bermakna, bukan
sekadar menambah dekorasi.

## Goals

- Beranda terasa lebih lengkap dan hangat tanpa menjadi berantakan.
- Kategori lebih mudah dipindai dan tetap mengarah ke filter URL yang ada.
- Detail produk memberi jalan lanjut ke produk lain dalam kategori sama.

## Non-goals

- Menambah dependency baru (lucide-react sudah terpasang).
- Mengubah warna/font/token dari design system yang sudah disetujui.
- Mengubah perilaku keranjang, filter, atau WhatsApp.
- Membuat halaman About/Kontak — itu pendekatan C yang tidak dipilih.

## Approaches

| Pendekatan | Tradeoff | Keputusan |
| --- | --- | --- |
| **A. Perkaya Home + related products** | Halaman lebih panjang, tapi ada kandungan nyata di area kosong | **Dipilih** |
| B. Rapikan whitespace saja | Cepat, tapi tidak menambah daya tarik visual | Ditolak |
| C. Fokus ke halaman sekunder | Tidak menyentuh beranda yang pertama dilihat pengunjung | Ditolak |

## Keputusan implementasi

- Kartu kategori memakai gambar produk yang sudah ada: roti, croissant,
  brownies, es kopi. Menampilkan jumlah produk per kategori.
- Strip "Kenapa Ruansa" memakai 3 ikon lucide yang sudah terpasang.
- "Cara pesan" memakai 3 langkah bernomor dengan ikon.
- CTA akhir dibuat panel dua kolom dengan gambar lifestyle yang sudah ada.
- Detail produk menampilkan maksimal 4 produk serupa dari kategori yang sama,
  tidak termasuk produk yang sedang dibuka; memakai `ProductGrid` yang ada.
- Jarak antar-section disesuaikan agar halaman tidak terlalu panjang.

## Yang tersisa untuk builder

Mengubah `src/pages/HomePage.tsx` dan `src/pages/ProductPage.tsx`, lalu
memverifikasi dengan `npm run build` dan `npm run lint`.
