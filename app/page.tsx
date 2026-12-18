import Nav from "@/components/nav"
import Hero from "@/components/hero"
import Edge from "@/components/edge"
import Work from "@/components/work"
import Markets from "@/components/markets"
import Journey from "@/components/journey"
import Gallery from "@/components/gallery"
import Services from "@/components/services"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import CommandPalette from "@/components/command-palette"
import Effects from "@/components/effects"

// Everything is server-rendered: the page is readable the moment HTML arrives.
// Interactive pieces hydrate as small client islands.
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Edge />
        <Work />
        <Markets />
        <Journey />
        <Gallery />
        <Services />
        <Contact />
      </main>
      <Footer />
      <CommandPalette />
      <Effects />
    </>
  )
}
