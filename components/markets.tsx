import SectionHead from "@/components/section-head"
import MarketsMap from "@/components/markets-map"

export default function Markets() {
  return (
    <section id="map" className="relative mx-auto max-w-page scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead
        label="ground covered"
        title={
          <>
            Seven countries.
            <br />
            <em className="text-accent">One very long year.</em>
          </>
        }
      >
        Worked on the ground, not from a spreadsheet. Tap a point.
      </SectionHead>
      <MarketsMap />
    </section>
  )
}
