import { useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, Gamepad2 } from 'lucide-react'
import { APP_SCREENSHOTS, type AppScreenshot } from '../data/screenshots'

const HERO_SCREENS = APP_SCREENSHOTS.filter((s) =>
  ['home', 'discover', 'details', 'addons', 'player'].includes(s.id),
)

interface BigScreenPreviewProps {
  onOpenLightbox?: (shot: AppScreenshot) => void
}

export function BigScreenPreview({ onOpenLightbox }: BigScreenPreviewProps) {
  const [index, setIndex] = useState(0)
  const active = HERO_SCREENS[index] ?? HERO_SCREENS[0]

  const step = (delta: number) => {
    setIndex((prev) => (prev + delta + HERO_SCREENS.length) % HERO_SCREENS.length)
  }

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-cyan-400/20 via-indigo-500/15 to-purple-500/20 blur-2xl"
      />

      {/* Screen Switcher Tabs */}
      <div className="relative mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="App screen preview">
          {HERO_SCREENS.map((screen, idx) => {
            const isSelected = idx === index
            return (
              <button
                key={screen.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setIndex(idx)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  isSelected
                    ? 'bg-cyan-300 text-slate-950 shadow-[0_0_16px_rgba(56,226,248,0.35)]'
                    : 'border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {screen.label}
              </button>
            )
          })}
        </div>

        {onOpenLightbox && (
          <button
            type="button"
            onClick={() => onOpenLightbox(active)}
            className="inline-flex items-center gap-1 rounded-full border border-slate-700/80 bg-slate-900/90 px-2.5 py-1 text-xs font-medium text-slate-300 transition hover:border-cyan-400/60 hover:text-white"
            aria-label={`Expand ${active.title}`}
          >
            <Expand className="h-3 w-3 text-cyan-300" />
            Zoom
          </button>
        )}
      </div>

      {/* TV / Monitor Bezel */}
      <div className="relative rounded-2xl border border-slate-700/80 bg-gradient-to-b from-slate-800/80 via-slate-900/95 to-slate-950 p-2 shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
        <div className="group relative overflow-hidden rounded-xl border border-slate-800 bg-[#050b16]">
          <img
            src={active.src}
            alt={`Open Stream — ${active.title}`}
            className="aspect-video w-full object-cover object-top transition duration-300"
          />

          {/* Subtle bottom caption bar */}
          <div className="flex items-center justify-between gap-3 border-t border-slate-800/80 bg-[#060d1a]/95 px-3.5 py-2.5">
            <div className="min-w-0">
              <div className="truncate text-xs font-bold text-white">{active.title}</div>
              <div className="truncate text-[11px] text-slate-400">{active.caption}</div>
            </div>
            <span className="shrink-0 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 text-[10px] font-semibold text-cyan-200">
              {index + 1} / {HERO_SCREENS.length}
            </span>
          </div>
        </div>
      </div>

      {/* Controller Footer Controls */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-400">
        <div className="inline-flex items-center gap-1.5">
          <Gamepad2 className="h-4 w-4 text-cyan-300" />
          <span>Actual Open Stream app screens</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous screenshot"
            className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-900/90 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:border-cyan-400/60 hover:text-white"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Prev
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next screenshot"
            className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-900/90 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:border-cyan-400/60 hover:text-white"
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
