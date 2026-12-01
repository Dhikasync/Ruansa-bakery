import { Info } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import ProductGrid from '../components/products/ProductGrid'
import Button from '../components/ui/Button'
import { useCart } from '../context/cartStore'
import { products } from '../data/products'
import { usePageMeta } from '../lib/pageMeta'
import { CATEGORY_LABELS, type Category } from '../types'

const categories = Object.keys(CATEGORY_LABELS) as Category[]

function MenuPage() {
  const { addItem } = useCart()
  usePageMeta('Menu — Ruansa', 'Pilihan roti, pastry, kue, dan minuman di Ruansa.')

  const [searchParams, setSearchParams] = useSearchParams()
  const requested = searchParams.get('kategori')
  const activeCategory = categories.find((category) => category === requested) ?? null
  const visibleProducts = activeCategory
    ? products.filter((product) => product.category === activeCategory)
    : products

  const selectCategory = (category: Category | null) => {
    const next = new URLSearchParams(searchParams)
    if (category) next.set('kategori', category)
    else next.delete('kategori')
    setSearchParams(next)
  }

  return (
    <div className="flex flex-col gap-10">
      <section data-reveal className="grid items-center gap-6 overflow-hidden rounded-3xl bg-beige md:grid-cols-2">
        <div className="flex flex-col gap-3 p-6 md:p-10">
          <p className="text-sm font-semibold text-brown">Menu Ruansa</p>
          <h1 className="font-display text-3xl leading-tight text-dark md:text-4xl">
            Sesuai selera, setiap hari.
          </h1>
          <p className="max-w-lg text-base text-muted">
            Empat kategori sajian segar: roti, pastry, kue, dan minuman. Pilih yang kamu suka,
            lalu kirim pesannya lewat WhatsApp.
          </p>
          <p className="text-sm font-medium text-brown">
            {products.length} produk tersedia di menu demo
          </p>
        </div>
        <img
          src="/images/pain-au-chocolat.webp"
          alt="Pastry dan roti yang dipajang di etalase toko roti"
          width={800}
          height={1000}
          loading="eager"
          className="aspect-[4/3] h-full w-full object-cover md:aspect-auto"
        />
      </section>

      <section data-reveal aria-labelledby="daftar-menu-heading">
        <h2 id="daftar-menu-heading" className="sr-only">
          Daftar menu
        </h2>
        <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
          <Button
            variant={activeCategory === null ? 'primary' : 'secondary'}
            aria-pressed={activeCategory === null}
            onClick={() => selectCategory(null)}
          >
            Semua
          </Button>
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? 'primary' : 'secondary'}
              aria-pressed={activeCategory === category}
              onClick={() => selectCategory(category)}
            >
              {CATEGORY_LABELS[category]}
            </Button>
          ))}
        </div>

        <p className="mb-5 text-sm text-muted" aria-live="polite">
          Menampilkan {visibleProducts.length} dari {products.length} produk
          {activeCategory ? ` di kategori ${CATEGORY_LABELS[activeCategory]}` : ''}.
        </p>

        {visibleProducts.length === 0 ? (
          <div className="flex flex-col items-start gap-4 rounded-2xl bg-white p-6">
            <p className="text-muted">Belum ada produk di kategori ini.</p>
            <Button variant="text" onClick={() => selectCategory(null)}>
              Lihat semua
            </Button>
          </div>
        ) : (
          <ProductGrid products={visibleProducts} onAdd={(product) => addItem(product.id)} />
        )}

        <p className="mt-8 flex items-start gap-2 rounded-xl bg-beige px-4 py-3 text-sm text-muted">
          <Info size={18} className="mt-0.5 shrink-0 text-brown" aria-hidden="true" />
          Harga dalam rupiah belum termasuk ongkir. Total akhir dikonfirmasi lewat WhatsApp.
        </p>
      </section>
    </div>
  )
}

export default MenuPage
