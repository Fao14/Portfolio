// All project content lives here. Case-study pages are generated from this data.
// Every case study follows the same story: the problem, who it's for, the process, the solution.

export type IconName =
  | 'building'
  | 'flag'
  | 'handshake'
  | 'eye'
  | 'users'
  | 'wand'
  | 'star'
  | 'activity'
  | 'clipboard'
  | 'landmark'
  | 'search'

export type Shot = { image: string; title: string; text: string }

export type CaseStudy = {
  // One line that sums up the project, shown under the title.
  tagline: string
  facts: { label: string; value: string }[]
  cover: string

  problem: {
    heading: string
    text: string
    // The specific challenges the design had to solve.
    challenges: string[]
  }

  users: {
    heading: string
    cards: { icon: IconName; title: string; need: string; seeking: string }[]
  }

  // The design process, step by step. An image is optional.
  process: { phase: string; title: string; text: string; image?: string; caption?: string }[]

  solution: {
    heading: string
    text: string
    shots: Shot[]
  }

  // What the project delivered and what you took away from it.
  outcome: {
    highlights: string[]
    reflection: string
  }
}

export type Project = {
  slug: string
  name: string
  client: string
  // Short label, e.g. "Product design · Concept"
  category: string
  // One sentence about the problem, shown on project cards.
  problemShort: string
  image: string
  liveUrl?: string
  status?: string
  year?: string
  // Colour behind the project image on cards.
  tint: string
  // Behance-style cover: a one-line hook and the project's own colour world.
  hook: string
  cover: { bg: string; text: string; accent: string }
  caseStudy: CaseStudy
}

export const projects: Project[] = [
  {
    slug: 'mchezaji',
    name: 'Mchezaji',
    client: 'Personal concept',
    category: 'Product design · Web platform',
    problemShort:
      'Talented young athletes in grassroots sport rarely get seen. How might scouts and teams find them?',
    image: '/images/mchezaji.jpg',
    status: 'Concept',
    tint: 'bg-sky-50',
    hook: 'Talent is everywhere. Visibility is not.',
    cover: { bg: 'bg-gradient-to-br from-sky-500 to-emerald-400', text: 'text-white', accent: 'text-sky-950' },
    caseStudy: {
      tagline:
        'Designing a grassroots sports platform where young athletes track their growth, and scouts and teams discover them.',
      facts: [
        { label: 'Role', value: 'Product & UI/UX Designer' },
        { label: 'Type', value: 'Personal concept' },
        { label: 'Tools', value: 'Figma' },
        { label: 'Deliverable', value: '10-section platform design' },
      ],
      cover: '/images/mchezaji-design-01-hero.jpg',
      problem: {
        heading: 'Talent is everywhere. Visibility is not.',
        text: "Young athletes in local schools and community leagues often have nowhere to show what they can do. Scouts and team managers rely on word of mouth and live matches, so a lot of talent is missed. Mchezaji (Swahili for 'player') is my answer: one place where an athlete's progress is recorded and can be found.",
        challenges: [
          'Serve four very different users (athletes, scouts, teams and fans) without the product feeling crowded',
          'Make performance data simple enough for a teenager to read at a glance',
          'Give athletes a reason to keep coming back, so their profiles stay up to date for scouts',
        ],
      },
      users: {
        heading: 'Four users, four jobs to be done',
        cards: [
          {
            icon: 'activity',
            title: 'Young Athletes',
            need: 'Want to show their skills, see themselves improve and get noticed.',
            seeking: 'Progress & Visibility',
          },
          {
            icon: 'search',
            title: 'Scouts',
            need: 'Need to filter many players quickly and compare the promising ones.',
            seeking: 'Discovery & Comparison',
          },
          {
            icon: 'clipboard',
            title: 'Team Managers',
            need: 'Want to track their squad, plan training and spot who is improving.',
            seeking: 'Organisation & Insight',
          },
          {
            icon: 'users',
            title: 'Fans',
            need: 'Want to follow local players and teams and feel part of the community.',
            seeking: 'Connection & Highlights',
          },
        ],
      },
      process: [
        {
          phase: '01',
          title: 'Defining the users',
          text: 'I started by listing everyone involved in grassroots sport and what each person needs to get done. That gave me four groups, and each one became a clear path through the product with its own call to action: Start Training, Find Players, Build Team and Start Watching.',
          image: '/images/mchezaji-design-04-built-for-everyone.jpg',
          caption: '"Built for Everyone": one card per user group, each with its key features and a single action.',
        },
        {
          phase: '02',
          title: 'Designing for motivation',
          text: "A profile only helps scouts if athletes keep it current. I borrowed from games: XP points for uploading videos and completing lessons, levels, badges and a leaderboard. The athlete's progress bar also shows their scout visibility, so effort is linked to being discovered.",
          image: '/images/mchezaji-design-03-level-up.jpg',
          caption: 'Level, XP progress and scout visibility on one card, with clear ways to earn more points.',
        },
        {
          phase: '03',
          title: 'Making data readable',
          text: 'Young athletes are not analysts, so I kept the analytics visual: progress bars against targets, a weekly training and match chart, short AI insights in plain language, and achievements that celebrate milestones.',
          image: '/images/mchezaji-design-05-analytics.jpg',
          caption: 'Season stats as progress bars, a weekly activity chart and one plain-language insight.',
        },
        {
          phase: '04',
          title: 'Designing the scout workflow',
          text: "For scouts, speed matters most. I designed filters by sport, age and location, and player cards that show the key stats, recent highlights and the scout's own notes, with actions to contact, save or compare without leaving the list.",
          image: '/images/mchezaji-design-07-scouting.jpg',
          caption: 'Filters on the left, scout stats on the right, and player cards built for quick decisions.',
        },
        {
          phase: '05',
          title: 'A consistent visual system',
          text: 'A bright, sporty palette of sky blue, green and orange, with a different accent colour for each section to help users know where they are. Cards, stat blocks and buttons are repeated across every section, so the whole platform feels like one product.',
        },
      ],
      solution: {
        heading: 'One platform, four connected experiences',
        text: 'The final design connects the four groups: athletes build a profile through training and videos, scouts find them through search and recommendations, teams manage them, and fans follow them.',
        shots: [
          {
            image: '/images/mchezaji-design-01-hero.jpg',
            title: 'Landing page',
            text: 'A clear promise and one main action, with community numbers to build trust.',
          },
          {
            image: '/images/mchezaji-design-08-team.jpg',
            title: 'Team management',
            text: 'Squad cards with goals, attendance and a performance trend, plus team stats.',
          },
          {
            image: '/images/mchezaji-design-06-learn.jpg',
            title: 'Learning modules',
            text: 'Lessons that help athletes improve and also earn them XP.',
          },
          {
            image: '/images/mchezaji-design-09-community.jpg',
            title: 'Community',
            text: 'Highlights and engagement for fans following local players and teams.',
          },
        ],
      },
      outcome: {
        highlights: [
          'Four user journeys designed into one consistent platform',
          'Gamified progress that links athlete effort to scout visibility',
          'A scouting dashboard designed for filtering and comparing players quickly',
          'A reusable card and stat-block system shared across all sections',
        ],
        reflection:
          "The hardest part was keeping four audiences in one product without it feeling crowded. Giving each group its own path, and reusing the same components everywhere, kept it clear. Next, I'd test the athlete and scout flows with real players and coaches.",
      },
    },
  },

  {
    slug: 'pedni-honey',
    name: 'Pedni Honey',
    client: 'Pedni Honey',
    category: 'E-commerce · Design & build',
    problemShort:
      'A Kenyan beekeeping business sold offline. Customers needed one place to browse, pay with M-Pesa and book training.',
    image: '/images/pedni-hero.jpg',
    liveUrl: 'https://pedni-honey.vercel.app/',
    status: 'In development',
    year: '2026',
    tint: 'bg-amber-50',
    hook: 'From hive to checkout, paid the Kenyan way.',
    cover: { bg: 'bg-gradient-to-br from-amber-300 to-amber-500', text: 'text-amber-950', accent: 'text-amber-900' },
    caseStudy: {
      tagline:
        'Designing an online store for a Kenyan beekeeping supplies business, from early Figma explorations to a checkout built around M-Pesa.',
      facts: [
        { label: 'Role', value: 'UI/UX Designer & Developer' },
        { label: 'Client', value: 'Pedni Honey' },
        { label: 'Tools', value: 'Figma, React, FastAPI' },
        { label: 'Status', value: 'In development' },
      ],
      cover: '/images/pedni-hero.jpg',
      problem: {
        heading: 'A growing business with no way to sell online',
        text: 'Pedni Honey supplies beekeeping equipment, honey and training across Kenya. Customers had no single place to see what was available, pay, or ask for training and bulk orders. The business needed a store that feels trustworthy and works the way Kenyan customers already pay.',
        challenges: [
          'Three different kinds of customer, each with a different reason to visit',
          'Products and services (training, consultations, bulk orders) that need different flows',
          'Checkout had to work with M-Pesa, not card payments',
        ],
      },
      users: {
        heading: 'Who the store serves',
        cards: [
          {
            icon: 'users',
            title: 'Home Buyers',
            need: 'Want pure, local honey and a quick way to pay with M-Pesa.',
            seeking: 'Trust & Easy Payment',
          },
          {
            icon: 'clipboard',
            title: 'Beekeepers',
            need: 'Need reliable equipment and training to start or grow an apiary.',
            seeking: 'Equipment & Guidance',
          },
          {
            icon: 'building',
            title: 'Bulk Buyers',
            need: 'Want to request quotes and order in volume for a business or institution.',
            seeking: 'Quotes & Volume',
          },
        ],
      },
      process: [
        {
          phase: '01',
          title: 'Early explorations',
          text: 'My first Figma version focused on the honey itself: about, products, values and contact. It showed the brand well but treated equipment, training and bulk orders as an afterthought.',
          image: '/images/pedni-figma-full.jpg',
          caption: 'The first Figma exploration, a single page built around the honey brand.',
        },
        {
          phase: '02',
          title: 'Restructuring around customers',
          text: "Looking at the three customer groups changed the structure. I split the site into a Shop for products and a Services area with its own request flow for training, bulk orders and consultations, so every visitor has a clear next step.",
          image: '/images/pedni-services.jpg',
          caption: 'Services became their own section, each with a request flow.',
        },
        {
          phase: '03',
          title: 'Designing the shopping experience',
          text: 'The shop uses one product card everywhere, with category, price, stock status and add to cart. Category filters and search help beekeepers find equipment quickly in a growing catalogue.',
          image: '/images/pedni-shop.jpg',
          caption: 'Category filters, search and stock status on every card.',
        },
        {
          phase: '04',
          title: 'Checkout built around M-Pesa',
          text: "Instead of a card form, checkout sends an M-Pesa prompt to the customer's phone and confirms the order when payment comes through. Fewer steps, and it matches how customers already pay.",
        },
        {
          phase: '05',
          title: 'Visual identity and build',
          text: 'A warm cream-and-gold palette that feels natural and premium. I then built the design myself in React, connected to an API and database, so the finished store stays true to the Figma file.',
        },
      ],
      solution: {
        heading: 'A store built for Kenyan customers',
        text: 'Shopping, services and payment now live in one place: customers browse equipment, add to cart and pay with M-Pesa in a few steps, or send a request for training and bulk orders.',
        shots: [
          {
            image: '/images/pedni-hero.jpg',
            title: 'Homepage',
            text: 'A warm, natural first impression with clear routes to shop and services.',
          },
          {
            image: '/images/pedni-why.jpg',
            title: 'Why Pedni',
            text: 'Reasons to trust the brand, shown before customers are asked to buy.',
          },
        ],
      },
      outcome: {
        highlights: [
          'Separate, clear paths for products and services',
          'M-Pesa checkout with payment confirmation',
          'Product search and category filters',
          'Customer accounts with order tracking',
        ],
        reflection:
          'Comparing my first exploration with the final design taught me to start from who the customers are, not from the brand alone. Designing and building it myself also meant every design decision had to work in real code.',
      },
    },
  },

  {
    slug: 'gma',
    name: 'GMA Sports & Business',
    client: 'GMA Global Sports & Business Advisory',
    category: 'Website · Design & build',
    problemShort:
      'A sports and business consultancy with two divisions and eight services needed a site as credible as its advice.',
    image: '/images/gma-hero.jpg',
    liveUrl: 'https://gma-website-fikn.vercel.app/',
    year: '2026',
    tint: 'bg-slate-100',
    hook: 'Where sport means business.',
    cover: { bg: 'bg-gradient-to-br from-[#0b1b3a] to-[#14284f]', text: 'text-[#f3d27a]', accent: 'text-[#f3d27a]' },
    caseStudy: {
      tagline:
        'Designing a premium, easy-to-navigate website for a Nairobi consultancy working where sport and business meet.',
      facts: [
        { label: 'Role', value: 'UI/UX Designer & Developer' },
        { label: 'Client', value: 'GMA Global Sports & Business Advisory' },
        { label: 'Tools', value: 'Figma, React, Tailwind CSS' },
        { label: 'Status', value: 'Live · August 2026' },
      ],
      cover: '/images/gma-hero.jpg',
      problem: {
        heading: 'A lot to say, and a need to look credible saying it',
        text: 'GMA offers eight services across two divisions, Consultancy and Legal. Visitors, from corporate clients to professional athletes, need to understand quickly what GMA does and trust it enough to book a consultation.',
        challenges: [
          'Explain two divisions and eight services without overwhelming visitors',
          'Look as premium as a top advisory firm',
          'Lead every kind of visitor towards booking a consultation',
        ],
      },
      users: {
        heading: 'Who the site serves',
        cards: [
          {
            icon: 'building',
            title: 'Corporate Clients',
            need: "Want to check the consultancy's track record before partnering.",
            seeking: 'Credibility & Authority',
          },
          {
            icon: 'flag',
            title: 'Professional Athletes',
            need: 'Need advice to protect their careers and grow their commercial value.',
            seeking: 'Guidance & Protection',
          },
          {
            icon: 'handshake',
            title: 'Strategic Partners',
            need: 'Look for clear structure and easy collaboration.',
            seeking: 'Structure & Efficiency',
          },
        ],
      },
      process: [
        {
          phase: '01',
          title: 'Organising the information',
          text: "I grouped GMA's content into clear blocks: who they are, what they do, why choose them, and who leads the firm. 'Who We Are' and 'What We Do' come first, so trust is built before services are listed.",
          image: '/images/gma-who-we-are.jpg',
          caption: 'Who We Are comes first, to build trust early.',
        },
        {
          phase: '02',
          title: 'Navigation by division',
          text: 'The eight services are grouped under Consultancy and Legal in the Services menu, so visitors choose their area first and then the service, instead of scanning one long list.',
        },
        {
          phase: '03',
          title: 'A premium visual language',
          text: 'Serif headlines, gold accents on deep navy, and one icon style used across every service and feature card. The look tells visitors this is a serious, established practice.',
          image: '/images/gma-services.jpg',
          caption: 'Eight services in two divisions, using one card design.',
        },
        {
          phase: '04',
          title: 'Repeated paths to action',
          text: 'A consultation call to action appears throughout the page, so visitors can book whenever they are ready, not only at the bottom.',
        },
        {
          phase: '05',
          title: 'From Figma to a responsive site',
          text: 'I built the design in React and Tailwind CSS on a 12-column grid, so it stays faithful to Figma and works on mobile, tablet and desktop.',
        },
      ],
      solution: {
        heading: 'A clear, premium home for the consultancy',
        text: 'The finished site presents two divisions and eight services in a structure visitors can follow, with a look that matches the firm’s standing and booking always one click away.',
        shots: [
          {
            image: '/images/gma-hero.jpg',
            title: 'Homepage',
            text: 'Navy, gold and serif type set a premium tone from the first screen.',
          },
          {
            image: '/images/gma-why.jpg',
            title: 'Why Choose GMA',
            text: 'Six differentiators in a three-column grid that stacks on mobile.',
          },
        ],
      },
      outcome: {
        highlights: [
          'Services menu split by Consultancy and Legal division',
          'Trust-first page structure',
          'One consistent card and icon system',
          'Consultation booking repeated through the page',
        ],
        reflection:
          'This project showed me how much of design is organising information. Once the structure was right, the visual design had a clear job: make it feel credible.',
      },
    },
  },

  {
    slug: 'afritech',
    name: 'Afritech Sports',
    client: 'Afritech Sports Technology & Innovation Group',
    category: 'Website · Design & build',
    problemShort:
      'Sports technology is hard to explain. Athletes, coaches and governments each needed to see why it matters to them.',
    image: '/images/afritech-hero.jpg',
    liveUrl: 'https://www.afritechsports.com/',
    year: '2025',
    tint: 'bg-zinc-900',
    hook: 'Sports technology, explained for Africa.',
    cover: { bg: 'bg-gradient-to-br from-zinc-950 to-zinc-800', text: 'text-lime-300', accent: 'text-lime-300' },
    caseStudy: {
      tagline:
        'Designing a bold company website that explains sports technology to athletes, coaches and governments across Africa, and turns interest into enquiries.',
      facts: [
        { label: 'Role', value: 'UI/UX Designer & Developer' },
        { label: 'Client', value: 'Afritech Sports Technology & Innovation Group' },
        { label: 'Tools', value: 'Figma, React, Tailwind CSS' },
        { label: 'Status', value: 'Live · November 2025' },
      ],
      cover: '/images/afritech-hero.jpg',
      problem: {
        heading: 'Complex technology, non-technical visitors',
        text: 'Afritech sells sports performance devices and advisory services in six African countries. Most visitors are not technical, and they range from individual athletes to sports ministries. The site had to explain the offer simply and get the right people to make contact.',
        challenges: [
          'Explain technical devices in terms of benefits, not specifications',
          'Speak to audiences from single athletes to national federations',
          'Turn interest into enquiries the team can act on',
        ],
      },
      users: {
        heading: 'Who the site speaks to',
        cards: [
          {
            icon: 'activity',
            title: 'Performance Athletes',
            need: 'Want to see how a device will improve their training, without special setup.',
            seeking: 'Results & Simplicity',
          },
          {
            icon: 'clipboard',
            title: 'Team Coaches',
            need: 'Need to compare tools quickly and manage player load.',
            seeking: 'Clarity & Comparison',
          },
          {
            icon: 'landmark',
            title: 'Federations & Ministries',
            need: 'Look for a credible partner for data systems and policy.',
            seeking: 'Trust & Expertise',
          },
        ],
      },
      process: [
        {
          phase: '01',
          title: 'Wireframing a story, not a catalogue',
          text: 'I mapped the page as a story: who Afritech is, its three pillars, the devices, where it works, its services, and finally the enquiry form. Each section answers the next question a visitor would have.',
          image: '/images/afritech-solutions.jpg',
          caption: 'The pillars and solutions introduce the offer before any product is shown.',
        },
        {
          phase: '02',
          title: 'Benefit-led device cards',
          text: 'Every device gets an equal-weight card with three key benefits and a link to its official site. Visitors can compare devices without reading technical specifications.',
          image: '/images/afritech-devices.jpg',
          caption: 'Device cards that lead with benefits.',
        },
        {
          phase: '03',
          title: 'A bold sporty identity',
          text: 'A dark theme, neon accents and a strong display typeface give the brand energy and set it apart from typical corporate tech sites.',
        },
        {
          phase: '04',
          title: 'An enquiry form that qualifies leads',
          text: 'The form asks for country, devices of interest and service needed, so each enquiry reaches the team with what they need to respond.',
          image: '/images/afritech-contact.jpg',
          caption: 'A closing call to action and a form that captures what each lead needs.',
        },
      ],
      solution: {
        heading: 'A site built for action',
        text: 'The finished site explains the offer simply, speaks to every audience, and leads visitors from the first screen to a booked strategy call.',
        shots: [
          {
            image: '/images/afritech-hero.jpg',
            title: 'Homepage',
            text: 'Performance, data and African sport, introduced in one bold first screen.',
          },
        ],
      },
      outcome: {
        highlights: [
          'Device showcase that leads with benefits',
          'Six-country footprint section',
          'Lead-qualifying enquiry form',
          'Insights articles section',
        ],
        reflection:
          'Afritech taught me to design for understanding first. When visitors grasp what a product does for them, the call to action does its job.',
      },
    },
  },
]

// Smaller design pieces shown on the Work page. Clicking a card opens the design larger.
export type Exploration = {
  title: string
  type: string
  image: string
  gallery?: string[]
}

export const explorations: Exploration[] = [
  {
    title: 'Onboarding & Profile App',
    type: 'Mobile app flow from onboarding to login to a user profile, with bold editorial typography.',
    image: '/images/onboarding-app.jpg',
  },
  {
    title: 'Sign-up & Login Flow',
    type: 'Mobile authentication flow: email-first entry, social sign-in, account creation and returning-user login.',
    image: '/images/signup-flow.jpg',
  },
  {
    title: 'Pedni Honey: First Exploration',
    type: 'My first Figma design for Pedni Honey, before restructuring the store around its customers.',
    image: '/images/pedni-figma.jpg',
    gallery: [
      '/images/pedni-design-1-hero.jpg',
      '/images/pedni-design-2-about.jpg',
      '/images/pedni-design-3-products.jpg',
      '/images/pedni-design-4-values.jpg',
      '/images/pedni-design-5-contact.jpg',
    ],
  },
]
