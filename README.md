# Nocturne

I built Nocturne as a production-studio concept where the work and moving image carry most of the interface. The surrounding UI stays restrained so the films stay dominant.

Nocturne presents commercial film, documentary, motion, animation, podcast/studio production, outdoor creative and editorial media as a coherent studio site — not a motion demo and not a generic agency template.

## Stack

- React + Vite
- React Router
- GSAP + ScrollTrigger
- Tailwind CSS v4
- Browser-native video/image APIs

No Framer Motion, Anime.js, or WebGL.

## Design direction

Dark neutral field (`#080808`) with ivory type (`#F2EFE7`) and a single accent (`#F05236`). Footage supplies most of the color. Typography uses Instrument Sans for display/body and IBM Plex Mono for small metadata only.

Layout uses fluid gutters and type scales aimed at both phone and 4K composition — text stays readable; media can go full-bleed.

## Routes

| Route | Purpose |
|---|---|
| `/` | Home |
| `/work` | Selected work index |
| `/work/:slug` | Case study |
| `/services` | Capabilities |
| `/studio` | Podcast / studio production |
| `/outdoor` | Billboard / outdoor concepts |
| `/media` | Editorial archive |
| `/about` | Studio note |
| `/contact` | Project inquiry |

## Media strategy

Licensed stock masters live under `public/media/`. Hero footage is native UHD (4096×2160), with WebM/MP4 derivatives for 2160 / 1440 / 1080 / mobile. Project previews are short muted loops. Posters use AVIF + WebP.

Sources and license checks are recorded in `docs/ASSET_SOURCES.md`. Runtime does not hotlink stock CDNs.

`OptimizedVideo` picks sources by viewport/DPR, pauses offscreen and when the document is hidden, and falls back to poster on failure or reduced motion.

## Motion decisions

Five signature moments:

1. Hero media + typography reveal
2. Work hover video preview (fine pointer)
3. Work → project media transition
4. One fullscreen scroll-media sequence (studio statement)
5. Next project / contact-to-footer wordmark transition

Pointer coordinates stay outside React state because they update continuously. The visual follower is handled directly by GSAP instead. Custom pointer only activates after fine-pointer detection and successful mount (`html.pointer-ready`).

## Responsive approach

- Mobile: no custom pointer, no hover preview, visible posters, lighter video sources
- Desktop: editorial work index + preview follower with viewport collision clamping
- Large / 4K: display type and preview scale up; body type grows modestly; media stays wide

## Accessibility

Semantic landmarks, real links/buttons, keyboard-reachable navigation and form controls, focus-visible styling, reduced-motion simplifications, labeled form fields with inline errors, Escape closes the mobile menu.

## Content architecture

Structured local data in `src/data/` (`projects.js`, `services.js`, `media.js`) so UI can later consume a Laravel/PHP CMS API without rewriting components. There is no fake backend in this repo.

The contact form validates in the browser and shows an honest demo success state — it does not pretend a server delivered the message.

## Local setup

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Checks

```bash
npm run lint
npm run test:smoke
```

Smoke tests expect a production preview on `127.0.0.1:4173` (Playwright starts it automatically).

## Future API

Project, service and media objects are already shaped for a later `GET /api/projects` (or CMS) swap. Keep the frontend data contracts stable; add Laravel separately when needed.
