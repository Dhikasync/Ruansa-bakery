import { Link } from 'react-router-dom'
import ProductGrid from '../components/products/ProductGrid'
import { useCart } from '../context/cartStore'
import { products } from '../data/products'
import { usePageMeta } from '../lib/pageMeta'
import { CATEGORY_LABELS, type Category } from '../types'

const categories = Object.keys(CATEGORY_LABELS) as Category[]

function HomePage() {
  const { addItem } = useCart()
  usePageMeta('Ruansa — Hangatnya Roti, Dekatnya Cerita', 'Roti, pastry, kue, dan minuman hangat untuk setiap hari di Ruansa.')

  const featured = products.filter((product) => product.featured)

  return (
    <div className="flex flex-col gap-16 py-6 md:gap-24">
      <section className="grid items-center gap-8 md:grid-cols-2">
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

      <section aria-labelledby="kategori-heading">
        <h2 id="kategori-heading" className="font-display text-2xl text-dark md:text-3xl">
          Pilih sesuai selera
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {categories.map((category) => (
            <li key={category}>
              <Link
                to={`/menu?kategori=${category}`}
                className="flex min-h-11 items-center justify-center rounded-2xl border border-border-strong bg-white px-4 text-base font-medium text-dark transition-colors duration-150 hover:border-brown hover:text-brown"
              >
                {CATEGORY_LABELS[category]}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="best-seller-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="best-seller-heading" className="font-display text-2xl text-dark md:text-3xl">
            Paling disukai
          </h2>
          <Link to="/menu" className="inline-flex min-h-11 items-center text-sm font-semibold text-brown hover:underline">
            Lihat semua
          </Link>
        </div>
        <div className="mt-6">
          <ProductGrid products={featured} onAdd={(product) => addItem(product.id)} />
        </div>
      </section>

      <section className="rounded-2xl bg-beige p-6 md:p-10" aria-labelledby="cerita-heading">
        <h2 id="cerita-heading" className="font-display text-2xl text-dark md:text-3xl">
          Roti yang dibuat untuk setiap hari
        </h2>
        <p className="mt-3 max-w-2xl text-base text-muted">
          Ruansa adalah toko roti lingkungan yang menghadirkan roti dan pastry segar dengan
          cara yang sederhana dan hangat. Serunya ada di detail kecil: aroma mentega, tekstur
          yang lembut, dan cerita yang dibawa pulang.
        </p>
        <Link to="/about" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-brown hover:underline">
          Kenali Ruansa
        </Link>
      </section>

      <section className="flex flex-col items-start gap-4" aria-labelledby="pesan-heading">
        <h2 id="pesan-heading" className="font-display text-2xl text-dark md:text-3xl">
          Siap pesan?
        </h2>
        <p className="max-w-xl text-base text-muted">
          Pilih produk favoritmu, lalu kirim pesanan lewat WhatsApp.
        </p>
        <Link
          to="/menu"
          className="inline-flex min-h-11 items-center rounded-xl bg-brown px-5 font-semibold text-white transition-colors duration-150 hover:bg-brown-dark"
        >
          Pesan Sekarang
        </Link>
      </section>
    </div>
  )
}

export default HomePage
