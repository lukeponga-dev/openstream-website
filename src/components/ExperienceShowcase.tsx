import { useState } from 'react'
import { CheckCircle2, Expand, Tv } from 'lucide-react'
import { APP_SCREENSHOTS, type AppScreenshot } from '../data/screenshots'

type StepKey = 'discover' | 'streams' | 'playback'

interface ShowcaseStep {
  key: StepKey
  badge: string
  title: string
  description: string
  highlights: string[]
  screenshotId: string
}

const STEPS: ShowcaseStep[] = [
  {
    key: 'discover',
    badge: '01 · Discover',
    title: 'Browse catalogues & search titles',
    description:
      'Explore movies and TV series in crisp horizontal rows and grids built for 10-foot viewing. Search by keyboard, controller, or optional Windows voice search.',
    highlights: [
      'Featured billboard and Discover poster rows',
      'Built-in search bar & Popular movies/series grids',
      'Local library for saving titles on your device',
    ],
    screenshotId: 'discover',
  },
  {
    key: 'streams',
    badge: '02 · Providers & Streams',
    title: 'Sync Stremio add-ons & pick streams',
    description:
      'Manage installed providers, import manifests, or sign in with your Stremio account to sync your add-ons—then pick any quality or format right from the title details view.',
    highlights: [
      'Automatic add-on sync or manual manifest import',
      'Direct & server-backed stream options side by side',
      'Credentials stored via Windows Credential Locker',
    ],
    screenshotId: 'details',
  },
  {
    key: 'playback',
    badge: '03 · Playback',
    title: 'Native playback with controller HUD',
    description:
      'Launch into full-screen playback with a clean controller overlay for audio tracks, subtitles, playback speed, and quick return to stream sources.',
    highlights: [
      'Clean full-screen player with seek & status HUD',
      'Y button shortcut for Audio / Subtitles / Speed',
      'Automatic Continue Watching progress tracking',
    ],
    screenshotId: 'player',
  },
]

interface ExperienceShowcaseProps {
  onOpenLightbox?: (shot: AppScreenshot) => void
}

export function ExperienceShowcase({ onOpenLightbox }: ExperienceShowcaseProps) {
  const [activeKey, setActiveKey] = useState<StepKey>('discover')
  const activeStep = STEPS.find((s) => s.key === activeKey) ?? STEPS[0]
  const activeShot =
    APP_SCREENSHOTS.find((s) => s.id === activeStep.screenshotId) ?? APP_SCREENSHOTS[0]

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

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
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
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs font-medium text-slate-200"
                        >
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

          {/* Real App Screenshot Preview */}
          <div className="relative rounded-2xl border border-slate-700/70 bg-gradient-to-b from-slate-900 to-[#060c17] p-4 shadow-2xl sm:p-5">
            <div className="mb-3.5 flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <Tv className="h-4 w-4 text-cyan-300" />
                <span>{activeStep.badge}</span>
              </div>
              {onOpenLightbox && (
                <button
                  type="button"
                  onClick={() => onOpenLightbox(activeShot)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-[11px] font-medium text-slate-200 transition hover:border-cyan-400/60 hover:text-white"
                >
                  <Expand className="h-3 w-3 text-cyan-300" />
                  Full view
                </button>
              )}
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#050b16]">
              <img
                src={activeShot.src}
                alt={`Open Stream — ${activeShot.title}`}
                className="aspect-video w-full object-cover object-top"
              />
            </div>

            <div className="mt-3 flex items-center justify-between gap-4 px-1">
              <div>
                <div className="text-sm font-bold text-white">{activeShot.title}</div>
                <p className="text-xs text-slate-400">{activeShot.caption}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
