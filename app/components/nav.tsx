import Link from 'next/link'
import { ContactLink } from './contact-link'
import type { Dictionary } from '../../lib/dictionaries'
import { type Locale, cvPath, localePath, locales, person } from '../../lib/site'

const baseLinkClass = 'transition-colors duration-150 text-neutral-200 hover:text-white flex items-center relative py-1 px-3 text-sm rounded-md';

export function Navbar({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const navItems = [
    { href: localePath[locale], name: dict.nav.home, newTab: false },
    { href: person.github, name: 'GitHub', newTab: true },
    { href: person.linkedin, name: 'LinkedIn', newTab: true },
    { href: cvPath, name: dict.nav.cv, newTab: true },
    {
      href: 'https://www.youtube.com/watch?v=xvFZjo5PgG0&list=RDxvFZjo5PgG0&start_radio=1&1',
      name: dict.nav.factOfTheDay,
      newTab: true,
    },
  ]

  return (
    // Removed the left negative margin so header aligns with page container
    <header className="mb-6 tracking-tight">
      {/* Stronger header bar: solid dark background, border, shadow and more padding */}
      <div className="w-full lg:sticky lg:top-6 bg-neutral-800 border border-neutral-700/30 shadow-sm rounded-lg p-3">
        <nav
          className="flex flex-row items-center gap-3 overflow-auto"
          id="nav"
        >
          <div className="flex flex-row items-center space-x-2 pr-4">
            {navItems.map(({ href, name, newTab }) => (
              <Link
                key={href}
                href={href}
                target={newTab ? '_blank' : undefined}
                rel={newTab ? 'noopener noreferrer' : undefined}
                className={baseLinkClass}
              >
                {name}
              </Link>
            ))}
            <ContactLink
              email={person.email}
              label={dict.nav.contact}
              copiedLabel={dict.nav.contactCopied}
              className={baseLinkClass + ' whitespace-nowrap'}
            />
          </div>
          {/* Language toggle. Plain <a> on purpose: each language has its own
              root layout (<html lang>), so switching is a full page load. */}
          <div
            role="group"
            aria-label={dict.nav.languageToggleLabel}
            className="ml-auto flex shrink-0 flex-row items-center text-sm"
          >
            {locales.map((code, index) => {
              const isCurrent = code === locale
              return (
                <span key={code} className="flex items-center">
                  {index > 0 && (
                    <span aria-hidden="true" className="text-neutral-500">/</span>
                  )}
                  <a
                    href={localePath[code]}
                    hrefLang={code}
                    lang={code}
                    aria-label={dict.nav.languageNames[code]}
                    aria-current={isCurrent ? 'true' : undefined}
                    className={
                      isCurrent
                        ? 'py-1 px-2 rounded-md font-semibold text-white underline underline-offset-4'
                        : 'py-1 px-2 rounded-md text-neutral-400 transition-colors duration-150 hover:text-white'
                    }
                  >
                    {code.toUpperCase()}
                  </a>
                </span>
              )
            })}
          </div>
        </nav>
      </div>
    </header>
  )
}
