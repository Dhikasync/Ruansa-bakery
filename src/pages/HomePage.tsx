import { Link } from 'react-router-dom'
import { usePageMeta } from '../lib/pageMeta'

function HomePage() {
  usePageMeta('Ruansa — Hangatnya Roti, Dekatnya Cerita', 'Roti, pastry, kue, dan minuman hangat untuk setiap hari di Ruansa.')

  return (
    <section className="flex min-h-[60vh] flex-col justify-center gap-4">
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
    </section>
  )
}

export default HomePage
