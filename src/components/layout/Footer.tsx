import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-beige">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-5 py-12 md:grid-cols-3 md:px-8 lg:px-12">
        <div>
          <p className="font-display text-2xl text-brown">Ruansa</p>
          <p className="mt-2 text-sm text-muted">Hangatnya Roti, Dekatnya Cerita.</p>
        </div>

        <div>
          <h2 className="text-base font-semibold text-dark">Kontak demo</h2>
          <address className="mt-2 not-italic text-sm text-muted">
            Jl. Roti Hangat No. 12, Indonesia
            <br />
            Buka setiap hari, 07.00--20.00
            <br />
            +62 800 0000 0000 (placeholder)
          </address>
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
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-[1200px] px-5 py-4 text-xs text-muted md:px-8 lg:px-12">
          <p>
            <strong className="font-semibold text-dark">Demo project</strong> — seluruh nama,
            alamat, jam buka, nomor, dan harga adalah data contoh.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
