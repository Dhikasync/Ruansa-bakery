import { useEffect, type ReactNode } from 'react'
import { Check } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { useCart } from '../../context/cartStore'
import Footer from './Footer'
import Header from './Header'
import SkipLink from './SkipLink'

function SiteLayout({ children }: { children: ReactNode }) {
  const { announcement } = useCart()
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <SkipLink />
      <Header />
      <main id="main-content" className="mx-auto w-full max-w-[1200px] flex-1 px-5 py-10 md:px-8 lg:px-12">
        {announcement && (
          <p
            role="status"
            aria-live="polite"
            className="mb-6 flex items-center gap-2 rounded-xl bg-success-bg px-4 py-3 text-sm font-medium text-success"
          >
            <Check size={18} aria-hidden="true" />
            {announcement}
          </p>
        )}
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default SiteLayout
