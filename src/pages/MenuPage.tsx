import { usePageMeta } from '../lib/pageMeta'

function MenuPage() {
  usePageMeta('Menu — Ruansa', 'Pilihan roti, pastry, kue, dan minuman di Ruansa.')

  return (
    <section>
      <h1 className="font-display text-3xl text-dark md:text-4xl">Menu</h1>
      <p className="mt-2 text-muted">Daftar produk akan ditampilkan di sini.</p>
    </section>
  )
}

export default MenuPage
