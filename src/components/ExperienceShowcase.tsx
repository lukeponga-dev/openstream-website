import { useState } from 'react'
import { CheckCircle2, Film, Layers, Mic, Play, Plug, SlidersHorizontal, Tv } from 'lucide-react'

type StepKey = 'discover' | 'streams' | 'playback'

interface ShowcaseStep {
  key: StepKey
  badge: string
  title: string
  description: string
  highlights: string[]
}

const STEPS: ShowcaseStep[] = [
  {
    key: 'discover',
    badge: '01 · Discover',
    title: 'Browse catalogues & search with voice',
    description:
      'Explore movies and TV series in crisp horizontal rows built for 10-foot viewing. Search by typing or use Windows speech recognition hands-free.',
    highlights: [
      'Controller-friendly horizontal posters & rails',
      'Season & episode selector on every series page',
      'Optional Windows microphone voice search',
    ],
  },
  {
    key: 'streams',
    badge: '02 · Providers',
    title: 'Sync your Stremio add-ons or configure providers',
    description:
      'Sign in once with your existing Stremio account to bring your add-on setup straight to Windows and Xbox, or add compatible providers manually.',
    highlights: [
      'Automatic add-on sync via Stremio account',
      'Manual compatible provider & server setup',
      'Credentials stored via Windows Credential Locker',
    ],
  },
  {
    key: 'playback',
    badge: '03 · Playback',
    title: 'Native playback with Continue Watching',
    description:
      'Pick a stream and launch straight into a clean, distraction-free player. Your viewing progress is saved locally so you never lose your spot.',
    highlights: [
      'Smooth native media playback engine',
      'Automatic Continue Watching progress tracking',
      'D-pad & media remote transport controls',
    ],
  },
]

export function ExperienceShowcase() {
  const [activeKey, setActiveKey] = useState<StepKey>('discover')
  const activeStep = STEPS.find((s) => s.key === activeKey) ?? STEPS[0]

  return (
    <section id="experience" className="border-y border-slate-800/80 bg-[#071020]/70 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
            The Experience
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Designed for the couch, not the desktop.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Every screen in Open Stream is tuned for big displays, clear focus states, and effortless controller navigation from start to finish.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          {/* Interactive Tab Selector */}
          <div className="space-y-3" role="tablist" aria-label="Open Stream workflow steps">
            {STEPS.map((step) => {
              const isSelected = step.key === activeKey
              return (
                <button
                  key={step.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveKey(step.key)}
                  className={`w-full rounded-2xl border p-5 text-left transition-all ${
                    isSelected
                      ? 'border-cyan-400/60 bg-slate-900/95 shadow-[0_0_30px_rgba(56,226,248,0.12)]'
                      : 'border-slate-800/90 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider ${
                        isSelected ? 'text-cyan-300' : 'text-slate-400'
                      }`}
                    >
                      {step.badge}
                    </span>
                    {isSelected && (
                      <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_8px_#38e2f8]" />
                    )}
                  </div>
                  <h3 className="mt-1.5 text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {step.description}
                  </p>
                  {isSelected && (
                    <ul className="mt-4 space-y-2 border-t border-slate-800 pt-3.5">
                      {step.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs font-medium text-slate-200">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-300" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </button>
              )
            })}
          </div>

          {/* Visual Mock Preview Panel */}
          <div className="relative rounded-2xl border border-slate-700/70 bg-gradient-to-b from-slate-900 to-[#060c17] p-5 shadow-2xl sm:p-6">
            <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <Tv className="h-4 w-4 text-cyan-300" />
                <span>{activeStep.badge}</span>
              </div>
              <span className="rounded-full border border-slate-700 bg-slate-800/80 px-2.5 py-0.5 text-[11px] text-slate-300">
                10-foot UI
              </span>
            </div>

            {activeKey === 'discover' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 rounded-xl border border-cyan-400/40 bg-slate-950/90 px-3.5 py-2.5">
                  <Mic className="h-4 w-4 text-cyan-300" />
                  <span className="text-sm text-slate-200">“Sci-fi series in 4K”</span>
                  <span className="ml-auto rounded bg-cyan-400/15 px-2 py-0.5 text-[10px] font-semibold text-cyan-200">
                    Voice Search
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    { name: 'Season 1', ep: '10 episodes', focused: false },
                    { name: 'Season 2', ep: '8 episodes', focused: true },
                    { name: 'Specials', ep: '2 episodes', focused: false },
                  ].map((season) => (
                    <div
                      key={season.name}
                      className={`rounded-xl p-3 transition ${
                        season.focused
                          ? 'tv-focus-ring bg-gradient-to-br from-cyan-950/90 to-indigo-950/90'
                          : 'border border-slate-800 bg-slate-900/80'
                      }`}
                    >
                      <Film className="h-4 w-4 text-cyan-300" />
                      <div className="mt-2 text-xs font-bold text-white">{season.name}</div>
                      <div className="text-[11px] text-slate-400">{season.ep}</div>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">E4 · The Relay Signal</span>
                    <span className="text-cyan-300">Ready to select stream</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    Navigate episodes cleanly using D-pad up/down and bumpers for seasons.
                  </p>
                </div>
              </div>
            )}

            {activeKey === 'streams' && (
              <div className="space-y-3.5">
                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/80 p-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                      <Plug className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">Provider Sync Active</div>
                      <div className="text-xs text-slate-400">Add-ons synced from your profile</div>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                    Connected
                  </span>
                </div>

                <div className="space-y-2">
                  {[
                    { name: 'Direct 4K HDR Stream', source: 'Synced Add-on A', tag: 'Recommended', active: true },
                    { name: '1080p Surround Stream', source: 'Synced Add-on B', tag: 'Fast', active: false },
                    { name: 'Custom Server Feed', source: 'Manual Provider', tag: 'Configured', active: false },
                  ].map((stream) => (
                    <div
                      key={stream.name}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 ${
                        stream.active
                          ? 'tv-focus-ring bg-slate-900'
                          : 'border border-slate-800 bg-slate-900/50'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-semibold text-white">{stream.name}</div>
                        <div className="text-xs text-slate-400">{stream.source}</div>
                      </div>
                      <span
                        className={`rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                          stream.active
                            ? 'bg-cyan-300 text-slate-950'
                            : 'border border-slate-700 text-slate-300'
                        }`}
                      >
                        {stream.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeKey === 'playback' && (
              <div className="space-y-4">
                <div className="relative flex aspect-video flex-col justify-between overflow-hidden rounded-xl border border-slate-700/80 bg-gradient-to-tr from-slate-950 via-indigo-950/60 to-cyan-950/50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-black/50 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
                      Orbital Drift · S2 E4
                    </span>
                    <span className="rounded-md bg-cyan-400/20 px-2 py-1 text-[10px] font-bold text-cyan-200">
                      NATIVE PLAYER
                    </span>
                  </div>

                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-cyan-300 text-slate-950 shadow-[0_0_24px_rgba(56,226,248,0.5)]">
                    <Play className="h-5 w-5 fill-current" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-medium text-slate-200">
                      <span>34:18</span>
                      <span>52:00</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                      <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-cyan-300 to-indigo-400" />
                    </div>
                    <div className="flex items-center justify-between pt-1 text-[11px] text-slate-300">
                      <span className="inline-flex items-center gap-1">
                        <SlidersHorizontal className="h-3 w-3 text-cyan-300" /> Audio &amp; Subtitles
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Layers className="h-3 w-3 text-cyan-300" /> Progress Saved
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
