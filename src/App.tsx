import { useState } from 'react'
import {
  ArrowDown, ArrowRight, Check, ChevronDown, Clock, Copy, ExternalLink,
  Gamepad2, Lock, Mail, Mic, Monitor, Play, Plug, Search, Server,
} from 'lucide-react'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { BigScreenPreview } from './components/BigScreenPreview'
import { ExperienceShowcase } from './components/ExperienceShowcase'
import { ScreenshotGallery } from './components/ScreenshotGallery'
import type { AppScreenshot } from './data/screenshots'
import { MICROSOFT_STORE_URL, XBOX_GUIDE_URL } from './data/store'
import { Analytics } from '@vercel/analytics/react'

const DOCS_URL = 'https://github.com/lukeponga-dev/Open-Stream/wiki'
const TROUBLESHOOTING_URL = 'https://github.com/lukeponga-dev/Open-Stream/blob/master/docs/wiki/troubleshooting.md'
const SUPPORT_EMAIL = 'contact@kiwicloud.onmicrosoft.com'

const FAQS = [
  {
    q: 'Do I need a separate Open Stream account?',
    a: 'You can sign in with your existing Stremio account to sync supported add-ons and library information. If you need a Stremio account, the app’s sign-up option opens Stremio’s registration website.',
  },
  {
    q: 'Can I switch Stremio profiles or resume a title?',
    a: 'Supported profiles can be selected in Profile, with a PIN when required. Open Stream imports supported Stremio resume positions and saves newer playback progress locally for each profile. It does not yet upload local playback progress back to Stremio. Live profile switching and complete account synchronisation still need wider device testing.',
  },
  {
    q: 'Why can’t I find a stream for a title?',
    a: 'Stream results depend on your configured providers, your network connection, and supported playback formats. Try checking your provider settings or syncing your add-ons again from Profile.',
  },
  {
    q: 'The playback server cannot connect. What should I do?',
    a: 'Open Settings > Playback server. If you use a remote server, check that your device can reach its address, then select Use remote server to validate the connection. The default Kiwi Cloud server is a best-effort public service with limited bandwidth and no uptime guarantee; Xbox does not automatically test it at launch. You can configure your own trusted server or select Play on this device. A supported direct HTTP(S) source does not need the torrent server.',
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
    q: 'What if Open Stream is not available in the Microsoft Store?',
    a: 'Check the listing for availability in your region and on your device. On Xbox, search for Open Stream by Kiwi Cloud directly in the Microsoft Store. If the listing is unavailable, consult the project documentation for current installation options rather than installing an unsupported package.',
  },
  {
    q: 'Which devices and controls are supported?',
    a: 'Open Stream is built for Windows and Xbox with a 10-foot interface designed around controller D-pad focus navigation, keyboard input, and optional Windows speech recognition for voice search.',
  },
]

const FEATURES = [
  { icon: Gamepad2, title: 'Controller-first', body: 'Move through content with your D-pad, spatial focus highlights and familiar controls.' },
  { icon: Clock, title: 'Continue watching', body: 'Resume with supported imported Stremio positions and profile-specific local playback progress.' },
  { icon: Mic, title: 'Optional voice search', body: 'Find titles with built-in Windows speech recognition when enabled.' },
  { icon: Lock, title: 'Account & profiles', body: 'Sync supported account information, select a profile when available and protect session credentials with Windows Credential Locker.' },
]

const SETUP_STEPS = [
  { title: 'Install Open Stream', body: 'Open Microsoft Store on Windows or Xbox, search for Open Stream by Kiwi Cloud, then install if your device is supported and the app is available.', icon: Monitor },
  { title: 'Connect your providers', body: 'Open Profile to sign in with Stremio and sync supported add-ons and library information, or configure compatible providers manually.', icon: Plug },
  { title: 'Find a title and play', body: 'Browse your catalogues, choose a title or episode, then select an available authorised stream.', icon: Play },
]

const PLAYBACK_OPTIONS = [
  { icon: Play, title: 'Direct media', body: 'Open a compatible HTTP(S) media source directly in the native player.' },
  { icon: Server, title: 'Remote server', body: 'Test and activate a trusted compatible playback service reachable from your device. The default Kiwi Cloud service is best-effort; your own server is also supported.' },
  { icon: Monitor, title: 'On-device mode', body: 'Use the embedded engine for authorised torrent media where supported by your app version and hardware.' },
]

function StoreButton({ label = 'Get Open Stream' }: { label?: string }) {
  return (
    <a href={MICROSOFT_STORE_URL} className="store-button">
      <span className="store-symbol" aria-hidden="true"><i /><i /><i /><i /></span>
      <span>{label}</span>
      <ArrowRight size={18} aria-hidden="true" />
    </a>
  )
}

export function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [lightboxShot, setLightboxShot] = useState<AppScreenshot | null>(null)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      // Clipboard access may be unavailable. The address is also a direct link.
    }
  }

  return (
    <div className="site-shell min-h-screen flex flex-col">
      <Navbar currentPage="home" />

      <main id="main" className="flex-1">
        <section className="hero-section">
          <div className="site-container hero-layout">
            <div className="hero-copy">
              <div className="platform-label">
                <Monitor size={16} aria-hidden="true" />
                WINDOWS
                <span aria-hidden="true">/</span>
                <Gamepad2 size={17} aria-hidden="true" />
                XBOX
              </div>
              <h1>Your streams.<br /> <em>Your screen.</em></h1>
              <p className="hero-description">
                Discover movies and series, connect your favourite providers, and settle in. Open Stream brings your media to the big screen with an interface built for your controller.
              </p>
              <div className="hero-actions">
                <StoreButton />
                <a href="#setup" className="secondary-button">Installation guide <ArrowDown size={16} aria-hidden="true" /></a>
              </div>
              <p className="hero-note">Independent media client. Check Store availability for your device. Video content is supplied by the providers you configure.</p>
            </div>
            <div className="hero-preview">
              <div className="hero-ambient" aria-hidden="true" />
              <BigScreenPreview onOpenLightbox={setLightboxShot} />
            </div>
          </div>
          <div className="site-container hero-bottom">
            <div><span className="status-dot" /> Streams. One Place.</div>
            <a href="#features">Explore Open Stream <ArrowDown size={15} aria-hidden="true" /></a>
          </div>
        </section>

        <section id="features" className="site-section">
          <div className="site-container">
            <div className="section-heading">
              <span className="eyebrow">Features</span>
              <h2>Make yourself<br className="hidden sm:block" /> comfortable.</h2>
              <p>Everything you need to browse, connect providers and enjoy supported media from your couch.</p>
            </div>
            <div className="feature-primary-grid">
              <article className="feature-visual">
                <div className="feature-visual-text">
                  <Search className="feature-icon" aria-hidden="true" />
                  <h3>Find something to watch.</h3>
                  <p>Explore movie and TV catalogues, search for titles and browse available seasons and episodes.</p>
                </div>
                <img src="/images/screen-discover.jpg" alt="Open Stream catalogue discovery screen" loading="lazy" />
              </article>
              <article className="feature-visual">
                <div className="feature-visual-text">
                  <Plug className="feature-icon" aria-hidden="true" />
                  <h3>Bring your add-ons.</h3>
                  <p>Sync supported add-ons and library information with your Stremio account, or import compatible providers manually.</p>
                </div>
                <img src="/images/screen-addons.jpg" alt="Open Stream add-on manager" loading="lazy" />
              </article>
            </div>
            <div className="feature-secondary-grid">
              {FEATURES.map(({ icon: Icon, title, body }) => (
                <article className="feature-small" key={title}>
                  <Icon className="feature-icon" aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
            <p className="section-note">Feature availability and behaviour depend on your app version and device.</p>
          </div>
        </section>

        <ExperienceShowcase onOpenLightbox={setLightboxShot} />
        <ScreenshotGallery lightboxShot={lightboxShot} onSelectShot={setLightboxShot} />

        <section id="setup" className="site-section setup-section">
          <div className="site-container">
            <div className="setup-panel">
              <div className="setup-intro">
                <div className="eyebrow">Installation</div>
                <h2>Ready when<br /> you are.</h2>
                <p>Get Open Stream by Kiwi Cloud from the Microsoft Store. Check the listing for device support and availability before installing.</p>
                <StoreButton label="View on Microsoft Store" />
                {/* The dedicated Xbox guide uses the same canonical Store destination. */}
                <a href={XBOX_GUIDE_URL} className="text-link mt-4">Xbox installation guide <ExternalLink size={15} aria-hidden="true" /></a>
              </div>
              <ol className="setup-steps">
                {SETUP_STEPS.map(({ title, body, icon: Icon }, index) => (
                  <li key={title}>
                    <div className="setup-step-icon"><Icon size={23} aria-hidden="true" /></div>
                    <div>
                      <span className="step-index">STEP {index + 1}</span>
                      <h3>{title}</h3>
                      <p>{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="playback" className="site-section playback-section">
          <div className="site-container">
            <div className="section-heading">
              <span className="eyebrow">Playback</span>
              <h2>Three ways to play.</h2>
              <p>Configure torrent playback in Settings &gt; Playback server. Supported direct media can play without a torrent server.</p>
            </div>
            <div className="playback-grid">
              {PLAYBACK_OPTIONS.map(({ icon: Icon, title, body }) => (
                <article key={title}>
                  <Icon className="feature-icon" aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
            <aside className="verification-note">
              <div>
                <h3>Project verification status</h3>
                <p>The project records six passing regression harnesses on 22 December 2026. The owner subsequently confirmed physical Xbox playback, live audio and subtitle compatibility, and signed Release Native AOT package testing. These results do not establish full compatibility; the latest release candidate and Microsoft Store certification and availability still need confirmation.</p>
              </div>
              <a href="https://github.com/lukeponga-dev/Open-Stream/blob/master/docs/wiki/testing.md" className="text-link">Read the verification record <ExternalLink size={15} aria-hidden="true" /></a>
            </aside>
          </div>
        </section>

        <section id="support" className="site-section support-section">
          <div className="site-container support-layout">
            <div className="section-heading">
              <span className="eyebrow">Support</span>
              <h2>We're here<br /> to help.</h2>
              <p>Find answers about setup and playback. For further help, include your device, app version and error message, keeping account credentials and private provider URLs out of your message.</p>
              <a className="text-link support-email" href={`mailto:${SUPPORT_EMAIL}?subject=Open%20Stream%20support`}><Mail size={16} aria-hidden="true" /> {SUPPORT_EMAIL}</a>
              <button type="button" className="text-link copy-email" onClick={handleCopyEmail}>
                {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
                {copiedEmail ? 'Copied email' : 'Copy support email'}
              </button>
              <div className="support-links">
                <a href={DOCS_URL} className="text-link">Documentation <ExternalLink size={15} aria-hidden="true" /></a>
                <a href={TROUBLESHOOTING_URL} className="text-link">Troubleshooting guide <ExternalLink size={15} aria-hidden="true" /></a>
                <a href={XBOX_GUIDE_URL} className="text-link">Xbox guide <ExternalLink size={15} aria-hidden="true" /></a>
              </div>
            </div>
            <div className="faq-list">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index
                return (
                  <div key={faq.q} className="faq-item">
                    <button type="button" aria-expanded={isOpen} aria-controls={`faq-answer-${index}`} onClick={() => setOpenFaq(isOpen ? null : index)}>
                      {faq.q}
                      <ChevronDown size={20} className={isOpen ? 'rotate-180' : ''} aria-hidden="true" />
                    </button>
                    <p id={`faq-answer-${index}`} hidden={!isOpen}>{faq.a}</p>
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
