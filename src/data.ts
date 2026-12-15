export type Project = {
  id: string
  title: string
  subtitle: string
  category: string
  year: string
  image: string
  accent: string
  services: string[]
  challenge: string
  outcome: string
  statValue: string
  statLabel: string
}

export const projects: Project[] = [
  {
    id: 'lumen',
    title: 'Lumen',
    subtitle: 'A living light for a new kind of energy brand.',
    category: 'Energy · Brand & WebGL',
    year: '2026',
    image: '/work/lumen.jpg',
    accent: '#d4ff3f',
    services: ['Brand strategy', 'Identity system', 'WebGL experience', 'Motion language'],
    challenge:
      'Lumen had a big promise — clean power that feels alive. But its brand looked like every other utility on the market.',
    outcome:
      'We built a living identity around one orb of light. On the website, its glow reacts to real grid data, turning a complex energy story into something people can feel in seconds.',
    statValue: '3.2×',
    statLabel: 'longer visits after launch',
  },
  {
    id: 'noma',
    title: 'Noma',
    subtitle: 'A quieter way to explore modern architecture.',
    category: 'Architecture · Spatial & UI',
    year: '2025',
    image: '/work/noma.jpg',
    accent: '#c2b3ff',
    services: ['Digital strategy', 'UX & UI design', 'Spatial 3D scenes', 'Editorial system'],
    challenge:
      'Noma’s work is calm, precise and full of light. Their old portfolio flattened all of that into a grid of small photographs.',
    outcome:
      'We created slow, gallery-like journeys through each building. Visitors move through light, shadow and material before they ever read a floor plan.',
    statValue: '48%',
    statLabel: 'more project enquiries',
  },
  {
    id: 'solace',
    title: 'Solace',
    subtitle: 'A record you can walk inside.',
    category: 'Music · Art direction & 3D',
    year: '2025',
    image: '/work/solace.jpg',
    accent: '#f3a8ff',
    services: ['Art direction', '3D world-building', 'Interactive player', 'Launch campaign'],
    challenge:
      'Electronic duo Solace wanted their new album to feel like a place, not a playlist. The release needed a home that matched the music’s depth.',
    outcome:
      'We shaped a liquid, light-filled world where every track bends the visuals around it. Fans stayed, explored and shared their own path through the record.',
    statValue: '2.4M',
    statLabel: 'streams in launch week',
  },
  {
    id: 'aperture',
    title: 'Aperture',
    subtitle: 'A camera launch with a new point of view.',
    category: 'Technology · Campaign & WebGL',
    year: '2026',
    image: '/work/aperture.jpg',
    accent: '#c8ff3d',
    services: ['Launch concept', 'Product film', 'Interactive 3D demo', 'Social toolkit'],
    challenge:
      'Aperture Labs had a camera that sees the world differently. The launch had to make that difference obvious in a single scroll.',
    outcome:
      'We put a real-time model at the heart of the campaign. People could spin the lens, change the light and understand the product with their hands before the pre-order button.',
    statValue: '36 hrs',
    statLabel: 'to a complete sell-out',
  },
]

export type Service = {
  index: string
  title: string
  description: string
  items: string[]
  span: 'wide' | 'narrow'
  visual: 'motion' | 'brand' | 'web' | 'code'
}

export const services: Service[] = [
  {
    index: '01',
    title: '3D & Motion',
    description:
      'Sculptural visuals and smooth motion systems that make your story impossible to scroll past.',
    items: ['3D art direction', 'Real-time WebGL', 'Product visualisation', 'Motion identity'],
    span: 'wide',
    visual: 'motion',
  },
  {
    index: '02',
    title: 'Brand Systems',
    description:
      'Sharp strategy and flexible identities built to stay alive across every screen, surface and campaign.',
    items: ['Positioning', 'Visual identity', 'Voice & story', 'Guidelines'],
    span: 'narrow',
    visual: 'brand',
  },
  {
    index: '03',
    title: 'Web Experiences',
    description:
      'Award-level websites that pair clear thinking with bold interaction and effortless performance.',
    items: ['UX & UI design', 'Creative development', 'Design systems', 'E-commerce'],
    span: 'narrow',
    visual: 'web',
  },
  {
    index: '04',
    title: 'Creative Code',
    description:
      'Where the unexpected lives. Shaders, generative art and prototypes that give your brand a real edge.',
    items: ['Shader programming', 'Interactive installations', 'Rapid prototyping', 'Creative R&D'],
    span: 'wide',
    visual: 'code',
  },
]

export type Step = {
  number: string
  title: string
  text: string
  meta: string
}

export const steps: Step[] = [
  {
    number: '01',
    title: 'Discover',
    text: 'We listen, question and dig for the real problem. Your ambitions, audience and edge cases all shape the brief.',
    meta: 'Workshop · Research · Brief',
  },
  {
    number: '02',
    title: 'Define',
    text: 'Strategy becomes a clear creative direction. We agree on the idea, the feeling and how we will measure success.',
    meta: 'Strategy · Concept · Roadmap',
  },
  {
    number: '03',
    title: 'Design',
    text: 'We design in motion, not in static frames. Every interaction, transition and 3D moment is tested early.',
    meta: 'Art direction · UI/UX · Prototype',
  },
  {
    number: '04',
    title: 'Develop',
    text: 'Our designers and engineers build side by side. Then we refine, test and polish until it feels effortless.',
    meta: 'Creative dev · QA · Launch',
  },
]

export const marqueeItems = [
  'Brand Worlds',
  'Web Experiences',
  '3D & Motion',
  'Creative Code',
  'Art Direction',
  'Digital Products',
]
