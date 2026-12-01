import { useRef, useState } from 'react'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../../context/cartStore'
import MobileMenu from '../navigation/MobileMenu'

const links = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'Tentang' },
  { to: '/contact', label: 'Kontak' },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const { count: cartCount } = useCart()

  return (
    <header className="border-b border-border bg-cream">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-4 md:px-8 lg:px-12">
        <Link to="/" className="inline-flex min-h-11 items-center transition-opacity duration-150 hover:opacity-80">
          <img
            src="/images/logo-header.png"
            alt="Ruansa"
            width={288}
            height={184}
            className="h-11 w-auto"
          />
        </Link>

        <nav aria-label="Navigasi utama" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {links.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `flex min-h-11 items-center rounded-lg px-3 text-sm font-medium transition-all duration-150 hover:-translate-y-0.5 ${
                      isActive ? 'bg-brown text-white' : 'text-dark hover:bg-beige'
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <Link
            to="/cart"
            className="relative flex h-11 min-w-11 items-center justify-center rounded-lg px-2 text-dark transition-all duration-150 hover:-translate-y-0.5 hover:bg-beige"
            aria-label={`Keranjang, ${cartCount} item`}
          >
            <ShoppingBag size={22} aria-hidden="true" />
            <span
              aria-hidden="true"
              className="absolute -top-0.5 right-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-brown px-1 text-xs font-semibold text-white"
            >
              {cartCount}
            </span>
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((value) => !value)}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-dark transition-all duration-150 hover:-translate-y-0.5 hover:bg-beige md:hidden"
          >
            {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        buttonRef={menuButtonRef}
      />
    </header>
  )
}

export default Header
