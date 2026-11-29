import type { ReactNode } from 'react'
import Footer from './Footer'
import Header from './Header'
import SkipLink from './SkipLink'

function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <SkipLink />
      <Header />
      <main id="main-content" className="mx-auto w-full max-w-[1200px] flex-1 px-5 py-10 md:px-8 lg:px-12">
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default SiteLayout
