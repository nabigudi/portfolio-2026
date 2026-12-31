export const site = {
  brand: 'Nabila Gudiño Ochoa',
  contact: {
    name: 'Nabila Gudiño Ochoa',
    location: 'Córdoba, Argentina',
    email: 'nabi.gudi@gmail.com',
    linkedinLabel: 'LinkedIn',
    linkedinUrl: 'https://www.linkedin.com/in/nabila-gudino-ochoa/',
    githubLabel: 'GitHub',
    githubUrl: 'https://github.com/nabigudi',
  },
} as const

export const homeConstants = {
  status: {
    roleCompany: 'Bowery',
  },
  hiring: {
    role: 'Senior React Frontend Engineer',
    stack: 'React, Next.js, TypeScript, React Native, Tailwind, design systems',
  },
  exploreCardKeys: ['experience', 'projects', 'education', 'about'] as const,
}

export const educationConstants = {
  sharedItem: {
    title: 'UX/UI Design',
    institution: 'Acámica',
    period: '2018',
  },
}

export const experienceCompanies = [
  { company: 'Bowery', stack: 'React, Next.js, TypeScript, Tailwind CSS, Storybook, Jest, React Testing Library, SCSS' },
  { company: 'Denode', stack: 'React, TypeScript, REST APIs, Azure, Jest, React Testing Library' },
  { company: 'Foxbox Digital', stack: 'React, TypeScript, Redux Toolkit, Jest, React Testing Library' },
  { company: 'Making Sense', stack: 'React, React Native, TypeScript, Storybook' },
  { company: 'Darwoft', stack: 'React, TypeScript, REST APIs' },
  { company: 'SmartFran', stack: 'KnockoutJS, Sass, JavaScript' },
  { company: 'SOOFT Technology', stack: 'JavaScript, HTML, CSS' },
] as const

export type ProjectSlug =
  | 'portfolio-2026'
  | 'shaina-chatbot'
  | 'portfolio-2023'
  | 'swaw'
  | 'potato-gifts'
  | 'club-grido'
  | 'tanaloa'
  | 'beerjs-cordoba'

export type SharedProject = {
  slug: ProjectSlug
  name: string
  stack: string
  url: string
  urlCode?: string
  imageSrcs: readonly string[]
}

export const projectsContent: readonly SharedProject[] = [
  {
    slug: 'portfolio-2026',
    name: 'Portfolio',
    stack: 'Next.js, Tailwind CSS, shadcn/ui',
    url: 'https://www.nabigudi.com/',
    urlCode: 'https://github.com/nabigudi/portfolio-2026',
    imageSrcs: [],
  },
  {
    slug: 'shaina-chatbot',
    name: 'Shaina ChatBot',
    stack: 'Next.js, OpenAI',
    url: 'https://renaiss-ai-chat-app.vercel.app/',
    urlCode: 'https://github.com/nabigudi/shaina-ai-chat-app',
    imageSrcs: ['/projects/shaina-chatbot/shaina1.png'],
  },
  {
    slug: 'portfolio-2023',
    name: 'Portfolio 2023',
    stack: 'React, Sass, TypeScript',
    url: 'https://portfolio-iota-tan-72.vercel.app/',
    urlCode: 'https://github.com/nabigudi/portfolio',
    imageSrcs: [],
  },
  {
    slug: 'swaw',
    name: 'SWAW',
    stack: 'React, Sass',
    url: 'https://swaw.vercel.app/',
    urlCode: 'https://gitlab.com/nabi.gudi/swaw',
    imageSrcs: ['/projects/swaw/swaw1.png', '/projects/swaw/swaw2.png'],
  },
  {
    slug: 'potato-gifts',
    name: 'Potato Gifts',
    stack: 'React, Sass, Axios',
    url: 'https://potato-gifts.nabigudi.vercel.app/',
    urlCode: 'https://gitlab.com/nabi.gudi/potato-gifts',
    imageSrcs: ['/projects/potato-gifts/potato.png', '/projects/potato-gifts/web.png'],
  },
  {
    slug: 'club-grido',
    name: 'Club Grido',
    stack: 'KnockoutJS, Sass',
    url: 'https://www.clubgrido.com.ar/',
    imageSrcs: [
      '/projects/club-grido/clubg1.jpeg',
      '/projects/club-grido/clubg2.jpeg',
      '/projects/club-grido/clubg3.jpeg',
      '/projects/club-grido/clubg4.png',
    ],
  },
  {
    slug: 'tanaloa',
    name: 'Tanaloa',
    stack: 'Adobe XD, Illustrator',
    url: 'https://www.behance.net/gallery/82915621/Tanaloa-Find-your-roomie-in-a-safe-and-fun-way',
    imageSrcs: [
      '/projects/tanaloa/tanaloa.png',
      '/projects/tanaloa/tanaloa1.png',
      '/projects/tanaloa/tanaloa2.png',
      '/projects/tanaloa/tanaloa3.png',
      '/projects/tanaloa/tanaloa4.png',
    ],
  },
  {
    slug: 'beerjs-cordoba',
    name: 'BeerJS Córdoba',
    stack: 'Adobe XD, Illustrator',
    url: 'https://www.instagram.com/beerjscba/',
    imageSrcs: [
      '/projects/beerjs-cordoba/beer1.png',
      '/projects/beerjs-cordoba/beer2.jpeg',
      '/projects/beerjs-cordoba/beer3.JPG',
      '/projects/beerjs-cordoba/beer4.png',
      '/projects/beerjs-cordoba/beer5.png',
      '/projects/beerjs-cordoba/beer6.png',
    ],
  },
]

const projectsBySlug = Object.fromEntries(
  projectsContent.map((project) => [project.slug, project]),
) as Record<ProjectSlug, SharedProject>

export function getSharedProject(slug: string): SharedProject | undefined {
  return projectsBySlug[slug as ProjectSlug]
}

export function getAllProjectSlugsFromContent(): ProjectSlug[] {
  return projectsContent.map((project) => project.slug)
}