# Ruansa Storefront Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Membangun situs toko roti demo "Ruansa" — storefront frontend-only multi-halaman dengan katalog, keranjang tersimpan, dan handoff pesanan via WhatsApp.

**Architecture:** React + Vite + TypeScript dengan Tailwind CSS v4 (`@theme`) untuk seluruh token visual, React Router untuk tujuh rute, dan React Context + `useReducer` untuk keranjang yang dipersistenkan di `localStorage`. Data produk lokal di satu file TypeScript; tidak ada backend.

**Tech Stack:** React 19, Vite 8, TypeScript 7, Tailwind CSS v4 (`@tailwindcss/vite`), React Router, Lucide React, Fontsource (`@fontsource/dm-serif-display`, `@fontsource-variable/plus-jakarta-sans`), Oxlint.

**Spec:**
- `docs/superpowers/specs/2026-11-29-ruansa-storefront-design.md` (keputusan eksekusi)
- `.opencode/skills/ruansa-design-system.md` (spesifikasi lengkap, sumber kebenaran)

## Global Constraints

- Brand di UI: **Ruansa**; folder/package tetap `toko-roti`. UI berbahasa Indonesia, kode/route/token berbahasa Inggris.
- Warna: `--color-cream:#F5F0E7`, `--color-beige:#E5D5C1`, `--color-toast:#B98256` (dekorasi saja), `--color-brown:#79543C`, `--color-brown-dark:#664630`, `--color-dark:#302B27`, `--color-white:#FFFFFF`, `--color-muted:#5F574F`, `--color-border:#E4DBD0`, `--color-border-strong:#8C7F72`.
- Status: `--color-success:#2E6B3E`, `--color-success-bg:#E6F1E8`, `--color-error:#B3261E`, `--color-error-bg:#FBE9E7`, `--color-warning:#8A5A00`, `--color-warning-bg:#FBF0D9`. Status selalu ikon + teks, bukan warna saja.
- Font: `--font-display:"DM Serif Display", Georgia, serif`; `--font-sans:"Plus Jakarta Sans Variable", system-ui, sans-serif`. `DM Serif Display` hanya weight 400 — jangan `font-bold`.
- Focus ring: `2px solid var(--color-dark)`, offset `2px` pada semua elemen interaktif. Transisi 150–200ms pada warna/background saja.
- Target sentuh minimum `44 × 44px`. Mobile-first. Grid produk: 1 kolom `<380px`, 2 kolom `380–767px`, 3 kolom `768–1023px`, 4 kolom `≥1024px`.
- Konten maks `~1200px`; gutter mobile `20–24px`, desktop `32–48px`.
- Keranjang: `localStorage` key `ruansa-cart-v1`, bentuk `{ "version": 1, "items": CartItem[] }`, quantity `1–99`.
- Nomor WhatsApp dan semua detail bisnis adalah placeholder; footer wajib menampilkan label "Demo project". Pesanan tidak pernah diklaim terkonfirmasi sebelum penjual membalas.
- Tanpa dependency baru di luar daftar Tech Stack. Tanpa backend, database, payment, varian produk, atau API pihak ketiga.

## Review Focus

- `localStorage` rusak/versi lama/ID produk hilang → keranjang harus pulih dengan aman, tidak crash, tanpa kehilangan sesi. Diuji di Task 5 lewat kasus JSON invalid, versi beda, ID unknown, quantity `0`/`100`.
- Slug produk tidak valid → halaman detail menampilkan "Produk tidak ditemukan" + tautan kembali ke Menu, bukan halaman kosong/error. Diuji di Task 3.
- Keranjang kosong saat "Pesan via WhatsApp" → harus diblokir dengan pesan, bukan membuka `wa.me` dengan isi kosong. Diuji di Task 6.
- Produk `available: false` → kartu tetap tampil, label "Habis", tombol disabled; tidak bisa masuk keranjang lewat URL/state. Diuji di Task 3 dan Task 5.
- Navigasi mobile dengan keyboard → panel terbuka, fokus masuk, Escape menutup, `aria-current="page"` benar, ikon keranjang tetap terlihat di luar panel. Diuji manual di Task 2.

## File Structure

```text
public/
  _redirects                    # SPA fallback Netlify
  images/                       # WebP + credits di README (Task 7)
src/
  components/
    layout/{Header,Footer,SiteLayout,SkipLink}.tsx
    navigation/MobileMenu.tsx
    products/{ProductCard,ProductGrid}.tsx
    ui/{Button,QuantityControl}.tsx
  context/CartContext.tsx
  data/products.ts
  lib/{format,whatsapp}.ts
  pages/{HomePage,MenuPage,ProductPage,AboutPage,ContactPage,CartPage,NotFoundPage}.tsx
  types/index.ts
  App.tsx
  index.css
  main.tsx
```

---

## Modul 1 — Setup

### Task 1: Fondasi Tailwind, font, token, dan fallback SPA

**Files:**
- Modify: `package.json`, `vite.config.ts`, `index.html`, `src/index.css`, `src/main.tsx`
- Create: `public/_redirects`
- Delete: `src/App.css`, `src/assets/react.svg`, `src/assets/vite.svg`, `src/assets/hero.png`, `public/icons.svg`

**Interfaces:**
- Produces: seluruh CSS custom property dari Global Constraints, tersedia sebagai utility Tailwind (`bg-cream`, `text-brown`, `font-display`, dll.) dan `font-sans` sebagai font body.
- Consumes: tidak ada.

- [ ] **Step 1: Pasang dependency**

```bash
npm install react-router-dom lucide-react @fontsource/dm-serif-display @fontsource-variable/plus-jakarta-sans
npm install -D tailwindcss @tailwindcss/vite
```

Expected: `package.json` memuat dependence/devDependency di atas, tidak ada package lain.

- [ ] **Step 2: Daftarkan plugin Tailwind di `vite.config.ts`**

Tambahkan `import tailwindcss from '@tailwindcss/vite'` ke `plugins` setelah `react()`. Expected: config memuat `plugins: [react(), tailwindcss()]`.

- [ ] **Step 3: Tulis `src/index.css`**

Ganti seluruh isi template dengan:
- `@import "tailwindcss";`
- `@import` Fontsource untuk DM Serif Display (400) dan Plus Jakarta Sans variable, keduanya dengan `font-display: swap` (default Fontsource sudah swap).
- Blok `@theme` berisi **semua** token warna, status, dan font dari Global Constraints, verbatim.
- `@layer base` mengatur `body { background-color: var(--color-cream); color: var(--color-dark); font-family: var(--font-sans); }` dan `:focus-visible { outline: 2px solid var(--color-dark); outline-offset: 2px; }`.
- `@media (prefers-reduced-motion: reduce)` menonaktifkan transition non-esensial.

Expected: tidak ada sisa `:root` template, `--accent`, atau CSS ungu.

- [ ] **Step 4: Perbarui `index.html`**

Set `lang="id"`, `<title>Ruansa — Hangatnya Roti, Dekatnya Cerita</title>`, dan meta description singkat berbahasa Indonesia. Expected: tidak ada `lang="en"` atau judul `toko-roti`.

- [ ] **Step 5: Buat `public/_redirects`**

Isi persis: `/*    /index.html   200`. Expected: file ada dan berisi satu baris itu.

- [ ] **Step 6: Buang aset template yang tidak dipakai**

Hapus file pada daftar Files di atas. `src/main.tsx` tetap mem-import `./index.css` dan `App` — jangan mengubah logika render.

- [ ] **Step 7: Verifikasi fondasi**

Run: `npm run build` then `npm run lint`
Expected: build sukses tanpa error TypeScript; lint sukses tanpa error. Cek `dist/assets/*.css` mengandung `--color-cream:#F5F0E7` (atau ekuivalen ter-minify).

- [ ] **Step 8: Commit**

```bash
git add -A && git commit -m "chore: set up tailwind tokens, fonts, and SPA fallback"
```

> Catatan: workspace saat ini bukan git repo. Commit hanya dijalankan bila repo telah diinisialisasi; jika tidak, langkah ini dilewati dan dicatat.

---

## Modul 2 — Halaman

### Task 2: Tipe, router, layout bersama, dan tujuh halaman placeholder

**Files:**
- Create: `src/types/index.ts`, `src/components/layout/{Header,Footer,SiteLayout,SkipLink}.tsx`, `src/components/navigation/MobileMenu.tsx`, `src/pages/*.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: token CSS dari Task 1.
- Produces: `Category`, `Product`, `CartItem`, `OrderDetails` (persis seperti di spesifikasi); komponen `SiteLayout` yang membungkus tiap halaman; rute `/`, `/menu`, `/menu/:slug`, `/about`, `/contact`, `/cart`, `*`.

- [ ] **Step 1: Tulis `src/types/index.ts`**

Definisikan `Category = "bread" | "pastry" | "cake" | "drink"`, `CATEGORY_LABELS`, dan tipe `Product`, `CartItem`, `OrderDetails` persis seperti bagian 8 spesifikasi. Expected: tidak ada field tambahan.

- [ ] **Step 2: Bangun `Header` + `MobileMenu`**

Header: wordmark "Ruansa", link `Beranda /`, `Menu /menu`, `Tentang /about`, `Kontak /contact`, ikon keranjang ke `/cart` dengan badge angka `0` placeholder. Desktop: nav horizontal. Mobile (<768px): tombol menu berlabel jelas yang membuka panel full-width; ikon keranjang tetap di luar panel; fokus masuk saat dibuka; Escape menutup; `aria-current="page"` pada link aktif. Semua target ≥44px.

- [ ] **Step 3: Bangun `SkipLink`, `Footer`, `SiteLayout`**

SkipLink: "Lewati ke konten utama", tersembunyi sampai fokus, menuju `#main-content`. Footer: kontak demo, tautan sosial, dan label "Demo project" yang terlihat. `SiteLayout`: `<Header/><SkipLink/><main id="main-content">{children}</main><Footer/>` dalam container max `~1200px`.

- [ ] **Step 4: Pasang router di `src/App.tsx`**

`BrowserRouter` + `Routes` dengan tujuh rute di atas. Tiap halaman placeholder merender `<h1>` nama halaman di dalam `SiteLayout`, serta `<title>` dan meta description via `useEffect` (helper kecil di `src/lib/pageMeta.ts` boleh dibuat jika menghemat duplikasi). Expected: semua link di Header mengarah ke halaman yang merender tanpa error.

- [ ] **Step 5: Verifikasi manual + build**

Run: `npm run build && npm run lint`
Expected: sukses. Di browser: klik tiap link nav, refresh di `/menu/croissant-butter` tidak 404 pada dev server, Escape menutup menu mobile, fokus terlihat.

- [ ] **Step 6: Commit** — `feat: add routing and shared layout`

---

## Modul 3 — Katalog

### Task 3: Data produk, card, grid, dan formatter

**Files:**
- Create: `src/data/products.ts`, `src/components/products/{ProductCard,ProductGrid}.tsx`, `src/lib/format.ts`
- Modify: `src/pages/HomePage.tsx`, `src/pages/MenuPage.tsx`, `src/pages/ProductPage.tsx`

**Interfaces:**
- Consumes: `Product`, `Category` dari Task 2.
- Produces: `products: Product[]` (15 item sesuai tabel spesifikasi), `formatRupiah(value: number): string`, `ProductCard({product, variant?})`, `ProductGrid({products})`.

- [ ] **Step 1: Tulis `src/lib/format.ts`**

`formatRupiah` memakai `Intl.NumberFormat("id-ID", { style:"currency", currency:"IDR", maximumFractionDigits:0 })`. Expected: `formatRupiah(18000)` → `"Rp 18.000"` sesuai locale.

- [ ] **Step 2: Tulis `src/data/products.ts`**

15 produk dari tabel bagian 8 dengan nama, kategori, harga, `slug` unik, `image`, `imageAlt` bermakna, `description`, dan `details` opsional. Tandai 4–6 item `featured` dan tepat satu item `available: false`. Expected: semua slug unik; satu item "Habis".

- [ ] **Step 3: Bangun `ProductCard` dua varian**

`variant: "standard" | "compact"` (default `standard`). Standard: gambar aspect-ratio tetap, nama, satu baris deskripsi, harga, tombol "Tambah ke keranjang". Compact (grid 2 kolom): gambar, nama maks 2 baris, harga, tombol ikon 44px. Produk tidak tersedia: kartu tetap tampil, label teks "Habis", tombol disabled + `aria-disabled`. Expected: tidak ada perubahan layout saat gambar load (aspect-ratio reserved).

- [ ] **Step 4: Bangun `ProductGrid`**

Grid mengikuti breakpoint Global Constraints (`grid-cols-1` di `<380px`, `2` di `≥380px`, `3` di `md`, `4` di `lg`). Render `<ul>` semantic dengan `<li>` per kartu. Expected: tidak ada card overflow di 320px.

- [ ] **Step 5: Isi sebagian halaman**

Home: hero lifestyle dengan CTA "Lihat Menu", kategori, best sellers (`featured`), cerita singkat, CTA pesan. Menu: grid + filter (dikerjakan Task 4). ProductPage: cari produk by slug; jika tidak ada, tampilkan "Produk tidak ditemukan" + tautan ke Menu.

- [ ] **Step 6: Verifikasi build + kasus Review Focus**

Run: `npm run build && npm run lint`
Expected: sukses. Buka `/menu/slug-tidak-ada` → pesan not-found. Buka produk "Habis" → tombol disabled.

- [ ] **Step 7: Commit** — `feat: add product catalogue and cards`

---

## Modul 4 — Filter

### Task 4: Filter kategori berbasis URL

**Files:**
- Modify: `src/pages/MenuPage.tsx`

**Interfaces:**
- Consumes: `products`, `CATEGORY_LABELS`, `ProductGrid` dari Task 3; `useSearchParams` dari React Router.
- Produces: URL `/menu?kategori=pastry` yang mencerminkan filter aktif.

- [ ] **Step 1: Implementasi filter**

Chip: `Semua`, `Roti`, `Pastry`, `Kue`, `Minuman` dengan nilai slug kategori. Gunakan `useSearchParams`; klik chip menulis `?kategori=<slug>` (`Semua` menghapus param). Chip aktif: background `brown`, teks white, `aria-pressed=true`; sisanya plain. Expected: refresh pada `/menu?kategori=pastry` tetap terfilter; URL bisa dibagikan.

- [ ] **Step 2: Empty state**

Jika hasil filter kosong, tampilkan pesan singkat + tombol "Lihat semua". Expected: tidak ada grid kosong tanpa penjelasan.

- [ ] **Step 3: Verifikasi**

Run: `npm run build && npm run lint`; cek manual 5 chip, refresh, dan empty state. Expected: sukses.

- [ ] **Step 4: Commit** — `feat: add URL-based category filter`

---

## Modul 5 — Keranjang

### Task 5: Cart context, penyimpanan defensif, dan halaman keranjang

**Files:**
- Create: `src/context/CartContext.tsx`
- Modify: `src/pages/CartPage.tsx`, `src/components/products/ProductCard.tsx`, `src/pages/ProductPage.tsx`, `src/components/layout/Header.tsx`

**Interfaces:**
- Consumes: `products`, `CartItem`, `formatRupiah`, `ProductCard` dari Task 2–3.
- Produces: `CartProvider`, `useCart()` dengan `{items, addItem, removeItem, setQuantity, clearCart, count, subtotal}`.

- [ ] **Step 1: Tulis `CartContext.tsx`**

`useReducer` + `CartProvider`. Inisialisasi dari `localStorage` `ruansa-cart-v1` dengan `try/catch`: parse JSON, tolak bila `version !== 1`, buang item dengan ID tidak dikenal atau `available === false`, clamp quantity ke `1–99`. Simpan `{version:1, items}` setiap perubahan. Jika storage tidak tersedia, tetap pakai state memory tanpa error. `addItem` menambah quantity bila sudah ada; `setQuantity(0)` meminta konfirmasi hapus (bukan hapus diam-diam). Expected: semua kasus Review Focus terkait storage lolos.

- [ ] **Step 2: Hubungkan UI**

Badge Header memakai `count` (menggantikan placeholder `0`). Tombol ProductCard/ProductPage memanggil `addItem` dan memicu inline confirmation `aria-live="polite"` (tanpa modal). ProductPage: quantity selector 1–99. Expected: penambahan langsung terlihat di badge.

- [ ] **Step 3: Bangun `CartPage`**

Daftar item + quantity control + hapus; subtotal dari `formatRupiah`; catatan "Belum termasuk ongkir. Total akhir dikonfirmasi lewat WhatsApp."; field opsional nama & catatan; dua aksi terpisah: "Pesan via WhatsApp" (Task 6) dan "Kosongkan keranjang" (text action + konfirmasi). Empty state + tautan ke Menu. Expected: refresh mempertahankan isi keranjang.

- [ ] **Step 4: Verifikasi**

Run: `npm run build && npm run lint`; uji manual: tambah/hapus/ubah quantity, refresh, corrupt localStorage, private mode, produk "Habis". Expected: sukses, tidak ada error konsol.

- [ ] **Step 5: Commit** — `feat: add persistent cart`

---

## Modul 6 — WhatsApp

### Task 6: Generator pesan dan handoff

**Files:**
- Create: `src/lib/whatsapp.ts`
- Modify: `src/pages/CartPage.tsx`, `README.md`

**Interfaces:**
- Consumes: `CartItem`, `OrderDetails`, `products`, `formatRupiah`, `useCart` dari Task 3–5.
- Produces: `buildWhatsAppUrl(items: CartItem[], details?: OrderDetails): string`.

- [ ] **Step 1: Tulis `src/lib/whatsapp.ts`**

Satu konstanta nomor `62...` (tanpa `+`/leading zero) dengan komentar placeholder. Format pesan persis seperti bagian 5 spesifikasi: daftar bernomor `N. Nama xQty - Rp X`, blank line, `Subtotal: Rp X (belum termasuk ongkir)`, `Nama: ...`, `Catatan: ...`, dan baris "Pesan ini dibuat dari website demo Ruansa." Gunakan `encodeURIComponent` untuk seluruh pesan pada `https://wa.me/<number>?text=<encoded>`. Expected: ekonomi pesan identik dengan angka di keranjang (satu formatter).

- [ ] **Step 2: Pasang di `CartPage`**

Validasi keranjang tidak kosong sebelum membuka link. Buka di tab baru dengan `rel="noopener noreferrer"`. Setelah dibuka, tampilkan teks "Pesan siap dikirim. Periksa dan kirim lewat WhatsApp. Pesanan dikonfirmasi setelah penjual membalas." Keranjang **tidak** dikosongkan otomatis. Expected: tombol disabled saat kosong; tidak ada klaim "pesanan terkonfirmasi".

- [ ] **Step 3: Dokumentasi placeholder**

README: nomor WhatsApp dan seluruh detail bisnis ditandai placeholder; daftar kredit gambar (diisi Task 7). Expected: jelas bagi pembaca bahwa ini demo.

- [ ] **Step 4: Verifikasi**

Run: `npm run build && npm run lint`; cek manual isi pesan di `console`/URL decode. Expected: sukses, pesan terbaca rapi.

- [ ] **Step 5: Commit** — `feat: add WhatsApp order handoff`

---

## Modul 7 — Polishing / Responsive

### Task 7: Konten akhir, aset, aksesibilitas, dan verifikasi akhir

**Files:**
- Modify: `src/pages/{HomePage,AboutPage,ContactPage,ProductPage,NotFoundPage}.tsx`, `src/index.css`, `README.md`
- Create: `public/images/*.webp`

**Interfaces:**
- Consumes: semua task sebelumnya.

- [ ] **Step 1: Lengkapi konten halaman**

About (cerita + nilai + gambar lifestyle), Contact (CTA WhatsApp, alamat/jam fiktif jelas, sosial), NotFound (pesan ramah + tautan Beranda/Menu), ProductPage (`details`, related products opsional). Expected: tidak ada placeholder teks tersisa.

- [ ] **Step 2: Aset gambar**

Cari free-license stock (Unsplash/Pexels), ekspor WebP, crop 4:5/1:1 produk dan 16:9/3:2 lifestyle, set `width`/`height` atau `aspect-ratio`, hero `eager`, sisanya `loading="lazy"`, `alt` dari `imageAlt`. Daftarkan kredit di README. Expected: tidak ada layout shift.

- [ ] **Step 3: Audit aksesibilitas & responsif**

Cek 320px, tablet, desktop: target 44px, skip link, urutan tab, Escape menu, `aria-current`, `aria-live`, kontras (4.5:1 teks, 3:1 UI), `color-toast` tidak untuk teks kecil, `prefers-reduced-motion`. Expected: tidak ada pelanggaran yang terlihat.

- [ ] **Step 4: Verifikasi Definition of Done**

Run: `npm run build && npm run lint`; jalankan Lighthouse bila tersedia. Expected: Accessibility/Best Practices/SEO ≥90, Performance ≥90 desktop & ≥80 mobile; tidak ada console error; footer "Demo project"; refresh `/menu/:slug` works with `_redirects`.

- [ ] **Step 5: Commit** — `feat: polish content, images, and accessibility`

---

## Urutan Eksekusi

Kerjakan Task 1 → 7 berurutan. Setiap task diverifikasi sebelum task berikutnya dimulai. Setelah Task 7, lakukan review akhir seluruh branch.
