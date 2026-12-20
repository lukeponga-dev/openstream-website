import { useState } from 'react'
import {
  Check,
  ChevronDown,
  Clock,
  Copy,
  ExternalLink,
  Gamepad2,
  Lock,
  Mail,
  Mic,
  Monitor,
  Server,
  Play,
  Plug,
  Sparkles,
  Tv,
} from 'lucide-react'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { BigScreenPreview } from './components/BigScreenPreview'
import { ExperienceShowcase } from './components/ExperienceShowcase'
import { ScreenshotGallery } from './components/ScreenshotGallery'
import type { AppScreenshot } from './data/screenshots'
import { MICROSOFT_STORE_URL } from './data/store'
import { Analytics } from '@vercel/analytics/react'

// Keep public help aligned with the app repository documentation.
const DOCS_URL = 'https://github.com/lukeponga-dev/Open-Stream/wiki'
const TROUBLESHOOTING_URL = 'https://github.com/lukeponga-dev/Open-Stream/blob/master/docs/wiki/troubleshooting.md'

const FAQS = [
  {
    q: 'Do I need a separate Open Stream account?',
    a: 'You can sign in with your existing Stremio account to sync your configured add-ons. If you need a Stremio account, the app’s sign-up option opens Stremio’s registration website.',
  },
  {
    q: 'Why can’t I find a stream for a title?',
    a: 'Stream results depend on your configured providers, your network connection, and supported playback formats. Try checking your provider settings or syncing your add-ons again from Profile.',
  },
  {
    q: 'The playback server cannot connect. What should I do?',
    a: 'Open Settings > Playback server. If you use a remote server, check that your device can reach its address, then select Use remote server to validate the connection. The default server may require access to a private network; Xbox does not automatically test it at launch. A supported direct HTTP(S) source does not need the torrent server.',
  },
  {
    q: 'Why does a stream buffer and then fail?',
    a: 'Check the preparation stage and error shown by the player. The source may be unavailable, too slow for its bitrate, or use an unsupported format. Retry a different authorised source and check your network, server connection or available local storage as appropriate.',
  },
  {
    q: 'Does Open Stream host or store video content?',
    a: 'No. Open Stream does not host media. It discovers and plays streams from compatible providers that you configure. Always ensure you only access content you are authorised to view.',
  },
  {
    q: 'Is Open Stream part of Stremio?',
    a: 'No. Open Stream is published by Kiwi Cloud in New Zealand, independently developed, and is not affiliated with or endorsed by Stremio.',
  },
  {
    q: 'Which devices and controls are supported?',
    a: 'Open Stream is built for Windows and Xbox with a 10-foot interface designed around controller D-pad focus navigation, keyboard input, and optional Windows speech recognition for voice search.',
  },
]

export function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [lightboxShot, setLightboxShot] = useState<AppScreenshot | null>(null)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('contact@kiwicloud.onmicrosoft.com')
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentPage="home" />

      <main id="main" className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden border-b border-slate-800/80 py-14 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
            <div>
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-200">
                <span className="inline-flex items-center gap-1.5">
                  <Monitor className="h-3.5 w-3.5 text-cyan-300" />
                  Windows &amp; Xbox
                </span>
                <span className="text-cyan-400/50">•</span>
                <span className="inline-flex items-center gap-1.5">
                  <Gamepad2 className="h-3.5 w-3.5 text-cyan-300" />
                  Controller Ready
                </span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.05]">
                Entertainment for the{' '}
                <span className="text-gradient">big screen.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Browse movies and TV, discover streams from your configured providers, and watch supported media on your big screen.{' '}
                <strong className="font-semibold text-white">Open Stream</strong> is a dedicated media client built for your controller and living room.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={MICROSOFT_STORE_URL}
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_0_25px_rgba(56,226,248,0.25)] transition hover:bg-cyan-200 no-underline"
                >
                  View on Microsoft Store
                  <ExternalLink aria-hidden="true" className="h-4 w-4" />
                </a>
                <a
                  href="#setup"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/60 hover:bg-slate-800 no-underline"
                >
                  Installation guide
                </a>
              </div>

              <p className="mt-6 max-w-lg text-xs leading-relaxed text-slate-400">
                Open Stream is an independent media client, not a streaming subscription. It does not host or supply video content.
              </p>
            </div>

            <BigScreenPreview onOpenLightbox={setLightboxShot} />
          </div>
        </section>

        {/* SETUP & AVAILABILITY SECTION */}
        <section id="setup" className="py-20 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
                Set up &amp; Availability
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Up and running in three steps.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                On Xbox or Windows, open the Microsoft Store and find Open Stream by Kiwi Cloud, or follow the listing below. Check the supported devices and availability before installing.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={MICROSOFT_STORE_URL}
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-200 no-underline"
                >
                  View on Microsoft Store
                  <ExternalLink aria-hidden="true" className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/60 hover:text-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      Copied email
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-slate-400" />
                      Copy support email
                    </>
                  )}
                </button>
              </div>
            </div>

            <ol className="space-y-4">
              {[
                {
                  step: '1',
                  title: 'Install and open the app',
                  body: 'Open the Microsoft Store listing, install on a supported device if available, then launch Open Stream and head to Profile.',
                },
                {
                  step: '2',
                  title: 'Connect your providers',
                  body: 'Sign in with your Stremio account to sync your add-ons automatically, or configure compatible providers manually.',
                },
                {
                  step: '3',
                  title: 'Choose a title & play',
                  body: 'Browse or search for a title, select an episode if needed, and choose an available authorised stream. See the playback options below if you need to configure a server.',
                },
              ].map((item) => (
                <li
                  key={item.step}
                  className="flex gap-4 rounded-2xl border border-slate-800 bg-slate-900/65 p-5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-400/15 text-sm font-bold text-cyan-300">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* BENTO FEATURES SECTION */}
        <section id="features" className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
                Features
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                From discovery to playback without leaving the couch.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Catalogue browsing, account and add-on syncing, saved progress, and native playback designed for Windows and Xbox. Availability and behaviour depend on your installed version and device.
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {/* Feature 1 */}
              <article className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900/90 to-slate-950/90 p-6 transition hover:border-cyan-500/40">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-white">Find something to watch</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Browse movie and TV catalogues, search for titles, and select available seasons and episodes from the details view.
                  </p>
                </div>
                <div className="mt-6 grid grid-cols-4 gap-2 pt-2" aria-hidden="true">
                  <div className="h-12 rounded-lg bg-gradient-to-br from-cyan-800/70 to-indigo-900/70" />
                  <div className="h-12 rounded-lg bg-gradient-to-br from-violet-800/70 to-slate-900" />
                  <div className="h-12 rounded-lg bg-gradient-to-br from-sky-800/70 to-indigo-950" />
                  <div className="h-9 self-end rounded-lg bg-gradient-to-br from-slate-700/70 to-slate-900" />
                </div>
              </article>

              {/* Feature 2 */}
              <article className="rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900/90 to-slate-950/90 p-6 transition hover:border-cyan-500/40">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                  <Plug className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">Bring your add-ons</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Sign in with your existing Stremio account to sync your configured add-ons, or set up compatible providers manually.
                </p>
              </article>

              {/* Feature 3 */}
              <article className="rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900/90 to-slate-950/90 p-6 transition hover:border-cyan-500/40">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                  <Clock className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">Pick up where you left off</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Native media playback paired with Continue Watching keeps your viewing progress ready whenever you return.
                </p>
              </article>

              {/* Feature 4 */}
              <article className="rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900/90 to-slate-950/90 p-6 transition hover:border-cyan-500/40">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-400/10 text-indigo-300">
                  <Mic className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">Optional voice search</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Find titles faster without typing on an on-screen keyboard using built-in Windows speech recognition when enabled.
                </p>
              </article>

              {/* Feature 5 */}
              <article className="rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900/90 to-slate-950/90 p-6 transition hover:border-cyan-500/40">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-400/10 text-indigo-300">
                  <Lock className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">OS-level credential storage</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Session credentials are stored with Windows Credential Locker where available, while preferences stay locally on your device.
                </p>
              </article>

              {/* Feature 6: Wide Controller Card */}
              <article className="rounded-2xl border border-cyan-500/25 bg-gradient-to-r from-slate-900 via-[#0d1d36] to-indigo-950/60 p-6 md:col-span-2 lg:col-span-1">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-400/15 text-cyan-300">
                  <Tv className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">Navigate with a controller</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Navigate horizontal content rows using controller-friendly spatial focus highlights and clear visual feedback.
                </p>
                <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl border border-slate-700/80 bg-slate-950/70 px-2 py-2.5">
                    <div className="text-xs font-bold text-white">Rows</div>
                    <div className="text-[11px] text-slate-400">Move across</div>
                  </div>
                  <div className="rounded-xl border border-slate-700/80 bg-slate-950/70 px-2 py-2.5">
                    <div className="text-xs font-bold text-cyan-300">Focus</div>
                    <div className="text-[11px] text-slate-400">Clear ring</div>
                  </div>
                  <div className="rounded-xl border border-slate-700/80 bg-slate-950/70 px-2 py-2.5">
                    <div className="text-xs font-bold text-white">Couch</div>
                    <div className="text-[11px] text-slate-400">D-pad first</div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* INTERACTIVE EXPERIENCE WALKTHROUGH */}
        <ExperienceShowcase onOpenLightbox={setLightboxShot} />

        {/* SCREENSHOTS GALLERY */}
        <ScreenshotGallery lightboxShot={lightboxShot} onSelectShot={setLightboxShot} />

        {/* Playback modes are documented in the app repository, not guaranteed on every device. */}
        <section id="playback" className="border-t border-slate-800/80 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Playback options</h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
              Open Settings &gt; Playback server to configure torrent playback. Supported direct media does not require a torrent server.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                { icon: Play, title: 'Direct media', body: 'Open a compatible HTTP(S) media source directly in the native player.' },
                { icon: Server, title: 'Remote server', body: 'Use remote server to test and activate a trusted compatible playback service reachable from your device.' },
                { icon: Monitor, title: 'On-device mode', body: 'Play on this device uses the embedded engine for authorised torrent media. Availability depends on your app version and hardware.' },
              ].map(({ icon: Icon, title, body }) => (
                <article key={title} className="rounded-2xl border border-slate-800 bg-slate-900/65 p-6">
                  <Icon aria-hidden="true" className="h-6 w-6 text-cyan-300" />
                  <h3 className="mt-4 text-lg font-bold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{body}</p>
                </article>
              ))}
            </div>
            <aside className="mt-6 rounded-2xl border border-slate-700 bg-slate-900/60 p-5 sm:p-6">
              <h3 className="font-semibold text-white">Project verification status</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                The current app repository reports a passing Windows x64 compile check and managed regression checks on 20 December 2026. Physical Xbox playback and current Microsoft Store certification still require verification. Screenshots show the app interface, not a guarantee that every provider or format will play.
              </p>
              <a href="https://github.com/lukeponga-dev/Open-Stream/blob/master/docs/wiki/testing.md" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200">
                Read the verification record <ExternalLink aria-hidden="true" className="h-4 w-4" />
              </a>
            </aside>
          </div>
        </section>

        {/* SUPPORT & FAQ SECTION */}
        <section id="support" className="border-t border-slate-800/80 bg-[#071020]/50 py-20 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
                Support
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Common questions
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Find help for installation, account setup and playback. If an issue persists, contact Kiwi Cloud with your device, app version and error message. Do not include account credentials or private provider URLs.
              </p>
              <a
                href="mailto:contact@kiwicloud.onmicrosoft.com?subject=Open%20Stream%20support"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200"
              >
                <Mail className="h-4 w-4" />
                contact@kiwicloud.onmicrosoft.com
              </a>
              <div className="mt-5 flex flex-col items-start gap-3">
                <a href={DOCS_URL} className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200">Documentation <ExternalLink aria-hidden="true" className="h-4 w-4" /></a>
                <a href={TROUBLESHOOTING_URL} className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200">Troubleshooting guide <ExternalLink aria-hidden="true" className="h-4 w-4" /></a>
              </div>
            </div>

            <div className="divide-y divide-slate-800 rounded-2xl border border-slate-800 bg-slate-900/60 px-6">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index
                return (
                  <div key={faq.q} className="py-1">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold text-white transition hover:text-cyan-200"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-cyan-300 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
                          }`}
                      />
                    </button>
                    <p id={`faq-answer-${index}`} hidden={!isOpen} className="pb-5 text-sm leading-relaxed text-slate-300">
                      {faq.a}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer currentPage="home" />
      <Analytics />
    </div>
  )
}

export default App
