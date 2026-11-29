import { Link } from 'react-router-dom'
import { usePageMeta } from '../lib/pageMeta'

function ProductPage() {
  usePageMeta('Detail Produk — Ruansa', 'Detail produk Ruansa.')

  return (
    <section>
      <h1 className="font-display text-3xl text-dark md:text-4xl">Detail Produk</h1>
      <p className="mt-2 text-muted">Detail produk akan ditampilkan di sini.</p>
      <Link to="/menu" className="mt-4 inline-flex min-h-11 items-center text-brown hover:underline">
        Kembali ke menu
      </Link>
    </section>
  )
}

export default ProductPage
