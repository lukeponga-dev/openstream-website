import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Analytics } from '@vercel/analytics/react'

const SECTIONS = [
  { id: 'information-we-process', label: 'Information we process' },
  { id: 'authentication', label: 'Authentication' },
  { id: 'purposes', label: 'Purposes' },
  { id: 'default-streaming-server', label: 'Default streaming server' },
  { id: 'third-party-services', label: 'Third-party services' },
  { id: 'voice-search', label: 'Voice search' },
  { id: 'storage-and-security', label: 'Storage and security' },
  { id: 'retention-and-deletion', label: 'Retention and deletion' },
  { id: 'privacy-rights', label: 'Privacy rights' },
  { id: 'children', label: 'Children' },
  { id: 'third-party-privacy-information', label: 'Third-party privacy information' },
  { id: 'changes', label: 'Changes' },
  { id: 'contact', label: 'Contact' },
]

export function PrivacyApp() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentPage="privacy" />

      <main id="main" className="flex-1">
        <div className="border-b border-[var(--site-border)] privacy-hero py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-300">
              Kiwi Cloud · New Zealand
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[var(--site-heading)] sm:text-5xl">
              Privacy policy
            </h1>
            <p className="mt-3 text-sm text-slate-300">
              Effective date{' '}
              <time dateTime="2026-12-25" className="font-semibold text-[var(--site-heading)]">
                25 December 2026
              </time>
            </p>
          </div>
        </div>

        <div className="mx-auto grid max-w-6xl items-start gap-8 px-5 py-10 sm:px-6 md:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12 lg:py-14">
          <nav
            aria-labelledby="policy-index-title"
            className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5 md:sticky md:top-24 md:max-h-[calc(100vh-7rem)] md:overflow-y-auto"
          >
            <h2 id="policy-index-title" className="text-sm font-bold uppercase tracking-wider text-[var(--site-heading)]">
              On this page
            </h2>
            <ul className="mt-3 grid grid-cols-1 gap-1 sm:grid-cols-2 md:grid-cols-1">
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block rounded-lg px-2.5 py-1.5 text-sm text-slate-300 transition hover:bg-slate-800 hover:text-violet-200 no-underline"
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <article className="space-y-8 rounded-2xl border border-slate-800 bg-slate-900/65 p-6 sm:p-10">
            <section id="information-we-process" className="scroll-mt-24">
              <h2 className="text-xl font-bold text-[var(--site-heading)] sm:text-2xl">Information we process</h2>
              <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-slate-300 sm:text-base">
                Open Stream is an independent Windows and Xbox media client, not affiliated with or endorsed by Stremio. Depending on the features used, the app may process account email, identifiers, profile information, authentication credentials, session tokens, add-on configurations, searches, content selections, viewing progress, library information, preferences, server addresses and technical diagnostics.
              </p>
            </section>

            <section id="authentication" className="scroll-mt-24 border-t border-slate-800 pt-7">
              <h2 className="text-xl font-bold text-[var(--site-heading)] sm:text-2xl">Authentication</h2>
              <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-slate-300 sm:text-base">
                Email and password credentials are transmitted to Stremio for authentication. Profile PINs are transmitted only to Stremio for profile authentication and are not stored by Open Stream. Returned active-profile and main-account session credentials are stored using Windows Credential Locker where available. Facebook authentication and account registration use external Stremio web pages. Facebook passwords are not entered directly into Open Stream. Stremio and Facebook govern their own account processing.
              </p>
            </section>

            <section id="purposes" className="scroll-mt-24 border-t border-slate-800 pt-7">
              <h2 className="text-xl font-bold text-[var(--site-heading)] sm:text-2xl">Purposes</h2>
              <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-slate-300 sm:text-base">
                Information is used for authentication, session restoration, add-on synchronisation, content discovery, search, playback, viewing progress, preferences, troubleshooting and support.
              </p>
            </section>

            {/* Mirrors the default-server disclosure in the app repository's privacy policy. */}
            <section id="default-streaming-server" className="scroll-mt-24 border-t border-slate-800 pt-7">
              <h2 className="text-xl font-bold text-[var(--site-heading)] sm:text-2xl">Default streaming server</h2>
              <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-slate-300 sm:text-base">
                Fresh installations are configured to use a public streaming server operated by Kiwi Cloud for remote torrent playback. When this server is used, it receives your IP address, the torrent info hashes and file selections you request, and connection information necessary to prepare and deliver the stream; torrent peers also see the server's address. The server is a small self-hosted machine provided free on a best-effort basis, with limited bandwidth and no availability guarantee. You can avoid it entirely by choosing on-device playback or configuring your own streaming server in Settings, in which case Kiwi Cloud's server receives nothing.
              </p>
            </section>

            <section id="third-party-services" className="scroll-mt-24 border-t border-slate-800 pt-7">
              <h2 className="text-xl font-bold text-[var(--site-heading)] sm:text-2xl">Third-party services</h2>
              <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-slate-300 sm:text-base">
                Configured add-ons, streaming servers and authentication providers may receive IP addresses, search queries, content identifiers, streaming requests and connection information necessary to provide their services. These providers operate independently and may process information outside New Zealand. Their own privacy practices apply. Information may also be disclosed where required by law.
              </p>
            </section>

            <section id="voice-search" className="scroll-mt-24 border-t border-slate-800 pt-7">
              <h2 className="text-xl font-bold text-[var(--site-heading)] sm:text-2xl">Voice search</h2>
              <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-slate-300 sm:text-base">
                When enabled, voice search may access the microphone through Windows speech recognition. Microsoft may process voice input according to its privacy practices. Microphone permissions can be managed in device settings.
              </p>
            </section>

            <section id="storage-and-security" className="scroll-mt-24 border-t border-slate-800 pt-7">
              <h2 className="text-xl font-bold text-[var(--site-heading)] sm:text-2xl">Storage and security</h2>
              <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-slate-300 sm:text-base">
                Preferences, cached profile information, viewing progress and diagnostics may be stored locally. Signed-in account sync downloads Stremio resume positions into a profile-specific local cache; Open Stream does not yet upload device playback progress to Stremio. Supported operating system credential storage is used for session credentials where available. Kiwi Cloud aims to apply reasonable safeguards; no storage or transmission method guarantees absolute security.
              </p>
            </section>

            <section id="retention-and-deletion" className="scroll-mt-24 border-t border-slate-800 pt-7">
              <h2 className="text-xl font-bold text-[var(--site-heading)] sm:text-2xl">Retention and deletion</h2>
              <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-slate-300 sm:text-base">
                Local information may remain until removed or replaced. Users can sign out, remove add-ons, clear application data through supported device settings or uninstall the app. Uninstalling does not delete information held by third parties. Stremio account deletion must be managed through Stremio. Kiwi Cloud aims to retain information under its control only as long as reasonably necessary or legally required.
              </p>
            </section>

            <section id="privacy-rights" className="scroll-mt-24 border-t border-slate-800 pt-7">
              <h2 className="text-xl font-bold text-[var(--site-heading)] sm:text-2xl">Privacy rights</h2>
              <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-slate-300 sm:text-base">
                Under applicable law, including the New Zealand Privacy Act 2020, users may request access to or correction of personal information, and deletion or withdrawal of consent where applicable. Requests about information held by independent providers should be directed to those providers.
              </p>
            </section>

            <section id="children" className="scroll-mt-24 border-t border-slate-800 pt-7">
              <h2 className="text-xl font-bold text-[var(--site-heading)] sm:text-2xl">Children</h2>
              <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-slate-300 sm:text-base">
                The app is not specifically directed at children. Parents and guardians should supervise use of the app and third-party services.
              </p>
            </section>

            <section id="third-party-privacy-information" className="scroll-mt-24 border-t border-slate-800 pt-7">
              <h2 className="text-xl font-bold text-[var(--site-heading)] sm:text-2xl">Third-party privacy information</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-violet-300 sm:text-base">
                <li>
                  <a href="https://www.stremio.com/" className="hover:text-violet-200">
                    Stremio
                  </a>
                </li>
                <li>
                  <a href="https://privacy.microsoft.com/" className="hover:text-violet-200">
                    Microsoft
                  </a>
                </li>
                <li>
                  <a href="https://www.facebook.com/privacy/policy/" className="hover:text-violet-200">
                    Facebook
                  </a>
                </li>
              </ul>
            </section>

            <section id="changes" className="scroll-mt-24 border-t border-slate-800 pt-7">
              <h2 className="text-xl font-bold text-[var(--site-heading)] sm:text-2xl">Changes</h2>
              <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-slate-300 sm:text-base">
                This policy may be updated as functionality, privacy practices or legal requirements change.
              </p>
            </section>

            <section id="contact" className="scroll-mt-24 border-t border-slate-800 pt-7">
              <h2 className="text-xl font-bold text-[var(--site-heading)] sm:text-2xl">Contact</h2>
              <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-slate-300 sm:text-base">
                For privacy enquiries, requests or complaints, contact Kiwi Cloud at{' '}
                <a
                  href="mailto:contact@kiwicloud.onmicrosoft.com"
                  className="text-violet-300 hover:text-violet-200"
                >
                  contact@kiwicloud.onmicrosoft.com
                </a>
                . New Zealand users may also contact the{' '}
                <a
                  href="https://www.privacy.org.nz/"
                  className="text-violet-300 hover:text-violet-200"
                >
                  Office of the Privacy Commissioner
                </a>
                .
              </p>
            </section>
          </article>
        </div>
      </main>

      <Footer currentPage="privacy" />
      <Analytics />
    </div>
  )
}

export default PrivacyApp
