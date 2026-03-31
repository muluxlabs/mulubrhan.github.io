import dynamic from "next/dynamic"
import Preloader from "@/components/preloader"
import Navigation from "@/components/navigation"

// Dynamic imports for below-the-fold sections (no SSR needed for these client components)
const Hero = dynamic(() => import("@/components/hero"), { ssr: false })
const About = dynamic(() => import("@/components/about"), { ssr: false })
const Projects = dynamic(() => import("@/components/projects"), { ssr: false })
const Experience = dynamic(() => import("@/components/experience"), { ssr: false })
const Contact = dynamic(() => import("@/components/contact"), { ssr: false })
const Footer = dynamic(() => import("@/components/footer"), { ssr: false })

export default function Home() {
  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-x-hidden">
      <Preloader />
      <Navigation />

      {/* Lightweight CSS background elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl animate-float" />
        <div
          className="absolute bottom-40 left-1/4 w-40 h-40 bg-cyan-500/10 rounded-full blur-2xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      {/* Grid background pattern */}
      <div
        className="fixed inset-0 opacity-10 pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
        <Footer />
      </main>
    </div>
  )
}
