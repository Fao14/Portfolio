// Edit this file to update your personal details across the whole site.

export const site = {
  name: 'Faith Ouma',
  firstName: 'Faith',
  lastName: 'Ouma',
  role: 'UI/UX Designer & Developer',
  intro:
    "I'm a Nairobi-based designer and Business Information Technology student at Co-operative University of Kenya. I turn messy problems into clear, usable products, and I can build what I design.",
  // Big statement at the top of the home page. Words inside *stars* are highlighted.
  headline: 'Designing products people *understand*.',
  location: 'Nairobi, Kenya',
  email: 'faithouma003@gmail.com',
  // Shown in the footer. Use the format you want visitors to see.
  phone: '0726 311 097',
  phoneHref: 'tel:+254726311097',
  linkedin: 'https://www.linkedin.com/in/faith-ouma-5565b2280',
  github: 'https://github.com/Fao14',
  photo: '/images/faith.jpg',
  availableForWork: true,

  about: [
    "My journey into tech started in 2023, when I taught myself UI/UX design. I began with the fundamentals (design principles and user research), then practised on small projects: writing user stories, mapping user flows, and learning how to turn what a client asks for into something people can actually use. Along the way I learned to look at the market too, and to design for the business as well as the user.",
    "From there I wanted to build what I designed, so I learned front-end and then back-end development. In 2025 I started freelancing and took on my first clients. In 2026 I joined Little as a UI/UX design and front-end development intern, where I moved from designing interfaces to building them in production code with React and TypeScript.",
    "Today I take projects from the first idea and wireframe all the way to a live product.",
  ],

  stats: [
    { label: 'Live client sites', value: '2' },
    { label: 'Clients', value: '3' },
    { label: 'In tech since', value: '2023' },
  ],

  footerBlurb: 'Product and web design, from the first question to a live product.',
}

export const skills = [
  {
    icon: 'search',
    title: 'UX Research & Strategy',
    text: 'Understanding the business and its users, then writing user stories and mapping who needs what.',
  },
  {
    icon: 'layers',
    title: 'Information Architecture',
    text: 'Structuring content, user flows and navigation so people find what they came for.',
  },
  {
    icon: 'figma',
    title: 'UI & Visual Design',
    text: 'High-fidelity interfaces, design systems and interactive prototypes in Figma and Framer.',
  },
  {
    icon: 'code',
    title: 'Design to Code',
    text: 'I build my own designs in React and Tailwind CSS, so the live product matches the Figma file.',
  },
] as const

// The design process shown on the home page, phase by phase.
export const processSteps = [
  { title: 'Discover', tags: ['User research', 'User stories', 'Market research'] },
  { title: 'Define', tags: ['User flows', 'Sitemap', 'Content structure'] },
  { title: 'Design', tags: ['Wireframes', 'High-fidelity UI', 'Design system'] },
  { title: 'Deliver', tags: ['Prototyping', 'Building in React', 'Iteration'] },
]

// The info row under the home page headline.
export const heroFacts = [
  { label: 'Role', value: 'UI/UX Designer' },
  { label: 'Focus', value: 'Product & web design' },
  { label: 'Based in', value: 'Nairobi, Kenya' },
  { label: 'Studying', value: 'BIT, Co-operative University of Kenya' },
]

export const experience = [
  {
    role: 'Freelance UI/UX Designer & Developer',
    org: 'Self-employed',
    period: 'Nov 2025 – Present',
    text: 'Building websites end to end for clients in sports tech, consultancy and e-commerce: React and Tailwind front ends, a FastAPI and PostgreSQL back end with M-Pesa payments. Each project starts as a Figma design.',
  },
  {
    role: 'UI/UX Design & Front-End Development Intern',
    org: 'Little',
    period: 'Jun 2026 – Sep 2026',
    text: 'Moved from UI/UX design into front-end development. Most of my work was coding: fixing bugs and updating the interface of a live company website in React, JavaScript and TypeScript. Worked with the product and development team to turn requirements and bug reports into working code.',
  },
]

export const coreSkills = [
  'User research',
  'User flows & wireframes',
  'Figma & prototyping',
  'Design systems',
  'React',
  'TypeScript',
  'JavaScript',
  'Tailwind CSS',
  'REST APIs',
  'FastAPI (Python)',
  'Node.js',
  'PostgreSQL',
  'M-Pesa Integration',
]

// Certificates. `image` (optional) opens the certificate in a pop-up on the page.
export const certifications = [
  {
    title: 'Generative AI Essentials for Software Developers',
    issuer: 'Moringa School',
    date: 'March 2026',
    image: '/certificates/generative-ai-essentials-moringa-school.jpg',
  },
  {
    title: 'Introduction to AI and LLMs',
    issuer: 'Ngao Labs × Cyberiad Labs',
    date: 'November 2026',
  },
] as { title: string; issuer: string; date: string; image?: string }[]

export const memberships = [
  {
    title: 'Ambassador',
    org: 'IEEE Student Branch, Co-operative University of Kenya',
    date: '2026',
  },
  {
    title: 'Member',
    org: 'Google Developer Group (GDG), Co-operative University of Kenya',
  },
] as { title: string; org: string; date?: string }[]

export const tools = ['Git', 'GitHub', 'Vercel', 'Figma', 'Framer']
