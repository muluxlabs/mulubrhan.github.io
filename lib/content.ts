/**
 * Every fact on the site lives here. Update this file, not the components.
 *
 * Some entries have two versions of the same text:
 *   builder  → for an engineer or technical client
 *   business → for a founder, buyer or decision-maker
 * The lens switch on the site decides which one a visitor reads.
 * Keep things short: one line beats three.
 */

export type Lensed = { builder: string; business: string }

export const profile = {
  name: "Mulubrhan Legesse",
  shortName: "Mulubrhan",
  geez: "ሙሉብርሃን",
  meaning: "full light",
  location: "Addis Ababa, Ethiopia",
  timezone: "Africa/Addis_Ababa",
  email: "legesse.mulubrhan@gmail.com",
  status: "Open to freelance & contract work",
}

export const links = {
  linkedin: "https://www.linkedin.com/in/mulubrhan-legesse/",
  github: "https://github.com/muluxlabs",
  source: "https://github.com/muluxlabs/mulubrhan.github.io",
  upwork: "https://www.upwork.com/freelancers/~01f70ba207fa31b7e2",
  /**
   * Optional: CV PDFs placed in /public (e.g. "/cv/mulubrhan-engineer.pdf").
   * Remove phone numbers and referee details before publishing them.
   */
  cvBuilder: "",
  cvBusiness: "",
}

export const hero = {
  headline: {
    builder: ["I build technology", "because I've sold it."],
    business: ["I sell technology", "because I build it."],
  },
  intro: {
    builder: "Full-stack & AI engineer. Next.js, Node, Python, PostgreSQL and AWS, from an empty repo to real users.",
    business: "I opened Africa & the Middle East for a campus-ERP company: 200+ institutions, seven countries, the first local team.",
  } satisfies Lensed,
  now: "Now building Alga Alle & Yichalal.ai · just back from TISS Mumbai",
}

/** The printed photo in the hero. The back has a smaller photo taped on, and the story behind it. */
export const portrait: { front: string; frontAlt: string; frontNote: string; photo: string; photoAlt: string; note: string[]; taken: string } = {
  front: "/images/portrait-flags.jpg",
  frontAlt: "Mulubrhan Legesse beside the Ethiopian flag at TISS, Mumbai",
  frontNote: "other side: Mumbai, 2026. my flag was there because I was",
  photo: "/gallery/graduation-gown.jpg",
  photoAlt: "Mulubrhan in a graduation cap and gown",
  note: [
    "The first in my family to graduate.",
    "A priest's son who went to India and came home a computer scientist.",
  ],
  taken: "graduation day",
}

/** The table tennis game hiding in the footer. */
export const rally = {
  invite: "fancy a rally?",
  opponent: "Mulubrhan",
  won: "You beat the Sports Fiesta 2024 winner. Take a screenshot.",
  lost: "Sports Fiesta 2024 winner. Don't feel bad.",
}

export const stats = [
  { value: 200, suffix: "+", label: "institutions in my pipeline" },
  { value: 7, suffix: "", label: "countries sold into" },
  { value: 2, suffix: " yrs", label: "sole engineer on live products" },
]

export const edge = {
  intro:
    "I've sat across the table from VPs and Registrars in seven countries, and I ship the whole stack myself. So I know what to build, and I can explain it once.",
}

/** The same piece of work, described for an engineer and for a decision-maker. */
export const translations: { context: string; builder: string; business: string }[] = [
  {
    context: "Mount Kenya University",
    builder: "Moved grading scales and academic-calendar rules out of hard-coded defaults into per-country config.",
    business: "The university sees grades and terms the way the Kenyan system defines them, so the Registrar signs off.",
  },
  {
    context: "Alga Alle",
    builder: "LLM planning layer with vector retrieval over our own listings.",
    business: "Travellers describe a trip in plain words and get an itinerary built from verified places.",
  },
  {
    context: "Yichalal.ai",
    builder: "Agentic workflows that extract, classify and route documents.",
    business: "Paperwork that offices still handle by hand gets read, sorted and sent to the right desk.",
  },
]

export type CaseStudy = {
  id: string
  name: string
  tagline: string
  role: string
  period: string
  tags: string[]
  hue: number
  live?: string
  code?: string
  builder: string[]
  business: string[]
}

export const caseStudies: CaseStudy[] = [
  {
    id: "alga-alle",
    name: "Alga Alle",
    tagline: "Ethiopia's verified travel & local-intelligence platform",
    role: "Co-founder · sole engineer",
    period: "2024 to now",
    tags: ["Next.js", "PostgreSQL", "LLMs"],
    hue: 150,
    live: "https://algalle.com/",
    builder: [
      "Built end to end: Next.js, Node REST API, PostgreSQL, AWS and Vercel, with CI/CD.",
      "AI trip planner on LLM APIs with vector retrieval.",
    ],
    business: [
      "Live with real users and improved every week from their feedback.",
      "Turns browsing into a planned trip, built on verified local information.",
    ],
  },
  {
    id: "yichalal",
    name: "Yichalal.ai",
    tagline: "AI & software partner for Ethiopian enterprises",
    role: "Co-founder · delivery lead",
    period: "2024 to now",
    tags: ["Agentic workflows", "Document AI"],
    hue: 200,
    live: "https://www.yichalal.ai/",
    builder: [
      "Agentic workflow automation and document-processing pipelines.",
      "Applied-AI modules for banking, education, logistics and government clients.",
    ],
    business: [
      "Takes manual paperwork out of the institutions that still run on it.",
      "Local team, local language, and a clear sense of how Ethiopian organisations buy software.",
    ],
  },
  {
    id: "unirp",
    name: "UniRP, Africa & Middle East",
    tagline: "Taking a campus ERP into a new region",
    role: "Business Development Manager · Bloomfield Innovations",
    period: "2025 to 2026",
    tags: ["Campus ERP", "Market entry"],
    hue: 30,
    builder: [
      "Technical lead on the first African deployment (Mount Kenya University): localised grading and calendar logic.",
      "Requirements, solution design and demos across 200+ institutions.",
    ],
    business: [
      "Opened the region: a 200+ institution pipeline across seven countries, and closed contracts.",
      "Hired the first local team (Kenya, Uganda, Nigeria) and built the pricing model.",
    ],
  },
  {
    id: "gep",
    name: "Global Education Pathways",
    tagline: "Study-abroad platform & consultancy",
    role: "Co-founder · engineer",
    period: "2024 to now",
    tags: ["Next.js", "Node.js"],
    hue: 265,
    live: "https://global.edu.yichalal.ai/",
    code: "https://github.com/muluxlabs/Global-Education-Pathways",
    builder: ["Next.js over a Node REST API: universities, programmes and scholarships in one place."],
    business: ["Students arrive at the first conversation already informed, from people who've studied abroad themselves."],
  },
]

export const builds = [
  { name: "Medical Image Analysis", note: "X-ray & MRI detection · TensorFlow", code: "https://github.com/muluxlabs/Medical-Image-Analysis" },
  { name: "AI Portfolio Builder", note: "ML-generated CVs · Python, React", code: "https://github.com/muluxlabs/AI-Driven-Portfolio-Builder" },
  { name: "BestWatch", note: "Streaming platform · Flask", code: "https://github.com/muluxlabs/BestWatch" },
  { name: "Voice Change & Stream", note: "Real-time audio · Web Audio API", code: "https://github.com/muluxlabs/voice-change-store-stream" },
]

/** Map: lon/lat drive the position. Keep notes to one sentence. */
export type Place = {
  id: string
  city: string
  country: string
  lon: number
  lat: number
  kind: "home" | "hq" | "market" | "visit"
  note: string
}

export const places: Place[] = [
  { id: "addis", city: "Addis Ababa", country: "Ethiopia", lon: 38.74, lat: 9.03, kind: "home", note: "Home, and the biggest of the seven markets. At UniRP and now with my own companies, the goal is the same: solve real problems here, and build a business doing it." },
  { id: "nairobi", city: "Nairobi", country: "Kenya", lon: 36.82, lat: -1.29, kind: "market", note: "The first African deployment, at Mount Kenya University, and later a local rep." },
  { id: "kampala", city: "Kampala", country: "Uganda", lon: 32.58, lat: 0.35, kind: "market", note: "A local representative, hired and managed." },
  { id: "kigali", city: "Kigali", country: "Rwanda", lon: 30.06, lat: -1.94, kind: "market", note: "Universities engaged as part of the regional pipeline." },
  { id: "lagos", city: "Lagos", country: "Nigeria", lon: 3.38, lat: 6.52, kind: "market", note: "West-African foothold, with a local rep and a pipeline built from zero." },
  { id: "portlouis", city: "Port Louis", country: "Mauritius", lon: 57.5, lat: -20.16, kind: "market", note: "Part of the regional pipeline, beyond the mainland." },
  { id: "abudhabi", city: "Abu Dhabi", country: "UAE", lon: 54.37, lat: 24.45, kind: "market", note: "The Middle-East side of the remit, including Abu Dhabi University." },
  { id: "rajkot", city: "Rajkot", country: "India", lon: 70.8, lat: 22.3, kind: "hq", note: "Four years of B.Tech, then the desk the whole region ran from." },
  { id: "mumbai", city: "Mumbai", country: "India", lon: 72.88, lat: 19.08, kind: "visit", note: "Two weeks at TISS on higher-education administration, 2026." },
]

export type JourneyItem = {
  when: string
  title: string
  org: string
  /** One line. Use `lensed` only when the two audiences need different lines. */
  line?: string
  lensed?: Lensed
  current?: boolean
}

export const journey: JourneyItem[] = [
  {
    when: "Now",
    title: "Co-founder & full-stack engineer",
    org: "Yichalal.ai · Alga Alle",
    current: true,
    lensed: {
      builder: "Building Alga Alle end to end, and the AI delivery core at Yichalal.",
      business: "Running an AI & software partner for Ethiopian banks, schools, logistics and government.",
    },
  },
  {
    when: "2026",
    title: "International Certificate Programme, Higher Education Administration",
    org: "Tata Institute of Social Sciences, Mumbai",
    line: "Two weeks with higher-education leaders from 18 countries: governance, innovation, internationalisation.",
  },
  {
    when: "2025 to 26",
    title: "Business Development Manager, Africa & Middle East",
    org: "Bloomfield Innovations · UniRP",
    lensed: {
      builder: "Solution design, demos and customisation delivery for 200+ institutions.",
      business: "Opened a new region from zero: 200+ institution pipeline, first local team, contracts closed.",
    },
  },
  {
    when: "2024",
    title: "First African deployment",
    org: "Mount Kenya University · UniRP",
    line: "Joined as the technical person. That's how I ended up in sales.",
  },
  {
    when: "2023 to 24",
    title: "Software engineer",
    org: "ALX Africa (top 3%) · four remote internships",
    line: "Python, FastAPI, React and Node, in distributed teams.",
  },
  {
    when: "2021 to 25",
    title: "B.Tech Computer Science",
    org: "Marwadi University, Rajkot",
    line: "The first in my family to graduate. 8.69 CGPA, SII Scholar, hackathon winner, table tennis champion.",
  },
]

export const tools = ["Next.js", "TypeScript", "Node.js", "Python", "PostgreSQL", "AWS", "Docker", "LLM APIs", "HubSpot", "Figma"]

export const certifications = [
  { name: "ITEC: Higher Education Administration", url: "https://drive.google.com/file/d/17tMt4l5ugJ9WUlz3um9BFBTf3yqVV5ph/view" },
  { name: "ALX Back-End", url: "https://drive.google.com/file/d/1BVOzb_aSfIm0yKfBxxS_519TjaJxH2TI/view" },
  { name: "freeCodeCamp", url: "https://www.freecodecamp.org/certification/mulubrhan/responsive-web-design" },
  { name: "Coursera: Python", url: "https://www.coursera.org/account/accomplishments/certificate/49R8P5B2CF35" },
  { name: "Hackathon winner", url: "https://drive.google.com/file/d/1FjQI0X22Hb4nYxQ9VVa9OCUUgGLPGJ4N/view" },
]

/** What people hire me for. These are the choices in the contact brief. */
export const services = [
  { id: "mvp", title: "Build an MVP or product" },
  { id: "ai", title: "Automate work with AI" },
  { id: "erp", title: "Roll out campus or business systems" },
  { id: "gtm", title: "Take a tech product into Africa" },
]

/**
 * Gallery ("Field notes"). Files live in /public/gallery.
 * To add one: drop the file in, then add an entry to the right chapter.
 *   span: "tall" (portrait), "wide" (landscape), "hero" (big feature), "xtall" (very tall portrait)
 *   loop: true → a short muted clip that plays inline like a live photo (keep it under ~2 MB)
 */
export type GalleryItem = {
  type: "image" | "video"
  src: string
  poster?: string
  caption: string
  /** A short handwritten memory, shown under the open photo. */
  scribble?: string
  place?: string
  date?: string
  chapter: string
  span: "tall" | "wide" | "hero" | "xtall"
  loop?: boolean
}

export const galleryChapters = [
  {
    id: "mumbai",
    title: "Mumbai, 2026",
    intro:
      "Two weeks at TISS with higher-education leaders from 18 countries. This time I was on the other side of the table.",
  },
  {
    id: "rajkot",
    title: "Rajkot, the pipeline year",
    intro: "Where the Africa & Middle East pipeline was run, one follow-up at a time.",
  },
  {
    id: "marwadi",
    title: "Marwadi, 2021 to 2025",
    intro: "Four years of computer science, and more table tennis than strictly necessary.",
  },
  {
    id: "offclock",
    title: "Off the clock",
    intro: "The places in between.",
  },
]

export const gallery: GalleryItem[] = [
  // Mumbai, 2026
  {
    type: "video",
    src: "/gallery/video-2.mp4",
    poster: "/gallery/video-2-poster.png",
    caption: "Presenting at TISS: “Where the quality loop breaks”",
    place: "TISS, Mumbai",
    date: "2026",
    chapter: "mumbai",
    span: "hero",
  },
  {
    type: "image",
    src: "/gallery/tiss-certificate.jpg",
    caption: "Receiving the programme certificate at TISS",
    place: "TISS, Mumbai",
    date: "2026",
    chapter: "mumbai",
    span: "tall",
  },
  {
    type: "image",
    src: "/gallery/tiss-flags.jpg",
    scribble: "one of 18 flags, and I got to stand for this one",
    caption: "Ethiopia's flag among the 18 countries in the cohort",
    place: "TISS, Mumbai",
    date: "2026",
    chapter: "mumbai",
    span: "tall",
  },
  {
    type: "video",
    src: "/gallery/video-1.mp4",
    poster: "/gallery/video-1-poster.png",
    caption: "Mumbai 2026: the recap",
    place: "Mumbai",
    date: "2026",
    chapter: "mumbai",
    span: "wide",
  },
  // Rajkot
  {
    type: "image",
    src: "/gallery/rajkot-desk.jpg",
    scribble: "the international on a local team. they taught me a lot",
    caption: "The pipeline desk: HubSpot open, coffee within reach",
    place: "Rajkot",
    date: "2025",
    chapter: "rajkot",
    span: "tall",
  },
  {
    type: "image",
    src: "/gallery/dressed-for-the-occasion.jpg",
    caption: "Dressed for the occasion",
    chapter: "rajkot",
    span: "xtall",
  },
  // Marwadi
  {
    type: "image",
    src: "/gallery/graduation-gown.jpg",
    caption: "B.Tech Computer Science, done: 8.69 CGPA",
    place: "Marwadi University",
    date: "2025",
    chapter: "marwadi",
    span: "tall",
  },
  {
    type: "video",
    src: "/gallery/video-4.mp4",
    poster: "/gallery/video-4-poster.png",
    caption: "International students' graduation ceremony",
    place: "Marwadi University",
    date: "2025",
    chapter: "marwadi",
    span: "wide",
  },
  {
    type: "image",
    src: "/gallery/african-students-marwadi.jpg",
    caption: "Part of the African student community at Marwadi",
    place: "Marwadi University",
    chapter: "marwadi",
    span: "wide",
  },
  {
    type: "image",
    src: "/gallery/table-tennis-trophies.jpg",
    scribble: "we played every night, then again after breakfast, and skipped lunch",
    caption: "Sports Fiesta 2024 winner, MU Sports Fest 2025 runner-up",
    place: "Marwadi University",
    date: "2024–25",
    chapter: "marwadi",
    span: "wide",
  },
  {
    type: "video",
    src: "/gallery/video-3.mp4",
    scribble: "it's India's game, so I wanted to see it from their side",
    poster: "/gallery/video-3-poster.png",
    caption: "Cricket nets: still learning this one",
    chapter: "marwadi",
    span: "tall",
    loop: true,
  },
  {
    type: "image",
    src: "/gallery/mu-sports-fest-2025.jpg",
    caption: "On stage at MU Sports Fest 2025",
    place: "Marwadi University",
    date: "2025",
    chapter: "marwadi",
    span: "wide",
  },
  {
    type: "image",
    src: "/gallery/graduation-suit.jpg",
    caption: "Graduation day",
    place: "Marwadi University",
    date: "2025",
    chapter: "marwadi",
    span: "tall",
  },
  {
    type: "image",
    src: "/gallery/campus-fest-night.jpg",
    caption: "Campus fest night",
    chapter: "marwadi",
    span: "tall",
  },
  // Off the clock
  {
    type: "image",
    src: "/gallery/taj-mahal.jpg",
    caption: "A quiet minute at the Taj Mahal",
    place: "Agra",
    chapter: "offclock",
    span: "tall",
  },
  {
    type: "image",
    src: "/gallery/jaipur-hawa-mahal.jpg",
    caption: "Hawa Mahal",
    place: "Jaipur",
    chapter: "offclock",
    span: "tall",
  },
  {
    type: "image",
    src: "/gallery/jaipur-hawa-mahal-view.jpg",
    caption: "The view from the top of Hawa Mahal",
    place: "Jaipur",
    chapter: "offclock",
    span: "tall",
  },
  {
    type: "image",
    src: "/gallery/rajasthani-attire.jpg",
    scribble: "a long way from my comfort zone, and enjoying every bit of it",
    caption: "Full Rajasthani attire, sword included",
    place: "Rajasthan",
    chapter: "offclock",
    span: "tall",
  },
  {
    type: "image",
    src: "/gallery/coffee-friends.jpg",
    scribble: "our last coffee before everyone flew home. what we'd lived, what worried us, what came next",
    caption: "Coffee + friends + memories",
    chapter: "offclock",
    span: "tall",
  },
]
