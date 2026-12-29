# Mulubrhan Legesse: portfolio

Personal site (warm paper palette, handwritten notes in Caveat) for **Mulubrhan Legesse**, a full-stack & AI engineer who has also opened a new market in sales.
Next.js 14 (App Router) · TypeScript · Tailwind CSS. No animation libraries; motion is CSS plus a few small client components.

## What's on the page

- **Builder ⇄ Business lens.** One switch re-reads the whole site: headline, case studies, journey lines and accent colour (forest green or terracotta). Both versions are server-rendered and toggled by CSS (`html[data-lens]`), so there's no flash and no extra JS.
- **Addis light.** The paper follows the real sun over Addis Ababa: dawn, day, dusk, lamp-lit night (`lib/addis.ts`). Click the handwritten line in the hero to peek at another hour.
- **Ethiopian clock.** Tap the time to see it, and the date, the way they're counted at home.
- **Real handwriting.** The name is traced from pen on paper and writes itself (`components/ink.tsx`). The portrait turns over.
- **First cup.** A sent message is answered with a poured coffee.
- **Rally.** The ball on the footer line starts a table tennis game, first to five.
- **Translation layer.** The same work explained once for engineers and once for decision-makers.
- **Case viewer.** Featured projects with generative SVG covers.
- **Markets map.** An interactive SVG of the seven countries and the places behind them.
- **Journey.** Six one-line milestones, tools and certificates.
- **Field notes.** A gallery in chapters with a bento layout, inline "live" clips, and a lightbox with filmstrip, keyboard and swipe support.
- **30-second brief.** Visitors pick a need and a stage, get a suggested first step, and can send it as a pre-filled message.
- **Command menu.** Press `Ctrl/⌘ + K` anywhere.

## Updating content

Everything lives in [`lib/content.ts`](lib/content.ts): profile, links, case studies, journey, map places, the needs offered in the contact brief, and gallery.
You shouldn't need to touch the components to update the site.

- **Upwork / CV links:** fill in `links.upwork`, `links.cvBuilder`, `links.cvBusiness`. Buttons appear automatically.
- **Back of the portrait:** add lines to `portrait.note` and `portrait.taken`.
- **Handwritten gallery notes:** add `scribble: "..."` to any gallery entry.
- **Gallery:** put the file in `public/gallery/`, then add an entry to the `gallery` array (pick a `chapter` and a `span`).

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build
```

### Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Contact form delivery via [Web3Forms](https://web3forms.com) |
| `NEXT_PUBLIC_SITE_URL` | Optional: canonical URL for link previews if you use a custom domain |

## Contact

[LinkedIn](https://www.linkedin.com/in/mulubrhan-legesse/) · [GitHub](https://github.com/muluxlabs) · legesse.mulubrhan@gmail.com

© Mulubrhan Legesse. All rights reserved.
