import { Coffee, Flame, HeartHandshake } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { usePageMeta } from '../lib/pageMeta'
import { CATEGORY_LABELS } from '../types'

const process = [
  {
    icon: Flame,
    title: 'Dipanggang segar',
    text: 'Roti dan pastry dibuat hari ini supaya aromanya masih terasa saat kamu terima.',
  },
  {
    icon: HeartHandshake,
    title: 'Dipilih dengan sederhana',
    text: 'Kami menjaga pilihan tetap mudah dipahami, tanpa jargon yang membingungkan.',
  },
  {
    icon: Coffee,
    title: 'Dinikmati pelan-pelan',
    text: 'Satu gelas kopi atau potongan kue sudah cukup untuk membuat hari lebih hangat.',
  },
]

function AboutPage() {
  usePageMeta('Tentang — Ruansa', 'Cerita singkat di balik Ruansa.')

  const categoryCount = Object.keys(CATEGORY_LABELS).length

  return (
    <div className="flex flex-col gap-14">
      <section data-reveal className="grid items-center gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <p className="text-sm font-semibold text-brown">Cerita merek</p>
          <h1 className="font-display text-3xl text-dark md:text-4xl">Tentang Ruansa</h1>
          <p className="text-base text-muted">
            Ruansa adalah toko roti lingkungan yang dibangun di atas ide sederhana: roti
            segar seharusnya dekat dengan keseharian semua orang. Kami memanggang setiap
            hari, menjaga rasa tetap jujur, dan menyajikannya dengan hangat.
          </p>
          <p className="text-base text-muted">
            Ini adalah merek fiktif untuk keperluan demo portofolio.
          </p>
        </div>
        <img
          src="/images/hero-bakery.webp"
          alt="Suasana etalase toko roti dengan berbagai macam roti"
          width={800}
          height={1000}
          loading="lazy"
          className="aspect-[4/5] w-full rounded-2xl object-cover md:aspect-[3/2]"
        />
      </section>

      <ul className="grid gap-6 border-y border-border py-8 sm:grid-cols-3">
        <li data-reveal>
          <p className="font-display text-3xl text-brown">{categoryCount}</p>
          <p className="mt-1 text-sm text-muted">Kategori sajian</p>
        </li>
        <li data-reveal>
          <p className="font-display text-3xl text-brown">{products.length}</p>
          <p className="mt-1 text-sm text-muted">Produk di menu demo</p>
        </li>
        <li data-reveal>
          <p className="font-display text-3xl text-brown">Setiap hari</p>
          <p className="mt-1 text-sm text-muted">Roti dipanggang segar</p>
        </li>
      </ul>

      <section data-reveal aria-labelledby="nilai-heading">
        <h2 id="nilai-heading" className="font-display text-2xl text-dark md:text-3xl">
          Nilai kami
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          <li data-reveal className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="font-semibold text-dark">Segar setiap hari</h3>
            <p className="mt-2 text-sm text-muted">Dipanggang hari ini, dinikmati hari ini.</p>
          </li>
          <li data-reveal className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="font-semibold text-dark">Ramah untuk semua</h3>
            <p className="mt-2 text-sm text-muted">Pilihan sederhana yang mudah disukai banyak orang.</p>
          </li>
          <li data-reveal className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="font-semibold text-dark">Jujur apa adanya</h3>
            <p className="mt-2 text-sm text-muted">Informasi jelas, tanpa janji yang berlebihan.</p>
          </li>
        </ul>
      </section>

      <section data-reveal aria-labelledby="proses-heading">
        <h2 id="proses-heading" className="font-display text-2xl text-dark md:text-3xl">
          Dari oven ke meja
        </h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {process.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl bg-beige p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brown">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-semibold text-dark">{title}</h3>
              <p className="mt-2 text-sm text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section data-reveal className="grid gap-4 md:grid-cols-2" aria-label="Momen di Ruansa">
        <div className="grid gap-4">
          <img
            src="/images/croissant-butter.webp"
            alt="Croissant berlapis yang baru dipanggang"
            width={800}
            height={1000}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
          <img
            src="/images/es-kopi-susu-gula-aren.webp"
            alt="Gelas kopi susu es dengan lapisan warna"
            width={800}
            height={1000}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
        </div>
        <div className="flex flex-col justify-center gap-3 rounded-2xl bg-white p-6 md:p-10">
          <p className="font-display text-2xl leading-snug text-dark md:text-3xl">
            Momen kecil yang bikin hari lebih hangat.
          </p>
          <p className="text-base text-muted">
            Roti yang masih hangat, kopi yang pas, dan waktu untuk berhenti sejenak. Ini yang
            ingin kami bagikan lewat Ruansa.
          </p>
        </div>
      </section>

      <section data-reveal className="flex flex-wrap items-center gap-4 rounded-3xl bg-brown p-8 md:p-12">
        <div className="flex-1">
          <h2 className="font-display text-2xl text-white md:text-3xl">Mau mulai dari mana?</h2>
          <p className="mt-2 text-sm text-cream">
            Lihat menu kami atau tanyakan sesuatu lewat WhatsApp.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/menu"
            className="inline-flex min-h-11 items-center rounded-xl bg-white px-5 font-semibold text-brown transition-colors duration-150 hover:bg-cream"
          >
            Lihat Menu
          </Link>
          <Link
            to="/contact"
            className="inline-flex min-h-11 items-center rounded-xl border border-cream px-5 font-semibold text-white transition-colors duration-150 hover:bg-brown-dark"
          >
            Hubungi Kami
          </Link>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
