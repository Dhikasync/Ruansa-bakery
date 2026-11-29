import { usePageMeta } from '../lib/pageMeta'
import { WHATSAPP_NUMBER } from '../lib/whatsapp'

const greeting = 'Halo Ruansa, saya ingin bertanya tentang produk.'
const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(greeting)}`

function ContactPage() {
  usePageMeta('Kontak — Ruansa', 'Hubungi Ruansa untuk informasi dan pesanan.')

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-4">
        <h1 className="font-display text-3xl text-dark md:text-4xl">Kontak</h1>
        <p className="max-w-2xl text-base text-muted">
          Punya pertanyaan soal menu atau ingin memesan? Kirim pesan lewat WhatsApp.
          Ini adalah nomor placeholder untuk keperluan demo.
        </p>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 w-fit items-center rounded-xl bg-brown px-5 font-semibold text-white transition-colors duration-150 hover:bg-brown-dark"
        >
          Chat via WhatsApp
        </a>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-6">
          <h2 className="text-lg font-semibold text-dark">Alamat & jam buka</h2>
          <address className="mt-3 not-italic text-sm text-muted">
            Jl. Roti Hangat No. 12, Indonesia
            <br />
            Buka setiap hari, 07.00--20.00
            <br />
            +62 800 0000 0000 (placeholder)
          </address>
        </div>
        <div className="rounded-2xl bg-white p-6">
          <h2 className="text-lg font-semibold text-dark">Media sosial</h2>
          <p className="mt-3 text-sm text-muted">
            Akun media sosial akan ditambahkan ketika detail bisnis resmi tersedia.
          </p>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
