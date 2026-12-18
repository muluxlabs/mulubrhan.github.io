import SectionHead from "@/components/section-head"
import MarketsMap from "@/components/markets-map"

export default function Markets() {
  return (
    <section id="map" className="relative mx-auto max-w-page scroll-mt-20 px-5 py-28 sm:px-8 sm:py-36">
      <SectionHead
        index="03"
        label="Ground covered"
        title={
          <>
            Seven countries.
            <br />
            <em className="text-accent">One very long year.</em>
          </>
        }
      >
        I&apos;ve worked these markets on the ground, not from a spreadsheet: deployments, demos, local hires and
        leadership-level meetings. Hover or tap a point to see what happened there.
      </SectionHead>
      <MarketsMap />
    </section>
  )
}
