# João Póvoa: Portfolio

Personal portfolio of João Póvoa, a back-end PHP developer. It presents my background, selected projects, skills, work experience and a WhatsApp contact link. The site content is in Brazilian Portuguese.

🔗 **Live site:** [my-website-alpha-beryl.vercel.app](https://my-website-alpha-beryl.vercel.app)

## Tech stack

- [Next.js 14](https://nextjs.org) (App Router, statically rendered)
- React 18 + TypeScript
- Tailwind CSS
- Framer Motion (animations) and react-vertical-timeline-component (experience timeline)
- Vercel (hosting, preview deployments and analytics)
- GitHub Actions (lint, type check and build on every push and pull request)

## Getting started

Requirements: Node.js 20 or later.

```bash
git clone https://github.com/gabrielpovoa/myWebsite.git
cd myWebsite
npm ci
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run lint     # ESLint (next/core-web-vitals)
npm run build    # production build
npm start        # serve the production build
```

No environment variables are required.

## Project structure

```
src/
├── app/            # root layout (metadata, fonts, providers) and the home page
├── components/     # one component per section: intro, about, projects, skill,
│                   # experience, contact, plus header, footer and theme switch
├── contexts/       # active section (header highlight) and light/dark theme
├── lib/
│   ├── data.ts     # all site content: nav links, experience, projects, skills
│   └── hooks/      # useSectionInView, which syncs the header with scrolling
└── type/           # shared TypeScript types
public/             # profile photo, project screenshots and CV.pdf
.github/workflows/  # CI pipeline
```

To update texts, projects or experience, edit `src/lib/data.ts`. The downloadable résumé is `public/CV.pdf`.

## Deployment

Vercel deploys automatically: every pull request gets a preview URL, and merges into `main` go to production. Check that the CI workflow passed on the pull request before merging.
