import { usePageMeta } from '../lib/pageMeta'

function ContactPage() {
  usePageMeta('Kontak — Ruansa', 'Hubungi Ruansa untuk informasi dan pesanan.')

  return (
    <section>
      <h1 className="font-display text-3xl text-dark md:text-4xl">Kontak</h1>
      <p className="mt-2 text-muted">Informasi kontak demo akan ditampilkan di sini.</p>
    </section>
  )
}

export default ContactPage
