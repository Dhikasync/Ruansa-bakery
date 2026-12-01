import { Info, Search } from 'lucide-react'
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
  const query = searchParams.get('cari') ?? ''
  const normalizedQuery = query.trim().toLocaleLowerCase('id-ID')

  const visibleProducts = products.filter((product) => {
    const matchesCategory = activeCategory === null || product.category === activeCategory
    const haystack = [product.name, product.description, CATEGORY_LABELS[product.category]]
      .join(' ')
      .toLocaleLowerCase('id-ID')
    const matchesQuery = normalizedQuery === '' || haystack.includes(normalizedQuery)
    return matchesCategory && matchesQuery
  })

  const selectCategory = (category: Category | null) => {
    const next = new URLSearchParams(searchParams)
    if (category) next.set('kategori', category)
    else next.delete('kategori')
    setSearchParams(next)
  }

  const updateQuery = (value: string) => {
    const next = new URLSearchParams(searchParams)
    if (value) next.set('cari', value)
    else next.delete('cari')
    setSearchParams(next, { replace: true })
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

        <div className="mb-5 max-w-md">
          <label htmlFor="menu-search" className="mb-1 block text-sm font-medium text-dark">
            Cari produk
          </label>
          <div className="relative">
            <Search
              size={18}
              className="absolute top-1/2 left-3 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="menu-search"
              type="search"
              value={query}
              onChange={(event) => updateQuery(event.target.value)}
              placeholder="Cari roti, pastry, atau minuman..."
              className="min-h-11 w-full rounded-lg border border-border-strong bg-white py-2 pr-3 pl-10 text-base"
            />
          </div>
          {query && (
            <Button variant="text" onClick={() => updateQuery('')} className="mt-1">
              Hapus pencarian
            </Button>
          )}
        </div>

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
          {activeCategory ? ` di kategori ${CATEGORY_LABELS[activeCategory]}` : ''}
          {query ? ` untuk pencarian "${query}"` : ''}.
        </p>

        {visibleProducts.length === 0 ? (
          <div className="flex flex-col items-start gap-4 rounded-2xl bg-white p-6">
            <p className="text-muted">
              {query
                ? `Tidak ada produk yang cocok dengan "${query}".`
                : 'Belum ada produk di kategori ini.'}
            </p>
            <div className="flex flex-wrap gap-2">
              {query && (
                <Button variant="text" onClick={() => updateQuery('')}>
                  Hapus pencarian
                </Button>
              )}
              <Button variant="text" onClick={() => selectCategory(null)}>
                Lihat semua
              </Button>
            </div>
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
