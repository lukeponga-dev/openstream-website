import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { MICROSOFT_STORE_URL } from '../data/store'

interface NavbarProps {
  currentPage?: 'home' | 'privacy'
}

export function Navbar({ currentPage = 'home' }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const prefix = currentPage === 'privacy' ? '/' : ''

  const navLinks = [
    { label: 'Features', href: `${prefix}#features` },
    { label: 'Screenshots', href: `${prefix}#screenshots` },
    { label: 'Install', href: `${prefix}#setup` },
    { label: 'Playback', href: `${prefix}#playback` },
    { label: 'Support', href: `${prefix}#support` },
    { label: 'Privacy', href: '/privacy/', active: currentPage === 'privacy' },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--site-border)] bg-[var(--site-canvas)]/90 backdrop-blur-xl">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-violet-300 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--site-on-accent)]"
      >
        Skip to content
      </a>
      <div className="site-container flex items-center justify-between gap-4 py-4">
        <a
          href="/"
          className="group inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-[var(--site-heading)] no-underline"
        >
          <img
            src="/openstream.png"
            alt=""
            width={34}
            height={34}
            className="h-8.5 w-8.5 rounded-lg transition-transform duration-200 group-hover:scale-105"
          />
          <span>
            Open <span className="text-[var(--site-accent)]">Stream</span>
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              aria-current={link.active ? 'page' : undefined}
              className={`text-sm font-medium transition-colors no-underline ${
                link.active
                  ? 'text-violet-300'
                  : 'text-slate-300 hover:text-[var(--site-heading)]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={MICROSOFT_STORE_URL}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--site-accent)] px-4 py-2.5 text-sm font-bold text-[var(--site-on-accent)] transition hover:bg-violet-200 no-underline"
          >
            Microsoft Store
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 p-2 text-slate-200 transition hover:border-violet-400/60 hover:text-[var(--site-heading)] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div id="mobile-navigation" className="border-t border-[var(--site-border)] bg-[var(--site-surface)] px-5 py-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                aria-current={link.active ? 'page' : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-medium no-underline transition ${
                  link.active
                    ? 'bg-violet-400/10 text-violet-300'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-[var(--site-heading)]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={MICROSOFT_STORE_URL}
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center rounded-lg bg-[var(--site-accent)] px-4 py-2.5 text-sm font-bold text-[var(--site-on-accent)] no-underline"
            >
              Microsoft Store
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
