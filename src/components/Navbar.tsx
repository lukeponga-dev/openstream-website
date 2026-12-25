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
    <header className="sticky top-0 z-40 border-b border-[#26343a] bg-[#0b1013]/90 backdrop-blur-xl">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-cyan-300 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to content
      </a>
      <div className="site-container flex items-center justify-between gap-4 py-4">
        <a
          href="/"
          className="group inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-white no-underline"
        >
          <img
            src="/openstream.png"
            alt=""
            width={34}
            height={34}
            className="h-8.5 w-8.5 rounded-lg transition-transform duration-200 group-hover:scale-105"
          />
          <span>
            Open <span className="text-[#66e5e5]">Stream</span>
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
                  ? 'text-cyan-300'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={MICROSOFT_STORE_URL}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#66e5e5] px-4 py-2.5 text-sm font-bold text-[#102124] transition hover:bg-cyan-200 no-underline"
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
          className="inline-flex items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 p-2 text-slate-200 transition hover:border-cyan-400/60 hover:text-white lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div id="mobile-navigation" className="border-t border-[#26343a] bg-[#10191d] px-5 py-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                aria-current={link.active ? 'page' : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-medium no-underline transition ${
                  link.active
                    ? 'bg-cyan-400/10 text-cyan-300'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={MICROSOFT_STORE_URL}
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center rounded-lg bg-[#66e5e5] px-4 py-2.5 text-sm font-bold text-[#102124] no-underline"
            >
              Microsoft Store
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
