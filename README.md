# Open Stream Website

The official marketing website and privacy policy for **Open Stream** — a controller-friendly Windows and Xbox media client by **Kiwi Cloud**.

## Tech Stack

- **Framework:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite 7](https://vite.dev/) (multi-page build)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Package Manager:** [pnpm](https://pnpm.io/)

## Features & Pages

- **Landing Page (`/` — `index.html`)**:
  - Hero & big-screen preview (`BigScreenPreview`)
  - Feature highlights grid (discovery, add-on syncing, Continue Watching, optional Windows voice search, Windows Credential Locker storage, controller-first navigation)
  - Interactive experience walkthrough (`ExperienceShowcase`)
  - Filterable screenshot gallery with lightbox (`ScreenshotGallery`)
  - Prominent installation guide, documented playback modes, verification status, troubleshooting links & FAQ accordion
- **Privacy Policy (`/privacy/` — `privacy/index.html`)**:
  - Dedicated privacy policy page rendered via `PrivacyApp`

## Project Structure

```text
openstream-website/
├── index.html                    # Main landing page entry
├── privacy/
│   └── index.html                # Privacy policy page entry
├── public/
│   ├── openstream.png            # App icon / Open Graph image
│   └── images/                   # App screenshots used in showcase & gallery
├── src/
│   ├── main.tsx                  # Landing page mount
│   ├── App.tsx                   # Landing page layout & sections
│   ├── privacy.tsx               # Privacy page mount
│   ├── PrivacyApp.tsx            # Privacy policy content
│   ├── index.css                 # Tailwind CSS & custom theme styles
│   ├── components/
│   │   ├── BigScreenPreview.tsx
│   │   ├── ExperienceShowcase.tsx
│   │   ├── Footer.tsx
│   │   ├── Navbar.tsx
│   │   └── ScreenshotGallery.tsx
│   └── data/
│       └── screenshots.ts        # Screenshot metadata & categories
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- [pnpm](https://pnpm.io/)

### Installation

```bash
pnpm install
```

### Development

Start the local Vite dev server:

```bash
pnpm dev
```

### Build & Preview

Type-check and build the multi-page production bundle (`dist/`):

```bash
pnpm build
```

Preview the production build locally:

```bash
pnpm preview
```

## Contact

- **Publisher:** Kiwi Cloud (New Zealand)
- **Email:** [contact@kiwicloud.onmicrosoft.com](mailto:contact@kiwicloud.onmicrosoft.com)

> Open Stream is an independent Windows & Xbox media client and is not affiliated with or endorsed by Stremio.
