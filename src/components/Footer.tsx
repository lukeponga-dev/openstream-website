import { XBOX_GUIDE_URL, MICROSOFT_STORE_URL } from '../data/store'

interface FooterProps {
  currentPage?: 'home' | 'privacy'
}

export function Footer({ currentPage = 'home' }: FooterProps) {
  const prefix = currentPage === 'privacy' ? '/' : ''

  return (
    <footer className="border-t border-[var(--site-border)] bg-[var(--site-canvas)]">
      <div className="site-container flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <img
              src="/openstream.png"
              alt=""
              width={26}
              height={26}
              className="h-6.5 w-6.5 rounded-md"
            />
            <span className="text-base font-bold tracking-tight text-[var(--site-heading)]">
              Open <span className="text-[var(--site-accent)]">Stream</span>
            </span>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-slate-400">
            © 2026 Kiwi Cloud, New Zealand. Open Stream is an independent Windows &amp; Xbox media client and is not affiliated with or endorsed by Stremio.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`${prefix}#features`}
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:text-[var(--site-heading)] no-underline"
          >
            Features
          </a>
          <a
            href={`${prefix}#setup`}
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:text-[var(--site-heading)] no-underline"
          >
            Set up
          </a>
          <a
            href={XBOX_GUIDE_URL}
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:text-[var(--site-heading)] no-underline"
          >
            Xbox guide
          </a>
          <a
            href={MICROSOFT_STORE_URL}
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:text-[var(--site-heading)] no-underline"
          >
            Microsoft Store
          </a>
          <a
            href="mailto:contact@kiwicloud.onmicrosoft.com?subject=Open%20Stream"
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:text-[var(--site-heading)] no-underline"
          >
            Contact
          </a>
          {currentPage === 'privacy' ? (
            <a
              href="/"
              className="inline-flex min-h-[40px] items-center rounded-lg border border-violet-400/40 bg-violet-400/10 px-4 py-2 text-sm font-semibold text-violet-200 transition hover:border-violet-300 hover:bg-violet-400/20 hover:text-[var(--site-heading)] no-underline"
            >
              Open Stream home
            </a>
          ) : (
            <a
              href="/privacy/"
              className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-700 bg-slate-900/90 px-4 py-2 text-sm font-semibold text-violet-200 transition hover:border-violet-300/70 hover:bg-slate-800 hover:text-[var(--site-heading)] no-underline"
            >
              Privacy policy
            </a>
          )}
        </div>
      </div>
    </footer>
  )
}
