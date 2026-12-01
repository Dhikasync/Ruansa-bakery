import { useEffect, useRef, type RefObject } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'Tentang' },
  { to: '/contact', label: 'Kontak' },
]

type MobileMenuProps = {
  open: boolean
  onClose: () => void
  buttonRef: RefObject<HTMLButtonElement | null>
}

function MobileMenu({ open, onClose, buttonRef }: MobileMenuProps) {
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return

    navRef.current?.querySelector<HTMLAnchorElement>('a')?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose, buttonRef])

  return (
    <nav
      id="mobile-menu"
      ref={navRef}
      aria-label="Navigasi utama"
      hidden={!open}
      className="animate-slide-down border-border bg-white px-5 pt-2 pb-6 md:hidden"
    >
      <ul className="flex flex-col gap-1">
        {links.map(({ to, label, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex min-h-11 items-center rounded-lg px-3 text-base font-medium transition-all duration-150 hover:-translate-y-0.5 ${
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
  )
}

export default MobileMenu
