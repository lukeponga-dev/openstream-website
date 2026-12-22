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
    <div className="relative rounded-2xl border border-[#496069] bg-[#0c1418] p-2.5 shadow-[0_32px_60px_#0008] sm:p-3">
      <div className="flex items-center justify-between gap-2 px-2 pb-3 pt-1">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
          <span className="h-2 w-2 rounded-full bg-[#66e5e5]" />
          Open Stream preview
        </div>
        {onOpenLightbox && (
          <button type="button" onClick={() => onOpenLightbox(active)} aria-label={`Expand ${active.title}`} className="inline-flex items-center gap-1.5 text-xs text-slate-400 transition hover:text-white">
            <Expand className="h-3.5 w-3.5" /> Full view
          </button>
        )}
      </div>
      <div className="overflow-hidden rounded-lg border border-[#26373e] bg-[#101821]">
        <img src={active.src} alt={`Open Stream — ${active.title}`} className="aspect-video w-full object-contain" />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 px-1 pb-1 pt-3">
        <div className="flex flex-wrap gap-1" aria-label="App screen preview">
          {HERO_SCREENS.map((screen, idx) => {
            const isSelected = idx === index
            return (
              <button
                key={screen.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setIndex(idx)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition ${
                  isSelected
                    ? 'bg-[#66e5e5] text-[#102124]'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                {screen.label}
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous screenshot"
            className="grid h-8 w-8 place-items-center rounded-md border border-[#34474d] text-slate-300 transition hover:border-[#66e5e5] hover:text-white"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next screenshot"
            className="grid h-8 w-8 place-items-center rounded-md border border-[#34474d] text-slate-300 transition hover:border-[#66e5e5] hover:text-white"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      <div className="flex items-center gap-2 border-t border-[#26373e] px-2 pt-3 pb-1 text-xs text-slate-400">
        <Gamepad2 className="h-4 w-4 shrink-0 text-[#66e5e5]" />
        <span>{active.title} · {active.caption}</span>
      </div>
    </div>
  )
}
