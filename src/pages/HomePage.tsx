import {
  ArrowUpRight,
  Clock3,
  HeartHandshake,
  Leaf,
  MessageCircle,
  ShoppingBasket,
  ShoppingCart,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductGrid from '../components/products/ProductGrid'
import { useCart } from '../context/cartStore'
import { products } from '../data/products'
import { usePageMeta } from '../lib/pageMeta'
import { CATEGORY_LABELS, type Category } from '../types'

const categories = Object.keys(CATEGORY_LABELS) as Category[]

const categoryImages: Record<Category, string> = {
  bread: '/images/roti-tawar-susu.webp',
  pastry: '/images/croissant-butter.webp',
  cake: '/images/brownies-panggang.webp',
  drink: '/images/es-kopi-susu-gula-aren.webp',
}

const reasons = [
  {
    icon: Clock3,
    title: 'Dibuat segar',
    text: 'Roti dan pastry dipanggang setiap hari, bukan stok yang diam terlalu lama.',
  },
  {
    icon: HeartHandshake,
    title: 'Ramah semua selera',
    text: 'Pilihan sederhana yang enak untuk sarapan, camilan, atau berbagi.',
  },
  {
    icon: Leaf,
    title: 'Informasi jujur',
    text: 'Bahan, ukuran, dan catatan alergen ditampilkan apa adanya di tiap produk.',
  },
]

const steps = [
  {
    icon: ShoppingBasket,
    title: 'Pilih produk',
    text: 'Jelajahi menu dan filter sesuai kategori favoritmu.',
  },
  {
    icon: ShoppingCart,
    title: 'Isi keranjang',
    text: 'Atur jumlahnya, lalu tambahkan catatan jika perlu.',
  },
  {
    icon: MessageCircle,
    title: 'Kirim via WhatsApp',
    text: 'Pesan siap dikirim. Pesanan dikonfirmasi setelah penjual membalas.',
  },
]

function HomePage() {
  const { addItem } = useCart()
  usePageMeta(
    'Ruansa — Hangatnya Roti, Dekatnya Cerita',
    'Roti, pastry, kue, dan minuman hangat untuk setiap hari di Ruansa.',
  )

  const featured = products.filter((product) => product.featured)

  return (
    <div className="flex flex-col gap-14 py-6 md:gap-20">
      <section data-reveal className="grid items-center gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <p className="text-sm font-semibold text-brown">Toko roti demo</p>
          <h1 className="font-display text-4xl leading-tight text-dark md:text-5xl">
            Hangatnya Roti, Dekatnya Cerita.
          </h1>
          <p className="max-w-xl text-base text-muted">
            Sajian segar untuk sarapan, camilan, dan momen berbagi.
          </p>
          <Link
            to="/menu"
            className="inline-flex min-h-11 w-fit items-center rounded-xl bg-brown px-5 text-base font-semibold text-white transition-colors duration-150 hover:bg-brown-dark"
          >
            Lihat Menu
          </Link>
        </div>
        <img
          src="/images/hero-bakery.webp"
          alt="Ragam roti dan pastry yang ditata di etalase toko roti"
          width={800}
          height={1000}
          loading="eager"
          className="aspect-[4/5] w-full rounded-2xl object-cover md:aspect-[3/2]"
        />
      </section>

      <section data-reveal aria-labelledby="kategori-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h2 id="kategori-heading" className="font-display text-2xl text-dark md:text-3xl">
            Pilih sesuai selera
          </h2>
          <Link
            to="/menu"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-brown hover:underline"
          >
            Semua menu
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {categories.map((category) => {
            const count = products.filter((product) => product.category === category).length
            return (
              <li data-reveal key={category}>
                <Link
                  to={`/menu?kategori=${category}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow duration-150 hover:shadow-md"
                >
                  <img
                    src={categoryImages[category]}
                    alt=""
                    width={400}
                    height={300}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <div className="flex min-h-11 flex-1 items-center justify-between gap-2 p-3">
                    <span className="font-medium text-dark group-hover:text-brown">
                      {CATEGORY_LABELS[category]}
                    </span>
                    <span className="flex items-center gap-1 text-sm text-muted">
                      {count} produk
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <section data-reveal aria-labelledby="alasan-heading">
        <h2 id="alasan-heading" className="font-display text-2xl text-dark md:text-3xl">
          Kenapa memilih Ruansa
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }) => (
            <li data-reveal key={title} className="rounded-2xl bg-white p-6 shadow-sm">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-beige text-brown">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-semibold text-dark">{title}</h3>
              <p className="mt-2 text-sm text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section data-reveal aria-labelledby="best-seller-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="best-seller-heading" className="font-display text-2xl text-dark md:text-3xl">
            Paling disukai
          </h2>
          <Link
            to="/menu"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-brown hover:underline"
          >
            Lihat semua
          </Link>
        </div>
        <div className="mt-6">
          <ProductGrid products={featured} onAdd={(product) => addItem(product.id)} />
        </div>
      </section>

      <section data-reveal
        className="grid items-center gap-8 rounded-2xl bg-beige p-6 md:grid-cols-2 md:p-10"
        aria-labelledby="cerita-heading"
      >
        <img
          src="/images/danish-apel-kayu-manis.webp"
          alt="Ragam roti yang dipajang di etalase toko roti"
          width={800}
          height={1000}
          loading="lazy"
          className="aspect-[4/3] w-full rounded-2xl object-cover"
        />
        <div>
          <h2 id="cerita-heading" className="font-display text-2xl text-dark md:text-3xl">
            Roti yang dibuat untuk setiap hari
          </h2>
          <p className="mt-3 text-base text-muted">
            Ruansa adalah toko roti lingkungan yang menghadirkan roti dan pastry segar dengan
            cara yang sederhana dan hangat. Serunya ada di detail kecil: aroma mentega, tekstur
            yang lembut, dan cerita yang dibawa pulang.
          </p>
          <Link
            to="/about"
            className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-brown hover:underline"
          >
            Kenali Ruansa
          </Link>
        </div>
      </section>

      <section data-reveal aria-labelledby="langkah-heading">
        <h2 id="langkah-heading" className="font-display text-2xl text-dark md:text-3xl">
          Cara pesan di Ruansa
        </h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <li data-reveal key={title} className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl text-brown">0{index + 1}</span>
                <Icon size={22} className="text-brown" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-semibold text-dark">{title}</h3>
              <p className="mt-2 text-sm text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section data-reveal
        className="grid overflow-hidden rounded-3xl bg-brown md:grid-cols-2"
        aria-labelledby="pesan-heading"
      >
        <img
          src="/images/croissant-butter.webp"
          alt="Croissant berlapis yang baru dipanggang"
          width={800}
          height={1000}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover md:h-full md:aspect-auto"
        />
        <div className="flex flex-col items-start justify-center gap-4 p-8 md:p-12">
          <h2 id="pesan-heading" className="font-display text-3xl leading-tight text-white">
            Siap pesan?
          </h2>
          <p className="max-w-md text-base text-cream">
            Pilih produk favoritmu, lalu kirim pesanan lewat WhatsApp. Kami balas pesananmu
            untuk mengonfirmasi.
          </p>
          <Link
            to="/menu"
            className="inline-flex min-h-11 items-center rounded-xl bg-white px-5 font-semibold text-brown transition-colors duration-150 hover:bg-cream"
          >
            Pesan Sekarang
          </Link>
        </div>
      </section>
    </div>
  )
}

export default HomePage
