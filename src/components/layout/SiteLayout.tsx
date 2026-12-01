import { useEffect, type ReactNode } from 'react'
import { Check } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { useCart } from '../../context/cartStore'
import Footer from './Footer'
import Header from './Header'
import SkipLink from './SkipLink'

function SiteLayout({ children }: { children: ReactNode }) {
  const { announcement } = useCart()
  const { pathname, search } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    const root = document.getElementById('main-content')
    if (!root) return

    const reveal = (element: HTMLElement) => element.classList.add('is-visible')
    const pending = () =>
      root.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)')

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion || !('IntersectionObserver' in window)) {
      pending().forEach(reveal)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          reveal(entry.target as HTMLElement)
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
    )

    pending().forEach((element) => observer.observe(element))

    // Filter results and cart items can change without a route change.
    const mutations = new MutationObserver(() => {
      pending().forEach((element) => observer.observe(element))
    })
    mutations.observe(root, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutations.disconnect()
    }
  }, [pathname, search])

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <SkipLink />
      <Header />
      <main id="main-content" className="mx-auto w-full max-w-[1200px] flex-1 px-5 py-10 md:px-8 lg:px-12">
        {announcement && (
          <p
            role="status"
            aria-live="polite"
            className="animate-toast-in mb-6 flex items-center gap-2 rounded-xl bg-success-bg px-4 py-3 text-sm font-medium text-success"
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
