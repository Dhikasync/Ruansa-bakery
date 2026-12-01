import { Camera, Clock3, MapPin, Phone, Users } from 'lucide-react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-beige">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 md:grid-cols-3 md:px-8 lg:px-12">
        <div>
          <img
            src="/images/logo-header.png"
            alt="Ruansa"
            width={288}
            height={184}
            className="h-12 w-auto"
          />
          <p className="mt-3 text-sm font-medium text-dark">Hangatnya Roti, Dekatnya Cerita.</p>
          <p className="mt-2 max-w-sm text-sm text-muted">
            Toko roti demo untuk portofolio. Menyajikan roti, pastry, kue, dan minuman untuk
            keseharian.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border-strong px-3 text-xs text-muted">
              <Camera size={16} aria-hidden="true" />
              Instagram: @ruansa.demo (placeholder)
            </span>
            <span className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border-strong px-3 text-xs text-muted">
              <Users size={16} aria-hidden="true" />
              Facebook: Ruansa Demo (placeholder)
            </span>
          </div>
        </div>

        <div>
          <h2 className="text-base font-semibold text-dark">Kontak demo</h2>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-muted">
            <li className="flex items-start gap-2">
              <MapPin size={18} className="mt-0.5 shrink-0 text-brown" aria-hidden="true" />
              <span>Jl. Roti Hangat No. 12, Indonesia</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock3 size={18} className="mt-0.5 shrink-0 text-brown" aria-hidden="true" />
              <span>Buka setiap hari, 07.00--20.00</span>
            </li>
            <li className="flex items-start gap-2">
              <Phone size={18} className="mt-0.5 shrink-0 text-brown" aria-hidden="true" />
              <span>+62 800 0000 0000 (placeholder)</span>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-base font-semibold text-dark">Jelajahi</h2>
          <ul className="mt-2 flex flex-col gap-1 text-sm text-muted">
            <li>
              <Link to="/menu" className="inline-flex min-h-11 items-center hover:text-brown hover:underline">
                Menu
              </Link>
            </li>
            <li>
              <Link to="/about" className="inline-flex min-h-11 items-center hover:text-brown hover:underline">
                Tentang
              </Link>
            </li>
            <li>
              <Link to="/contact" className="inline-flex min-h-11 items-center hover:text-brown hover:underline">
                Kontak
              </Link>
            </li>
          </ul>
          <p className="mt-4 text-xs text-muted">Semua nama, alamat, dan harga adalah data contoh.</p>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-2 px-5 py-4 text-xs text-muted md:px-8 lg:px-12">
          <p>
            <strong className="font-semibold text-dark">Demo project</strong> — dibuat untuk
            portofolio, bukan toko sungguhan.
          </p>
          <p>Ruansa — Hangatnya Roti, Dekatnya Cerita.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
