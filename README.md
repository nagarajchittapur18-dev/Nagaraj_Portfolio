# Nagaraj Shankrappa Chitapur — Developer Portfolio

A modern, responsive personal developer portfolio built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Features

- Dark midnight-navy cyber-editorial design with electric cyan/cobalt accents, `Anton` display typography, `Caveat` script accents, and `Poppins` UI copy
- Animated hexagonal **NC** monogram favicon and sticky navigation with scroll-spy active highlighting & responsive mobile drawer
- Full-viewport Hero section with subtle grid overlay, `PORTFOLIO` watermark, typing role animation, action buttons, social links, and glowing portrait placeholder frame
- About Me section with rotating neon profile card, career objective, education preview, verified highlights bar, and 4-column focus grid
- Technical Skills section featuring an interactive **3D Coverflow Carousel** plus a complete 6-category skill matrix (no invented skill percentages)
- High-contrast **Featured Projects** showcase band with a featured major project card, 3-column project grid, and interactive feature detail modal
- Modern **Education** timeline, **Internships & Experience** cards, and **Certifications** cards with image & credential placeholders
- Validated **Contact Form** wired for real submission via Formspree or Web3Forms (no fake success messages!) with honest status feedback and `mailto:` fallback
- Accessible motion respecting `prefers-reduced-motion`

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Personalizing Your Portfolio

All personal data, links, and media paths are centralized:

| What to Update | File |
| --- | --- |
| Name, bio, email, GitHub, LinkedIn, profile photo path, resume path | `src/data/personalInfo.ts` |
| Project descriptions, screenshots, GitHub URLs, live demo URLs | `src/data/projects.ts` |
| Skills list and carousel items | `src/data/skills.ts` |
| Certificate images and verification URLs | `src/data/certifications.ts` |

### Replacing Placeholders

1. **Profile photo**: Save your photo at `public/images/profile.jpg` and set `profileImage: '/images/profile.jpg'` in `src/data/personalInfo.ts`.
2. **Resume PDF**: Replace `public/resume/Nagaraj_Chitapur_Resume.pdf` with your latest resume.
3. **Certificates**: Place images in `public/images/` and set `imageUrl` in `src/data/certifications.ts`.
4. **Project screenshots**: Place screenshots in `public/images/` and set `imageUrl` in `src/data/projects.ts`.

### Enabling Live Contact Form Delivery

Copy `.env.example` to `.env` and configure **one** provider:

- `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/yourFormId`
- `VITE_WEB3FORMS_KEY=your_public_access_key`

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Vercel automatically detects Vite (`npm run build` → `dist`).
4. Add `VITE_FORMSPREE_ENDPOINT` or `VITE_WEB3FORMS_KEY` in Vercel Project Settings → Environment Variables if using live form delivery.
5. Deploy!
