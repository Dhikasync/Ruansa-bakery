import ProductGrid from '../components/products/ProductGrid'
import { products } from '../data/products'
import { usePageMeta } from '../lib/pageMeta'

function MenuPage() {
  usePageMeta('Menu — Ruansa', 'Pilihan roti, pastry, kue, dan minuman di Ruansa.')

  return (
    <section>
      <h1 className="font-display text-3xl text-dark md:text-4xl">Menu</h1>
      <p className="mt-2 mb-6 text-muted">Semua sajian segar kami, siap untuk kamu pilih.</p>
      <ProductGrid products={products} />
    </section>
  )
}

export default MenuPage
