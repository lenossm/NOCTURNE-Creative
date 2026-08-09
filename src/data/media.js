export const mediaStories = [
  {
    id: 'cut-room-notes',
    slug: 'cut-room-notes',
    title: 'Notes from the Cut Room',
    category: 'Studio Notes',
    date: '2026-06-12',
    excerpt: 'How a quiet night suite shapes pacing decisions before anyone sees a first assembly.',
    image: '/media/editorial/cut-room.webp',
    imageAvif: '/media/editorial/cut-room.avif',
    featured: true,
  },
  {
    id: 'portrait-after-take',
    slug: 'portrait-after-take',
    title: 'Portrait After the Take',
    category: 'Interview',
    date: '2026-05-28',
    excerpt: 'Faces soften when record stops. That is often the better frame.',
    image: '/media/editorial/noir-portrait.webp',
    imageAvif: '/media/editorial/noir-portrait.avif',
    featured: true,
  },
  {
    id: 'harbor-grid',
    slug: 'harbor-grid',
    title: 'Harbor Grid at Night',
    category: 'Film',
    date: '2026-04-18',
    excerpt: 'City light as outdoor media language — distance, density and readable silhouette.',
    image: '/media/editorial/harbor-grid.webp',
    imageAvif: '/media/editorial/harbor-grid.avif',
    featured: true,
  },
  {
    id: 'stage-spotlight',
    slug: 'stage-spotlight',
    title: 'Stage Spotlight Discipline',
    category: 'Behind the Scenes',
    date: '2026-03-09',
    excerpt: 'One hard source. Everything else is restraint.',
    image: '/media/editorial/stage-spotlight.webp',
    imageAvif: '/media/editorial/stage-spotlight.avif',
    featured: false,
  },
  {
    id: 'studio-presence',
    slug: 'studio-presence',
    title: 'Studio Presence',
    category: 'Podcast',
    date: '2026-02-21',
    excerpt: 'Why podcast rooms fail when they only chase gear and ignore posture and silence.',
    image: '/media/editorial/studio-presence.webp',
    imageAvif: '/media/editorial/studio-presence.avif',
    featured: false,
  },
  {
    id: 'midnight-chrome',
    slug: 'midnight-chrome',
    title: 'Midnight Chrome',
    category: 'Film',
    date: '2026-01-30',
    excerpt: 'Reflections as composition tools in night commercial work.',
    image: '/media/editorial/midnight-chrome.webp',
    imageAvif: '/media/editorial/midnight-chrome.avif',
    featured: false,
  },
  {
    id: 'shadow-profile',
    slug: 'shadow-profile',
    title: 'Shadow Profile',
    category: 'Interview',
    date: '2025-12-14',
    excerpt: 'Editorial lighting that keeps the subject readable without flattening character.',
    image: '/media/editorial/shadow-profile.webp',
    imageAvif: '/media/editorial/shadow-profile.avif',
    featured: false,
  },
  {
    id: 'dark-profile',
    slug: 'dark-profile',
    title: 'Dark Profile Study',
    category: 'Behind the Scenes',
    date: '2025-11-02',
    excerpt: 'A short lighting note from a stills day that later became motion reference.',
    image: '/media/editorial/dark-profile.webp',
    imageAvif: '/media/editorial/dark-profile.avif',
    featured: false,
  },
]

export const mediaCategories = [
  'Film',
  'Interview',
  'Behind the Scenes',
  'Podcast',
  'Studio Notes',
]

export const studioModes = [
  {
    id: 'podcast',
    title: 'Podcast',
    description: 'Single or dual voice with clean booth acoustics and minimal visual load.',
    media: '/media/studio/soundproof-booth/preview.mp4',
    poster: '/media/studio/soundproof-booth/poster.webp',
  },
  {
    id: 'video-podcast',
    title: 'Video Podcast',
    description: 'Multi-cam talk format with matched lighting and controlled backdrop depth.',
    media: '/media/studio/voice-room/preview.mp4',
    poster: '/media/studio/voice-room/poster.webp',
  },
  {
    id: 'interview',
    title: 'Interview',
    description: 'Interview axis, eye-line discipline and sound that survives editorial cuts.',
    media: '/media/studio/rig-floor/preview.mp4',
    poster: '/media/studio/rig-floor/poster.webp',
  },
]

export const outdoorFormats = [
  {
    id: 'large-format',
    title: 'Large Format',
    description: 'Billboard and façade-scale stills designed for distance readability.',
  },
  {
    id: 'digital-out-of-home',
    title: 'Digital Out-of-Home',
    description: 'Loop-friendly motion for urban screens with day and night variants.',
  },
  {
    id: 'transit',
    title: 'Transit',
    description: 'Concept crops for platforms and corridors where dwell time is short.',
  },
]

export const navLinks = [
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'Studio', to: '/studio' },
  { label: 'Media', to: '/media' },
  { label: 'About', to: '/about' },
]

export const secondaryNavLinks = [
  { label: 'Outdoor', to: '/outdoor' },
  { label: 'Contact', to: '/contact' },
]
