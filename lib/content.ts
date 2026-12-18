/**
 * Every fact on the site lives here. Update this file — not the components —
 * when something changes in your career.
 *
 * Many entries carry two versions of the same text:
 *   builder  → what an engineer / technical client wants to know
 *   business → what a founder / buyer / decision-maker wants to know
 * The "lens" switch on the site decides which one a visitor reads.
 */

export type Lensed = { builder: string; business: string }

export const profile = {
  name: "Mulubrhan Legesse",
  shortName: "Mulubrhan",
  location: "Addis Ababa, Ethiopia",
  timezone: "Africa/Addis_Ababa",
  email: "legesse.mulubrhan@gmail.com",
  status: "Open to freelance & contract work",
}

export const links = {
  linkedin: "https://www.linkedin.com/in/mulubrhan-legesse/",
  github: "https://github.com/muluxlabs",
  source: "https://github.com/muluxlabs/mulubrhan.github.io",
  /** Paste your Upwork profile URL here — the "Hire on Upwork" buttons appear automatically. */
  upwork: "https://www.upwork.com/freelancers/~01f70ba207fa31b7e2",
  /**
   * Optional: paths to CV PDFs placed in /public (e.g. "/cv/mulubrhan-engineer.pdf").
   * Remove phone numbers and referee details before publishing them.
   */
  cvBuilder: "",
  cvBusiness: "",
}

export const hero = {
  kicker: {
    builder: "Full-stack & AI engineer · co-founder",
    business: "Business development · international sales · technology",
  } satisfies Lensed,
  headline: {
    builder: ["I build technology", "because I've sold it."],
    business: ["I sell technology", "because I build it."],
  },
  intro: {
    builder:
      "Next.js, Node.js, Python, PostgreSQL and AWS, from an empty repository to live users, with the CI/CD set up myself. Two years as sole engineer on shipped products.",
    business:
      "I opened Africa & the Middle East for a campus-ERP company from a standing start: a 200+ institution pipeline across seven countries and the company's first in-market team.",
  } satisfies Lensed,
  closer:
    "Writing code is the easy part now. Knowing what to build, who it's for, and how to explain it is the part I bring.",
}

export const now = [
  { label: "Building", text: "Alga Alle, Ethiopia's verified travel & local-intelligence platform" },
  { label: "Co-running", text: "Yichalal.ai, an AI & software partner for Ethiopian enterprises" },
  { label: "Just back from", text: "TISS Mumbai: International Certificate Programme on Higher Education Administration" },
]

export const stats = [
  { value: 200, suffix: "+", label: "institutions in the pipeline I built" },
  { value: 7, suffix: "", label: "countries sold into, Africa → UAE" },
  { value: 3, suffix: "", label: "in-market reps hired & managed" },
  { value: 2, suffix: " yrs", label: "as sole engineer on live products" },
]

export const edge = {
  title: "Code is cheap now. Judgment isn't.",
  intro:
    "Anyone can generate code these days, me included, and I do it every day. What clients actually pay for is knowing which code to write, and being able to explain why in their terms.",
  points: [
    {
      title: "I've sat across the table",
      body: "Discovery calls, demos, negotiation and close with Vice Presidents, Registrars, Finance Heads and IT Directors in seven countries. I know what the buyer will ask before the first meeting.",
    },
    {
      title: "I ship the whole thing",
      body: "Schema, API, front end, infrastructure and release, with real users on the other end. AI makes me faster. It doesn't make the decisions.",
    },
    {
      title: "I explain it once",
      body: "Requirements come in clear and trade-offs go out in plain language. Technical constraints become something a Registrar or a founder can act on.",
    },
  ],
}

/** The "translation layer": the same piece of work, described for an engineer and for a decision-maker. */
export const translations: { context: string; builder: string; business: string }[] = [
  {
    context: "Mount Kenya University · UniRP",
    builder:
      "Moved grading scales, terminology and academic-calendar rules out of hard-coded defaults into per-country configuration.",
    business:
      "The university sees grades and terms exactly as the Kenyan system defines them, so the Registrar can sign off without a workaround.",
  },
  {
    context: "Alga Alle",
    builder: "LLM planning layer with vector retrieval over our own listings, plus a concierge recommendation flow.",
    business:
      "Travellers describe their trip in plain language and get an itinerary drawn from the platform's verified places.",
  },
  {
    context: "Yichalal.ai",
    builder: "Agentic workflows and document-processing pipelines that extract, classify and route records.",
    business:
      "Paperwork that banks, schools and government offices still handle by hand gets read, sorted and sent to the right desk.",
  },
  {
    context: "Release engineering",
    builder: "GitHub Actions CI/CD, Docker images, AWS EC2 / S3 / RDS and Supabase, all owned end to end.",
    business: "Every change passes the same automated checks before users see it, so weekly releases don't bring weekly surprises.",
  },
  {
    context: "Africa & Middle East pipeline",
    builder: "Prospect data enriched through Apollo.io and Hunter.io, segmented and sequenced in HubSpot.",
    business: "Before the first email went out, we knew which VP to call at which university and why they'd care.",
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
    role: "Co-founder · architect & sole engineer",
    period: "2024 to now",
    tags: ["Next.js", "Node.js", "PostgreSQL", "AWS", "LLM + vector retrieval"],
    hue: 150,
    live: "https://algalle.com/",
    builder: [
      "Architected end to end: Next.js/React front end, Node.js REST API, PostgreSQL schema, deployed on AWS and Vercel.",
      "AI planning layer on LLM APIs with vector retrieval turns natural-language prompts into personalised itineraries.",
      "Sole engineer across front end, back end, infrastructure and release, with GitHub Actions CI/CD and Docker.",
    ],
    business: [
      "Live with real users. The product changes weekly based on their feedback, not on a roadmap guess.",
      "Built around verified, local information: the gap a visitor to Ethiopia feels first.",
      "A concierge recommendation flow turns browsing into a planned trip.",
    ],
  },
  {
    id: "yichalal",
    name: "Yichalal.ai",
    tagline: "AI & software partner for Ethiopian enterprises",
    role: "Co-founder · delivery lead",
    period: "2024 to now",
    tags: ["Agentic workflows", "Document AI", "Python", "Node.js"],
    hue: 200,
    live: "https://www.yichalal.ai/",
    builder: [
      "Shipped the delivery core: agentic workflow automation and document-processing pipelines.",
      "Applied-AI modules for clients in banking, education, logistics and government.",
      "Also co-founded Global Education Pathways, a study-abroad consultancy, with its platform built in-house.",
    ],
    business: [
      "Clients across banking, education, logistics and government, sectors where paperwork and approvals slow everything down.",
      "Local context included: Amharic-speaking, Addis-based, and fluent in how Ethiopian institutions buy and adopt software.",
    ],
  },
  {
    id: "unirp",
    name: "UniRP, Africa & Middle East",
    tagline: "Taking a campus ERP into a new region from a standing start",
    role: "Business Development Manager · Bloomfield Innovations",
    period: "Apr 2025 to May 2026",
    tags: ["Campus ERP", "B2B sales", "Market entry", "Solution design"],
    hue: 38,
    builder: [
      "Technical voice on the company's first African deployment (Mount Kenya University, 2024): localised terminology, grading logic and academic-calendar rules.",
      "Ran requirement gathering, solution design and technical demos across a 200+ institution pipeline.",
      "Owned project management for customisation delivery between client stakeholders and engineering, from discovery to sign-off.",
    ],
    business: [
      "Opened the region and grew the pipeline to 200+ higher-education institutions across seven countries.",
      "Built the market model the Africa business still runs on: pricing, positioning and education-system localisation.",
      "Recruited and managed the first in-market team in Kenya, Uganda and Nigeria. Closed institutional ERP contracts.",
    ],
  },
  {
    id: "gep",
    name: "Global Education Pathways",
    tagline: "Study-abroad platform & consultancy",
    role: "Co-founder · engineer",
    period: "2024 to now",
    tags: ["Next.js", "Node.js", "REST API"],
    hue: 265,
    live: "https://global.edu.yichalal.ai/",
    code: "https://github.com/muluxlabs/Global-Education-Pathways",
    builder: [
      "Next.js front end over a Node.js REST API: browse universities, compare programmes, find scholarships.",
    ],
    business: [
      "A self-serve front door for the consultancy: students research programmes and scholarships before the first conversation.",
      "Built by someone who spent four years as an international student, then a year selling to universities.",
    ],
  },
]

export const builds = [
  {
    name: "Medical Image Analysis",
    blurb: "Abnormality detection on X-rays and MRIs: object detection that locates and classifies regions for clinicians.",
    tags: ["TensorFlow", "Python", "Computer vision"],
    image: "/images/project-medical-ai.jpg",
    code: "https://github.com/muluxlabs/Medical-Image-Analysis",
  },
  {
    name: "AI Portfolio Builder",
    blurb: "Generates CVs and portfolios from a person's goals, skills and experience using ML.",
    tags: ["Python", "React", "REST API"],
    image: "/images/project-ai-portfolio.jpg",
    code: "https://github.com/muluxlabs/AI-Driven-Portfolio-Builder",
  },
  {
    name: "BestWatch",
    blurb: "Movie streaming platform with ratings, favourites and playback across desktop and mobile.",
    tags: ["Flask", "Python", "JavaScript"],
    image: "/images/project-bestwatch.jpg",
    code: "https://github.com/muluxlabs/BestWatch",
  },
  {
    name: "Voice Change & Stream",
    blurb: "Real-time voice modulation with recording, storage and streaming in the browser.",
    tags: ["Web Audio API", "Node.js"],
    image: "/images/project-voice-stream.jpg",
    code: "https://github.com/muluxlabs/voice-change-store-stream",
  },
]

/** Map: lon/lat drive the position. */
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
  {
    id: "addis",
    city: "Addis Ababa",
    country: "Ethiopia",
    lon: 38.74,
    lat: 9.03,
    kind: "home",
    note: "Home base for Yichalal.ai and Alga Alle. Brought University of Gondar and Hawassa University leadership to Smart Campus Conclave 2025.",
  },
  {
    id: "nairobi",
    city: "Nairobi",
    country: "Kenya",
    lon: 36.82,
    lat: -1.29,
    kind: "market",
    note: "The company's first African deployment at Mount Kenya University, where I worked the localisation hands-on. Later, an in-market representative was recruited here.",
  },
  {
    id: "kampala",
    city: "Kampala",
    country: "Uganda",
    lon: 32.58,
    lat: 0.35,
    kind: "market",
    note: "In-market representative recruited and managed: outreach, qualification and local relationships.",
  },
  {
    id: "kigali",
    city: "Kigali",
    country: "Rwanda",
    lon: 30.06,
    lat: -1.94,
    kind: "market",
    note: "Higher-education institutions prospected and engaged as part of the regional pipeline.",
  },
  {
    id: "lagos",
    city: "Lagos",
    country: "Nigeria",
    lon: 3.38,
    lat: 6.52,
    kind: "market",
    note: "West-African foothold: an in-market representative hired, with the pipeline built from zero.",
  },
  {
    id: "portlouis",
    city: "Port Louis",
    country: "Mauritius",
    lon: 57.5,
    lat: -20.16,
    kind: "market",
    note: "Island market in the regional pipeline, part of taking the model beyond the African mainland.",
  },
  {
    id: "abudhabi",
    city: "Abu Dhabi",
    country: "UAE",
    lon: 54.37,
    lat: 24.45,
    kind: "market",
    note: "Middle-East remit. Engaged at leadership level with institutions including Abu Dhabi University.",
  },
  {
    id: "rajkot",
    city: "Rajkot",
    country: "India",
    lon: 70.8,
    lat: 22.3,
    kind: "hq",
    note: "Four years of B.Tech at Marwadi University (8.69 CGPA), then on-site at Bloomfield Innovations running the regional remit.",
  },
  {
    id: "mumbai",
    city: "Mumbai",
    country: "India",
    lon: 72.88,
    lat: 19.08,
    kind: "visit",
    note: "Two weeks at the Tata Institute of Social Sciences (TISS) in 2026 for the International Certificate Programme on Higher Education Administration, alongside representatives from 17 other countries, with field visits to IISER Pune and Whistling Woods International.",
  },
]

export type JourneyItem = {
  when: string
  sort: number
  kind: "work" | "venture" | "learning" | "milestone"
  title: string
  org: string
  where?: string
  /** Same text in both lenses → use `points`; different → use `lensed`. */
  points?: string[]
  lensed?: { builder: string[]; business: string[] }
  current?: boolean
}

export const journey: JourneyItem[] = [
  {
    when: "2024 to now",
    sort: 2026.9,
    kind: "venture",
    title: "Co-founder & full-stack engineer",
    org: "Yichalal.ai · Alga Alle",
    where: "Addis Ababa / remote",
    current: true,
    lensed: {
      builder: [
        "Architected and built Alga Alle end to end, live with real users.",
        "Shipped Yichalal's delivery core: agentic automation, document pipelines, applied-AI modules.",
      ],
      business: [
        "Co-founded an AI & software partner for enterprises in banking, education, logistics and government.",
        "Launched Alga Alle, plus Global Education Pathways, a study-abroad consultancy.",
      ],
    },
  },
  {
    when: "2026",
    sort: 2026.8,
    kind: "learning",
    title: "International Certificate Programme on Higher Education Administration",
    org: "Tata Institute of Social Sciences (TISS)",
    where: "Mumbai, India",
    points: [
      "Two weeks with higher-education representatives from 17 other countries on governance and leadership, innovation, and internationalisation: how universities are run, seen from the side I spent a year selling to.",
      "Diplomatic roundtable with diplomats from Russia, Norway, South Africa, Mexico and Indonesia on internationalisation and global partnerships.",
      "Field visits to IISER Pune, a leading research institute, and Whistling Woods International, a school for film, media and creative arts.",
    ],
  },
  {
    when: "Apr 2025 to May 2026",
    sort: 2025.3,
    kind: "work",
    title: "Business Development Manager, Africa & Middle East",
    org: "Bloomfield Innovations · UniRP campus ERP",
    where: "Rajkot, India → regional remit",
    lensed: {
      builder: [
        "Requirement gathering, solution design and technical demos across 200+ institutions.",
        "Project-managed customisation delivery between client stakeholders and engineering.",
      ],
      business: [
        "Opened the region: 200+ institution pipeline, seven countries, the market model the business runs on.",
        "Recruited the first in-market team (Kenya, Uganda, Nigeria). Full B2B cycle, contracts closed.",
      ],
    },
  },
  {
    when: "2025",
    sort: 2025.2,
    kind: "milestone",
    title: "Smart Campus Conclave 2025 (AIU × QS)",
    org: "International delegation",
    points: [
      "Sourced and hosted the international delegation: VP- and IT-Director-level leaders from University of Gondar, Hawassa University and peers across East Africa.",
    ],
  },
  {
    when: "2024",
    sort: 2024.5,
    kind: "milestone",
    title: "First African deployment",
    org: "Mount Kenya University · UniRP",
    points: [
      "Joined as the technical resource: localised terminology, grading and academic-calendar logic for the Kenyan system. This led to the sales role.",
    ],
  },
  {
    when: "2023 to 2024",
    sort: 2023.6,
    kind: "learning",
    title: "Software Engineering, back-end specialisation",
    org: "ALX Africa (Google-backed)",
    points: ["Top 3% completion rate at 70+ hours a week: C, Python, Linux and systems programming."],
  },
  {
    when: "May 2023 to Jan 2024",
    sort: 2023.4,
    kind: "work",
    title: "Python & web developer",
    org: "CodeClause · Oasis Infobyte · InternSavy · InternPe",
    where: "Remote",
    points: [
      "Python automation tools, data pipelines and FastAPI / Flask REST APIs for IT-consulting clients.",
      "React and Angular interfaces over Node.js services, in distributed Agile teams.",
    ],
  },
  {
    when: "2022 to 2024",
    sort: 2022.5,
    kind: "work",
    title: "Alumni advisor & interviewer",
    org: "Leaders of Tomorrow · Digital Exchange Programme",
    points: ["Invited back to interview and select candidates, and to mentor cohorts on digital careers and venture building."],
  },
  {
    when: "2021 to 2025",
    sort: 2021.5,
    kind: "learning",
    title: "B.Tech Computer Science, 8.69 CGPA",
    org: "Marwadi University, Rajkot",
    points: ["SII Scholar · hackathon winner · AIU table tennis champion."],
  },
]

export const toolbox: { group: string; side: "builder" | "business"; items: string[] }[] = [
  { group: "Frontend", side: "builder", items: ["React", "Next.js", "TypeScript", "Redux", "Tailwind", "Responsive UI"] },
  { group: "Backend", side: "builder", items: ["Node.js", "Express", "NestJS", "Python", "FastAPI", "Flask", "Django", "JWT / OAuth"] },
  { group: "Data", side: "builder", items: ["PostgreSQL", "MongoDB", "MySQL", "Prisma", "SQLAlchemy", "Schema design"] },
  { group: "Cloud & DevOps", side: "builder", items: ["AWS EC2 · S3 · RDS · Lambda", "Docker", "GitHub Actions", "Vercel", "Supabase", "Linux"] },
  { group: "AI", side: "builder", items: ["LLM APIs", "Agentic workflows", "Vector retrieval", "TensorFlow", "Computer vision", "Claude · Cursor · v0"] },
  { group: "Sales & GTM", side: "business", items: ["Full-cycle B2B", "Institutional sales", "New-market entry", "Technical demos", "Negotiation", "Team leadership"] },
  { group: "CRM & tools", side: "business", items: ["HubSpot", "Apollo.io", "Hunter.io", "Email campaigns", "Notion", "Figma"] },
  { group: "Sectors", side: "business", items: ["Higher ed & EdTech", "Fintech & banking", "Logistics", "Government", "Travel"] },
  { group: "Languages", side: "business", items: ["Amharic (native)", "English (C1)", "Hindi (conversational)"] },
]

export const certifications = [
  { name: "ALX Software Engineering, Back-End", url: "https://drive.google.com/file/d/1BVOzb_aSfIm0yKfBxxS_519TjaJxH2TI/view" },
  { name: "Responsive Web Design, freeCodeCamp", url: "https://www.freecodecamp.org/certification/mulubrhan/responsive-web-design" },
  { name: "Python Data Structures, Coursera", url: "https://www.coursera.org/account/accomplishments/certificate/49R8P5B2CF35" },
  { name: "Programming for Everybody, Coursera", url: "https://www.coursera.org/account/accomplishments/certificate/PFRN8ZBZARWR" },
  { name: "Hackathon winner, Marwadi University", url: "https://drive.google.com/file/d/1FjQI0X22Hb4nYxQ9VVa9OCUUgGLPGJ4N/view" },
  { name: "Leaders of Tomorrow Digital Exchange", url: "https://drive.google.com/file/d/1djAi9agVLZIPe3C18fE_VfGeX_Y0e9-J/view" },
]

export const services = [
  {
    id: "mvp",
    title: "Ship an MVP or product",
    body: "From idea or prototype to something live: Next.js, Node or Python, PostgreSQL, deployed with CI/CD you can keep running.",
    fit: "Founders who need one person who can scope, build and talk to users.",
  },
  {
    id: "ai",
    title: "Automate work with AI",
    body: "LLM features, agentic workflows and document pipelines that remove manual steps, built around how your team actually works.",
    fit: "Teams drowning in forms, emails, spreadsheets or repetitive decisions.",
  },
  {
    id: "erp",
    title: "Roll out campus & business systems",
    body: "ERP selection, localisation, requirements and stakeholder management, so the system fits the institution, not the other way round.",
    fit: "Universities, schools and organisations digitising operations.",
  },
  {
    id: "gtm",
    title: "Take a tech product into Africa",
    body: "Market model, pricing, positioning, local reps and the first institutional deals, from someone who has done it from zero.",
    fit: "SaaS and EdTech companies entering African and Middle-East markets.",
  },
]

export const process = [
  { step: "Call", text: "30 minutes on the problem, the users and what success looks like. No pitch." },
  { step: "Scope", text: "A short written plan: what I'd build first, what I'd skip, and why." },
  { step: "Build", text: "Weekly demos on a live URL. You see progress, not status reports." },
  { step: "Hand over", text: "Docs, CI/CD and a walkthrough, so your team owns it without me." },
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
      "Two weeks at the Tata Institute of Social Sciences on the International Certificate Programme on Higher Education Administration, with representatives from 17 other countries, on the other side of the table from the institutions I used to sell to.",
  },
  {
    id: "rajkot",
    title: "Rajkot, the pipeline year",
    intro: "Running Africa & the Middle East from a desk in Gujarat: HubSpot open, coffee within reach, follow-ups across seven countries.",
  },
  {
    id: "marwadi",
    title: "Marwadi, 2021 to 2025",
    intro: "Four years of computer science, a big African student family, and more table tennis than strictly necessary.",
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
    caption: "Sports Fiesta 2024 winner, MU Sports Fest 2025 runner-up",
    place: "Marwadi University",
    date: "2024–25",
    chapter: "marwadi",
    span: "wide",
  },
  {
    type: "video",
    src: "/gallery/video-3.mp4",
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
    caption: "Full Rajasthani attire, sword included",
    place: "Rajasthan",
    chapter: "offclock",
    span: "tall",
  },
  {
    type: "image",
    src: "/gallery/coffee-friends.jpg",
    caption: "Coffee + friends + memories",
    chapter: "offclock",
    span: "tall",
  },
]
