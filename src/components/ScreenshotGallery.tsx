import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { APP_SCREENSHOTS, type AppScreenshot } from '../data/screenshots'

const CATEGORIES = ['All', 'Browse', 'Streams & Add-ons', 'Playback', 'Setup'] as const

interface ScreenshotGalleryProps {
  lightboxShot: AppScreenshot | null
  onSelectShot: (shot: AppScreenshot | null) => void
}

export function ScreenshotGallery({ lightboxShot, onSelectShot }: ScreenshotGalleryProps) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All')

  const visibleShots =
    filter === 'All'
      ? APP_SCREENSHOTS
      : APP_SCREENSHOTS.filter((shot) => shot.category === filter)

  useEffect(() => {
    if (!lightboxShot) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onSelectShot(null)
      } else if (e.key === 'ArrowRight') {
        const idx = APP_SCREENSHOTS.findIndex((s) => s.id === lightboxShot.id)
        onSelectShot(APP_SCREENSHOTS[(idx + 1) % APP_SCREENSHOTS.length])
      } else if (e.key === 'ArrowLeft') {
        const idx = APP_SCREENSHOTS.findIndex((s) => s.id === lightboxShot.id)
        onSelectShot(
          APP_SCREENSHOTS[(idx - 1 + APP_SCREENSHOTS.length) % APP_SCREENSHOTS.length],
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxShot, onSelectShot])

  const stepLightbox = (delta: number) => {
    if (!lightboxShot) return
    const idx = APP_SCREENSHOTS.findIndex((s) => s.id === lightboxShot.id)
    onSelectShot(
      APP_SCREENSHOTS[(idx + delta + APP_SCREENSHOTS.length) % APP_SCREENSHOTS.length],
    )
  }

  return (
    <section id="screenshots" className="border-t border-slate-800/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-300">
              Screenshots
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--site-heading)] sm:text-4xl">
              Inside Open Stream
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Explore screenshots of the app interface, from discovery and add-on management to playback. Screens may vary by version and device.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter screenshots">
            {CATEGORIES.map((category) => {
              const active = filter === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(category)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-[var(--site-accent)] text-[var(--site-on-accent)]'
                      : 'border border-[var(--site-strong-border)] bg-[var(--site-surface)] text-slate-300 hover:border-[var(--site-hover-border)] hover:text-[var(--site-heading)]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleShots.map((shot) => (
            <button
              key={shot.id}
              type="button"
              onClick={() => onSelectShot(shot)}
              className="group flex flex-col overflow-hidden rounded-xl border border-[var(--site-border)] bg-[var(--site-surface)] text-left transition hover:border-[var(--site-accent)]/60 hover:bg-[var(--site-hover)]"
            >
              <div className="relative aspect-video w-full overflow-hidden border-b border-slate-800 bg-[var(--site-media)]">
                <img
                  src={shot.src}
                  alt={`Open Stream — ${shot.title}`}
                  loading="lazy"
                  className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.025]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/80 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="h-3 w-3 text-violet-300" />
                  Inspect
                </span>
              </div>
              <div className="p-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-violet-300">
                  {shot.category}
                </span>
                <h3 className="mt-1 text-base font-bold text-[var(--site-heading)]">{shot.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{shot.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxShot.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-6"
          onClick={() => onSelectShot(null)}
        >
          <div
            className="relative w-full max-w-5xl rounded-2xl border border-slate-700/80 bg-[var(--site-frame)] p-3 shadow-2xl sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4 px-1">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-violet-300">
                  {lightboxShot.category}
                </span>
                <h3 className="text-base font-bold text-[var(--site-heading)] sm:text-lg">{lightboxShot.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectShot(null)}
                aria-label="Close image preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200 transition hover:border-violet-400/60 hover:text-[var(--site-heading)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-800 bg-[var(--site-media)]">
              <img
                src={lightboxShot.src}
                alt={`Open Stream — ${lightboxShot.title}`}
                className="max-h-[72vh] w-full object-contain"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-1">
              <p className="text-xs text-slate-300 sm:text-sm">{lightboxShot.caption}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous screenshot"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-violet-400/60 hover:text-[var(--site-heading)]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next screenshot"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-violet-400/60 hover:text-[var(--site-heading)]"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
