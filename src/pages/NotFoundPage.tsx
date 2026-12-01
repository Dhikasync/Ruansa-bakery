import { Link } from 'react-router-dom'
import { usePageMeta } from '../lib/pageMeta'

function NotFoundPage() {
  usePageMeta('Halaman tidak ditemukan — Ruansa', 'Halaman yang kamu cari tidak tersedia.')

  return (
    <section data-reveal className="flex min-h-[50vh] flex-col justify-center gap-4">
      <h1 className="font-display text-3xl text-dark md:text-4xl">Halaman tidak ditemukan</h1>
      <p className="text-muted">Yah, halaman ini tidak ada. Mau kembali ke mana?</p>
      <div className="flex flex-wrap gap-4">
        <Link to="/" className="inline-flex min-h-11 items-center text-brown hover:underline">
          Beranda
        </Link>
        <Link to="/menu" className="inline-flex min-h-11 items-center text-brown hover:underline">
          Menu
        </Link>
      </div>
    </section>
  )
}

export default NotFoundPage
