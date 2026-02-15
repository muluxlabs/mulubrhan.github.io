# MuluxLabs - Portfolio

A modern, futuristic portfolio website for **Mulubrhan Legesse** — Software Engineer specializing in AI, SaaS, ERP Implementation, and Full-Stack Web Development. Built with Next.js, GSAP animations, and Tailwind CSS.

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com)

---

## Table of Contents

- [Introduction](#introduction)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Usage](#usage)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

---

## Introduction

This portfolio showcases the professional work, technical skills, and career journey of Mulubrhan Legesse. Designed with a futuristic dark aesthetic, the site features smooth scroll-triggered animations, an interactive particle-network hero background, categorized skills with tabbed navigation, a curated project gallery, a professional timeline, and a fully functional contact form powered by Web3Forms.

The website is designed to leave a lasting impression on recruiters, collaborators, and prospective clients.

---

## Features

- **Animated Preloader** — Branded loading sequence with a GSAP-powered progress bar.
- **Interactive Hero Section** — Canvas-based particle network animation that reacts to mouse movement, with a professional profile photo and call-to-action buttons.
- **About & Skills** — Categorized skills across Frontend, Backend, and Business domains with tabbed navigation and animated skill cards.
- **Project Gallery** — Nine featured projects with hover animations, technology tags, and links to GitHub repositories and live demos.
- **Work Experience Timeline** — Professional history with animated timeline entries, education details, and certifications.
- **Trusted Clients Showcase** — Highlighted client partnerships including Bloomfield Innovations and Yichalal.ai.
- **Contact Form** — Fully functional form with field validation, direct Web3Forms integration, and a polished success acknowledgment popup.
- **Smooth Scrolling** — Lenis-powered smooth scroll with GSAP ScrollTrigger animations throughout all sections.
- **Responsive Design** — Mobile-first layout that adapts seamlessly across all screen sizes.
- **Dark Theme** — Consistent futuristic dark palette with blue and cyan accent colors.

---

## Tech Stack

| Category       | Technology                                                |
| -------------- | --------------------------------------------------------- |
| Framework      | [Next.js 14](https://nextjs.org) (App Router)            |
| Language       | [TypeScript](https://typescriptlang.org)                  |
| Styling        | [Tailwind CSS](https://tailwindcss.com), shadcn/ui        |
| Animations     | [GSAP](https://gsap.com), ScrollTrigger, Framer Motion    |
| Smooth Scroll  | [@studio-freight/lenis](https://lenis.darkroom.engineering)|
| Form Handling  | [Web3Forms](https://web3forms.com)                        |
| Icons          | [Lucide React](https://lucide.dev)                        |
| Deployment     | [Vercel](https://vercel.com)                              |

---

## Project Structure

```
muluxlabs-portfolio/
├── app/
│   ├── globals.css           # Global styles and design tokens
│   ├── layout.tsx            # Root layout with fonts and metadata
│   └── page.tsx              # Main page composing all sections
├── components/
│   ├── about.tsx             # About, skills, and clients section
│   ├── contact.tsx           # Contact form with Web3Forms
│   ├── experience.tsx        # Work experience timeline
│   ├── footer.tsx            # Site footer with quick links
│   ├── hero.tsx              # Hero with canvas particle animation
│   ├── navigation.tsx        # Responsive top navigation bar
│   ├── preloader.tsx         # Animated loading screen
│   ├── projects.tsx          # Project gallery grid
│   ├── theme-provider.tsx    # Dark theme provider
│   └── ui/                   # shadcn/ui component library
├── public/
│   └── images/               # Project screenshots and profile photo
├── lib/
│   └── utils.ts              # Utility functions
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) version 18 or higher
- [pnpm](https://pnpm.io) package manager (recommended)

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/muluxlabs/mulubrhan.github.io.git
   cd mulubrhan.github.io
   ```

2. **Install dependencies:**

   ```bash
   pnpm install
   ```

3. **Set up environment variables:**

   Create a `.env.local` file in the project root:

   ```env
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
   ```

   Obtain a free access key at [web3forms.com](https://web3forms.com).

4. **Start the development server:**

   ```bash
   pnpm dev
   ```

5. **Open the application:**

   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
pnpm build
pnpm start
```

---

## Environment Variables

| Variable                           | Required | Description                                    |
| ---------------------------------- | -------- | ---------------------------------------------- |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Yes      | Public access key for Web3Forms contact form    |

---

## Usage

The portfolio is a single-page application divided into the following navigable sections:

1. **Home** — Hero introduction with animated background and profile photo.
2. **About** — Professional background, categorized skills (Frontend, Backend, Business), and trusted clients.
3. **Skills** — Quick-link navigation directly to the skills subsection.
4. **Projects** — Browse featured projects with links to source code and live demos.
5. **Experience** — Professional timeline, education, and certifications.
6. **Contact** — Submit inquiries through the validated contact form.

Navigation is available via the fixed top bar on desktop and the hamburger menu on mobile. All sections feature scroll-triggered entrance animations.

---

## Contributing

Contributions, suggestions, and feedback are welcome. To contribute:

1. Fork the repository.
2. Create a feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Commit your changes with clear, descriptive messages:
   ```bash
   git commit -m "Add: description of your changes"
   ```
4. Push to your branch:
   ```bash
   git push origin feature/your-feature-name
   ```
5. Open a Pull Request with a detailed description of the changes.

### Guidelines

- Follow existing code conventions and project structure.
- Ensure all changes are responsive and accessible.
- Test on both desktop and mobile viewports before submitting.
- Do not commit environment variables or sensitive credentials.

---

## License

This project is proprietary software developed by Mulubrhan Legesse / MuluxLabs. All rights reserved. Unauthorized reproduction, distribution, or modification without explicit written permission is prohibited.

---

## Contact

- **Email:** [legesse.mulubrhan@gmail.com](mailto:legesse.mulubrhan@gmail.com)
- **LinkedIn:** [linkedin.com/in/mulubrhan-legesse](https://www.linkedin.com/in/mulubrhan-legesse/)
- **GitHub:** [github.com/muluxlabs](https://github.com/muluxlabs)
- **Portfolio:** [muluxlabs.github.io/Portfolio](https://muluxlabs.github.io/Portfolio/)
