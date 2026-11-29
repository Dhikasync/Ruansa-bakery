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
    <section>
      <h1 className="font-display text-3xl text-dark md:text-4xl">Menu</h1>
      <p className="mt-2 mb-6 text-muted">Semua sajian segar kami, siap untuk kamu pilih.</p>

      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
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
    </section>
  )
}

export default MenuPage
