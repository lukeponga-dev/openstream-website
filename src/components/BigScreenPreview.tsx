import { useState } from 'react'
import { ChevronLeft, ChevronRight, Gamepad2, Mic, Play, Search, Sparkles, User } from 'lucide-react'

interface MediaItem {
  id: string
  title: string
  category: 'Movies' | 'Series'
  subtitle: string
  meta: string
  progress: number
  provider: string
  gradient: string
  accent: string
}

const MEDIA_ITEMS: MediaItem[] = [
  {
    id: 'orbital-drift',
    title: 'Orbital Drift',
    category: 'Series',
    subtitle: 'S2 · E4 — The Relay Signal',
    meta: '4K HDR · Compatible Add-on · 28m left',
    progress: 64,
    provider: 'Synced Add-on',
    gradient: 'from-cyan-900/90 via-indigo-900/80 to-slate-950',
    accent: 'from-cyan-400/40 to-indigo-500/30',
  },
  {
    id: 'southwind',
    title: 'Southwind',
    category: 'Movies',
    subtitle: 'Feature Film · 2h 14m',
    meta: '1080p · Resume at 1h 12m',
    progress: 54,
    provider: 'Provider Stream',
    gradient: 'from-violet-900/90 via-fuchsia-950/80 to-slate-950',
    accent: 'from-violet-400/40 to-cyan-500/25',
  },
  {
    id: 'signal-zero',
    title: 'Signal Zero',
    category: 'Series',
    subtitle: 'S1 · E8 — Cold Horizon',
    meta: '4K · Atmos · 41m left',
    progress: 22,
    provider: 'Synced Add-on',
    gradient: 'from-sky-900/90 via-blue-950/85 to-slate-950',
    accent: 'from-sky-400/40 to-purple-500/25',
  },
  {
    id: 'tidebreak',
    title: 'Tidebreak',
    category: 'Movies',
    subtitle: 'Documentary · 1h 36m',
    meta: '1080p · Ready to play',
    progress: 82,
    provider: 'Custom Provider',
    gradient: 'from-teal-900/90 via-slate-900/90 to-slate-950',
    accent: 'from-teal-400/35 to-indigo-500/30',
  },
]

export function BigScreenPreview() {
  const [selectedIndex, setSelectedIndex] = useState(1)
  const [activeFilter, setActiveFilter] = useState<'All' | 'Movies' | 'Series'>('All')
  const [showStreamDrawer, setShowStreamDrawer] = useState(false)

  const filteredItems =
    activeFilter === 'All'
      ? MEDIA_ITEMS
      : MEDIA_ITEMS.filter((item) => item.category === activeFilter)

  const safeIndex = Math.min(selectedIndex, filteredItems.length - 1)
  const activeItem = filteredItems[safeIndex] ?? MEDIA_ITEMS[0]

  const moveFocus = (delta: number) => {
    setShowStreamDrawer(false)
    setSelectedIndex((prev) => {
      const next = (prev + delta + filteredItems.length) % filteredItems.length
      return next
    })
  }

  return (
    <div className="relative">
      {/* Ambient glow behind TV frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-cyan-400/20 via-indigo-500/15 to-purple-500/20 blur-2xl"
      />

      {/* Outer TV / Monitor bezel */}
      <div className="relative rounded-2xl border border-slate-700/80 bg-gradient-to-b from-slate-800/80 via-slate-900/95 to-slate-950 p-2 shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#060d19]">
          {/* App top bar inside TV UI */}
          <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#081223]/95 px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <img src="/openstream.png" alt="" width={18} height={18} className="h-4.5 w-4.5 rounded" />
              <span className="text-xs font-bold tracking-tight text-white">Open Stream</span>
            </div>

            <div className="flex items-center gap-1 rounded-full border border-slate-800 bg-slate-900/90 p-0.5 text-[11px]">
              {(['All', 'Movies', 'Series'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setActiveFilter(tab)
                    setSelectedIndex(0)
                    setShowStreamDrawer(false)
                  }}
                  className={`rounded-full px-2.5 py-0.5 font-semibold transition ${
                    activeFilter === tab
                      ? 'bg-cyan-300 text-slate-950'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 text-slate-400">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-800 bg-slate-900/80" title="Search">
                <Search className="h-3 w-3" />
              </span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-800 bg-slate-900/80" title="Voice search">
                <Mic className="h-3 w-3 text-cyan-300" />
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900/90 px-2 py-0.5 text-[10px] font-semibold text-slate-200">
                <User className="h-2.5 w-2.5 text-cyan-300" />
                Profile
              </span>
            </div>
          </div>

          {/* Dynamic Billboard */}
          <div className={`relative m-3 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${activeItem.gradient} p-4 sm:p-5`}>
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-gradient-to-br ${activeItem.accent} blur-2xl`}
            />

            <div className="relative flex flex-col justify-between gap-4 sm:min-h-[10.5rem]">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-cyan-300/30 bg-cyan-400/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cyan-200">
                  <Sparkles className="h-2.5 w-2.5" />
                  {activeItem.category}
                </span>
                <span className="rounded-full border border-white/15 bg-black/30 px-2.5 py-0.5 text-[10px] font-medium text-slate-200">
                  {activeItem.provider}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {activeItem.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-slate-200/90">
                  {activeItem.subtitle}
                </p>
                <p className="mt-1 text-[11px] text-slate-300/80">{activeItem.meta}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowStreamDrawer((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-300 px-3 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-cyan-200"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  {showStreamDrawer ? 'Hide streams' : 'Choose stream'}
                </button>
                <span className="text-[11px] text-slate-300/80">
                  Press <kbd className="rounded border border-white/20 bg-black/30 px-1.5 py-0.5 font-mono text-[10px] text-white">A</kbd> on controller
                </span>
              </div>
            </div>

            {showStreamDrawer && (
              <div className="relative mt-3 rounded-lg border border-cyan-400/30 bg-[#050c17]/90 p-2.5 backdrop-blur-md">
                <div className="mb-1.5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                  <span>Available provider streams</span>
                  <span className="text-slate-400">Illustrative UI</span>
                </div>
                <div className="grid gap-1.5 sm:grid-cols-2">
                  <div className="flex items-center justify-between rounded-md border border-cyan-300/50 bg-cyan-400/10 px-2.5 py-1.5 text-[11px]">
                    <span className="font-semibold text-white">4K HDR · Direct</span>
                    <span className="text-cyan-300">Focused</span>
                  </div>
                  <div className="flex items-center justify-between rounded-md border border-slate-800 bg-slate-900/80 px-2.5 py-1.5 text-[11px] text-slate-300">
                    <span>1080p · Stereo</span>
                    <span className="text-slate-400">Add-on</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Continue Watching Rail */}
          <div className="px-3.5 pb-3.5 pt-1">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                Continue watching
              </span>
              <span className="text-[11px] text-slate-500">Click cards or use arrows</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {filteredItems.map((item, idx) => {
                const focused = idx === safeIndex
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedIndex(idx)
                      setShowStreamDrawer(false)
                    }}
                    className={`group relative flex aspect-[16/10] flex-col justify-end overflow-hidden rounded-lg bg-gradient-to-br ${item.gradient} p-2 text-left transition-all duration-200 ${
                      focused
                        ? 'tv-focus-ring scale-[1.03]'
                        : 'border border-white/10 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <span className="relative z-10 truncate text-[11px] font-bold text-white">
                      {item.title}
                    </span>
                    <span className="relative z-10 text-[9px] text-slate-300/90">
                      {item.category}
                    </span>
                    <div className="relative z-10 mt-1.5 h-1 w-full overflow-hidden rounded-full bg-white/20">
                      <div
                        className="h-full rounded-full bg-cyan-300"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Controller Hint Bar */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-400">
        <div className="inline-flex items-center gap-1.5">
          <Gamepad2 className="h-4 w-4 text-cyan-300" />
          <span>Interactive big-screen preview</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => moveFocus(-1)}
            aria-label="Move focus left"
            className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-900/90 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:border-cyan-400/60 hover:text-white"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Prev
          </button>
          <button
            type="button"
            onClick={() => moveFocus(1)}
            aria-label="Move focus right"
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
