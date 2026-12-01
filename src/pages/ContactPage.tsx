import { ChevronDown, Clock3, Info, MapPin, MessageCircle } from 'lucide-react'
import { usePageMeta } from '../lib/pageMeta'
import { WHATSAPP_NUMBER } from '../lib/whatsapp'

const greeting = 'Halo Ruansa, saya ingin bertanya tentang produk.'
const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(greeting)}`

const faqs = [
  {
    question: 'Bagaimana cara memesan?',
    answer:
      'Pilih produk di Menu, tambahkan ke keranjang, lalu tekan "Pesan via WhatsApp". Periksa pesan yang terbuka, lalu kirim sendiri lewat WhatsApp.',
  },
  {
    question: 'Apakah harga sudah termasuk ongkir?',
    answer:
      'Belum. Total akhir termasuk ongkir dikonfirmasi lewat WhatsApp setelah penjual membalas pesan kamu.',
  },
  {
    question: 'Apakah pesanan langsung terkonfirmasi?',
    answer:
      'Belum. Membuka WhatsApp hanya menyiapkan pesan. Pesanan dikonfirmasi setelah penjual membalas.',
  },
  {
    question: 'Bagaimana kalau produk sedang habis?',
    answer:
      'Kartu produk tetap tampil dengan label "Habis" dan tombolnya dinonaktifkan. Silakan pilih produk lain yang masih tersedia.',
  },
]

function ContactPage() {
  usePageMeta('Kontak — Ruansa', 'Hubungi Ruansa untuk informasi dan pesanan.')

  return (
    <div className="flex flex-col gap-12">
      <section data-reveal className="grid items-center gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <p className="text-sm font-semibold text-brown">Hubungi kami</p>
          <h1 className="font-display text-3xl leading-tight text-dark md:text-4xl">
            Ada yang ingin ditanyakan?
          </h1>
          <p className="max-w-xl text-base text-muted">
            Punya pertanyaan soal menu atau ingin memesan? Kirim pesan lewat WhatsApp.
            Nomor di bawah ini adalah placeholder untuk keperluan demo.
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-fit items-center gap-2 rounded-xl bg-brown px-5 font-semibold text-white transition-colors duration-150 hover:bg-brown-dark"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Chat via WhatsApp
          </a>
          <p className="flex items-start gap-2 text-sm text-muted">
            <Info size={18} className="mt-0.5 shrink-0 text-brown" aria-hidden="true" />
            Pesanan dikonfirmasi setelah penjual membalas pesan kamu.
          </p>
        </div>
        <img
          src="/images/teh-melati-dingin.webp"
          alt="Gelas teh melati dingin dengan es batu di atas meja"
          width={800}
          height={1000}
          loading="lazy"
          className="aspect-[4/3] w-full rounded-2xl object-cover md:aspect-square"
        />
      </section>

      <section data-reveal aria-labelledby="informasi-heading">
        <h2 id="informasi-heading" className="font-display text-2xl text-dark md:text-3xl">
          Informasi demo
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-beige text-brown">
              <MessageCircle size={22} aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-semibold text-dark">WhatsApp</h3>
            <p className="mt-2 text-sm text-muted">+62 800 0000 0000 (placeholder)</p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-beige text-brown">
              <MapPin size={22} aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-semibold text-dark">Alamat</h3>
            <p className="mt-2 text-sm text-muted">Jl. Roti Hangat No. 12, Indonesia</p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-beige text-brown">
              <Clock3 size={22} aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-semibold text-dark">Jam buka</h3>
            <p className="mt-2 text-sm text-muted">Setiap hari, 07.00--20.00</p>
          </div>
        </div>
      </section>

      <section data-reveal aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="font-display text-2xl text-dark md:text-3xl">
          Pertanyaan yang sering muncul
        </h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {faqs.map(({ question, answer }) => (
            <details data-reveal key={question} className="group rounded-2xl bg-white p-5 shadow-sm">
              <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-3 font-medium text-dark">
                {question}
                <ChevronDown
                  size={18}
                  className="shrink-0 text-brown transition-transform duration-150 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 text-sm text-muted group-open:animate-slide-down">{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  )
}

export default ContactPage
