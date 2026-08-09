const mediaBase = (slug) => `/media/projects/${slug}`

function project(entry) {
  const base = mediaBase(entry.slug)
  return {
    ...entry,
    href: `/work/${entry.slug}`,
    previewVideo: `${base}/preview.mp4`,
    heroVideo: `${base}/hero.mp4`,
    poster: `${base}/poster.webp`,
    posterAvif: `${base}/poster.avif`,
    gallery: [
      { src: `${base}/still-01.webp`, alt: `${entry.title} — frame 01` },
      { src: `${base}/still-02.webp`, alt: `${entry.title} — frame 02` },
      { src: `${base}/still-03.webp`, alt: `${entry.title} — frame 03` },
    ],
  }
}

export const projects = [
  project({
    id: 'midnight-drive',
    slug: 'midnight-drive',
    title: 'Midnight Drive',
    year: 2026,
    category: 'Commercial Film',
    status: 'Independent Concept',
    description:
      'A night-side commercial study built around chrome, sodium light and controlled camera pressure.',
    idea: 'Treat the city as a practical light kit. The car is the subject; the streets write the rhythm.',
    disciplines: ['Direction', 'Cinematography', 'Grade'],
    role: 'Concept / Direction',
    tools: ['Cinema camera', 'Practicals', 'DaVinci Resolve'],
    featured: true,
    sortOrder: 1,
  }),
  project({
    id: 'atelier-light',
    slug: 'atelier-light',
    title: 'Atelier Light',
    year: 2026,
    category: 'Branded Film',
    status: 'Self-Initiated',
    description:
      'Soft studio daylight and measured gesture for a product film that refuses catalogue energy.',
    idea: 'Let fabric, skin and negative space carry the brand. No logos shouting over the frame.',
    disciplines: ['Studio Direction', 'Lighting', 'Edit'],
    role: 'Concept / Lighting',
    tools: ['Studio softboxes', 'Prime lenses', 'Premiere'],
    featured: true,
    sortOrder: 2,
  }),
  project({
    id: 'field-notes',
    slug: 'field-notes',
    title: 'Field Notes',
    year: 2026,
    category: 'Documentary',
    status: 'R&D Study',
    description:
      'An observational short about rooms where people speak carefully and cameras stay quiet.',
    idea: 'Keep the camera patient. Meaning arrives in the pauses between answers.',
    disciplines: ['Documentary', 'Sound', 'Interview'],
    role: 'Direction / Edit',
    tools: ['Interview kit', 'Lav + boom', 'Premiere'],
    featured: true,
    sortOrder: 3,
  }),
  project({
    id: 'volt-motion',
    slug: 'volt-motion',
    title: 'Volt Motion',
    year: 2025,
    category: 'Motion / Titles',
    status: 'Personal Project',
    description:
      'Body, light and graphic tension shaped into a title sequence with hard cuts and held silence.',
    idea: 'Motion design that behaves like choreography — timed to breath, not to stock music cues.',
    disciplines: ['Motion', 'Direction', 'Grade'],
    role: 'Motion Direction',
    tools: ['After Effects', 'Cinema footage', 'Grade'],
    featured: true,
    sortOrder: 4,
  }),
  project({
    id: 'signal-forms',
    slug: 'signal-forms',
    title: 'Signal Forms',
    year: 2025,
    category: 'Motion Design',
    status: 'Independent Concept',
    description:
      'Abstract signal geometry for broadcast opens — clean planes, sharp accents, no neon excess.',
    idea: 'Build a broadcast language from geometry alone. Color is rare and intentional.',
    disciplines: ['Motion', 'Design Systems'],
    role: 'Design / Animation',
    tools: ['After Effects', 'Cinema 4D optional'],
    featured: true,
    sortOrder: 5,
  }),
  project({
    id: 'lumen-session',
    slug: 'lumen-session',
    title: 'Lumen Session',
    year: 2025,
    category: 'Studio Production',
    status: 'Self-Initiated',
    description:
      'A controlled studio session study — tripods, marks, and the quiet labor before record.',
    idea: 'Show the craft around the take. Production itself becomes the subject.',
    disciplines: ['Studio', 'Camera', 'Process'],
    role: 'Studio Direction',
    tools: ['Multi-cam', 'Studio lights', 'Monitor'],
    featured: true,
    sortOrder: 6,
  }),
  project({
    id: 'edit-bay',
    slug: 'edit-bay',
    title: 'Edit Bay',
    year: 2025,
    category: 'Branded Content',
    status: 'R&D Study',
    description:
      'Night cutting suite as atmosphere — dual screens, low lamps, decisions made in quiet.',
    idea: 'Brand films often end in the edit bay. Start there and work backward into intent.',
    disciplines: ['Editorial', 'Grade', 'Sound'],
    role: 'Edit / Grade',
    tools: ['Dual monitors', 'Resolve', 'Reference speakers'],
    featured: false,
    sortOrder: 7,
  }),
  project({
    id: 'span-night',
    slug: 'span-night',
    title: 'Span Night',
    year: 2026,
    category: 'Outdoor / Media',
    status: 'Independent Concept',
    description:
      'Bridge and city light as outdoor media language — scale first, message second.',
    idea: 'Outdoor creative must read at walking speed and at highway distance. Design for both.',
    disciplines: ['Outdoor', 'Cinematography'],
    role: 'Concept / Camera',
    tools: ['Night photography', 'Aerial support', 'Grade'],
    featured: true,
    sortOrder: 8,
  }),
].sort((a, b) => a.sortOrder - b.sortOrder)

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug) ?? null
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured)
}

export function getNextProject(slug) {
  const index = projects.findIndex((project) => project.slug === slug)
  if (index === -1) return projects[0]
  return projects[(index + 1) % projects.length]
}
