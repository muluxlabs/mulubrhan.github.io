import type React from "react"
import type { Metadata, Viewport } from "next"
import { Caveat, Inter, Instrument_Serif, JetBrains_Mono, Noto_Serif_Ethiopic } from "next/font/google"
import { links, profile } from "@/lib/content"
import { addisLight } from "@/lib/addis"
import "./globals.css"

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" })
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
})
const hand = Caveat({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-hand", display: "swap" })
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" })
// Only for the name in its own script, so it isn't preloaded.
const geez = Noto_Serif_Ethiopic({ subsets: ["ethiopic"], weight: "500", variable: "--font-geez", display: "swap", preload: false })

const description =
  "Full-stack & AI engineer who has also opened a new market in sales. Mulubrhan Legesse builds products in Next.js, Node.js, Python and PostgreSQL, and knows the business they have to serve. Based in Addis Ababa, working worldwide."

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL if you add a custom domain; Vercel provides its own URL otherwise.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "http://localhost:3000"),
  ),
  title: {
    default: "Mulubrhan Legesse | Full-stack & AI engineer who understands the business",
    template: "%s · Mulubrhan Legesse",
  },
  description,
  keywords: [
    "Mulubrhan Legesse",
    "full-stack developer",
    "AI engineer",
    "Next.js developer",
    "Ethiopia software engineer",
    "ERP implementation",
    "business development Africa",
    "freelance developer",
  ],
  authors: [{ name: profile.name, url: links.linkedin }],
  openGraph: {
    type: "profile",
    title: "Mulubrhan Legesse | I build technology because I've sold it",
    description,
    siteName: "Mulubrhan Legesse",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mulubrhan Legesse | I build technology because I've sold it",
    description,
  },
}

export const viewport: Viewport = {
  themeColor: "#f3eee5",
}

// Runs before first paint: restores the visitor's lens, sets the Addis light and marks JS as available.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var l=localStorage.getItem('lens');if(l==='business'||l==='builder')d.setAttribute('data-lens',l)}catch(e){}try{d.setAttribute('data-light',(${addisLight.toString()})(Date.now()))}catch(e){}})()`

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Full-stack & AI Engineer · Co-founder",
  address: { "@type": "PostalAddress", addressLocality: "Addis Ababa", addressCountry: "ET" },
  alumniOf: ["Marwadi University", "ALX Africa"],
  knowsAbout: ["Next.js", "Node.js", "Python", "PostgreSQL", "AWS", "LLM applications", "ERP implementation", "B2B sales"],
  sameAs: [links.linkedin, links.github, links.upwork].filter(Boolean),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-lens="builder"
      suppressHydrationWarning
      className={`${sans.variable} ${serif.variable} ${mono.variable} ${hand.variable} ${geez.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </head>
      <body className="grain font-sans antialiased">{children}</body>
    </html>
  )
}
