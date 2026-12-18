import { links, profile } from "@/lib/content"

export default function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden border-t hairline">
      <div className="mx-auto max-w-page px-5 pb-10 pt-20 sm:px-8">
        <p className="font-serif text-[clamp(3rem,11vw,10rem)] leading-[0.85] tracking-tight text-paper/[0.92]">
          Mulubrhan
          <br />
          <em className="text-accent">Legesse.</em>
        </p>
        <div className="mt-14 flex flex-col gap-6 border-t hairline pt-6 text-[13px] text-paper-mute md:flex-row md:items-center md:justify-between">
          <p>
            {profile.location} · <a href={`mailto:${profile.email}`} className="hover:text-paper">{profile.email}</a>
          </p>
          <div className="flex flex-wrap gap-5">
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
              LinkedIn
            </a>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
              GitHub
            </a>
            {links.upwork && (
              <a href={links.upwork} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
                Upwork
              </a>
            )}
            <a href={links.source} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
              Built by me in Next.js & TypeScript. View source
            </a>
          </div>
          <p className="font-mono text-[11px]">© {new Date().getFullYear()} · press Ctrl/⌘ K anywhere</p>
        </div>
      </div>
    </footer>
  )
}
