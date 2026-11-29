import { usePageMeta } from '../lib/pageMeta'

function AboutPage() {
  usePageMeta('Tentang — Ruansa', 'Cerita singkat di balik Ruansa.')

  return (
    <div className="flex flex-col gap-12">
      <section className="grid items-center gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-4">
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

      <section aria-labelledby="nilai-heading">
        <h2 id="nilai-heading" className="font-display text-2xl text-dark md:text-3xl">
          Nilai kami
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          <li className="rounded-2xl bg-white p-6">
            <h3 className="font-semibold text-dark">Segar setiap hari</h3>
            <p className="mt-2 text-sm text-muted">Dipanggang hari ini, dinikmati hari ini.</p>
          </li>
          <li className="rounded-2xl bg-white p-6">
            <h3 className="font-semibold text-dark">Ramah untuk semua</h3>
            <p className="mt-2 text-sm text-muted">Pilihan sederhana yang mudah disukai banyak orang.</p>
          </li>
          <li className="rounded-2xl bg-white p-6">
            <h3 className="font-semibold text-dark">Jujur apa adanya</h3>
            <p className="mt-2 text-sm text-muted">Informasi jelas, tanpa janji yang berlebihan.</p>
          </li>
        </ul>
      </section>
    </div>
  )
}

export default AboutPage
