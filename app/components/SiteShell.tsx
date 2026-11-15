import '../og/css/global.css'
import '../og/css/background.css'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { getDictionary } from '../../lib/dictionaries'
import type { Locale } from '../../lib/site'
import { Navbar } from './nav'
import Footer from './footer'
import VantaNet from './VantaNet'
import { JsonLd } from './JsonLd'

const cx = (...classes: (string | false | null | undefined)[]) =>
  classes.filter(Boolean).join(' ')

// Shared <html>/<body> shell used by the root layout of each language.
export function SiteShell({
  locale,
  children,
}: {
  locale: Locale
  children: React.ReactNode
}) {
  const dict = getDictionary(locale)

  return (
    <html
      lang={locale}
      className={cx(
        'dark text-white bg-black font-mono',
        GeistMono.variable
      )}
      suppressHydrationWarning
    >
      <body className="antialiased max-w-4xl mx-4 mt-8 lg:mx-auto" style={{ background: 'transparent' }}>
        {/* Fixed animated Vanta.NET background behind all content */}
        <VantaNet speed={0.1} />
        <div className="relative z-10 bg-black px-6 py-8 md:px-12 md:py-10">
          <main className="flex-auto min-w-0 mt-6 flex flex-col px-2 md:px-0">
            <Navbar locale={locale} dict={dict} />
            {children}
            <Footer dict={dict} />
            <Analytics />
            <SpeedInsights />
          </main>
        </div>
        <JsonLd locale={locale} />
      </body>
    </html>
  )
}
