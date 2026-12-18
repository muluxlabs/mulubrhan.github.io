import { edge } from "@/lib/content"
import SectionHead from "@/components/section-head"
import Translator from "@/components/translator"

export default function Edge() {
  return (
    <section id="edge" className="relative mx-auto max-w-page scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead
        label="what sets me apart"
        title={
          <>
            Code is cheap now.
            <br />
            <em className="text-accent">Judgment isn&apos;t.</em>
          </>
        }
      >
        {edge.intro}
      </SectionHead>
      <Translator />
    </section>
  )
}
