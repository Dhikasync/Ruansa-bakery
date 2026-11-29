import { usePageMeta } from '../lib/pageMeta'

function AboutPage() {
  usePageMeta('Tentang — Ruansa', 'Cerita singkat di balik Ruansa.')

  return (
    <section>
      <h1 className="font-display text-3xl text-dark md:text-4xl">Tentang Ruansa</h1>
      <p className="mt-2 text-muted">Cerita merek akan ditampilkan di sini.</p>
    </section>
  )
}

export default AboutPage
