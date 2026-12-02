# ThinkFrim website

Next.js 14 (App Router) + Tailwind CSS, built from the "Company-Design" Figma file.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

Pages: `/` (home), `/about` (incl. team + testimonials), `/contact`, `/projects`, `/projects/[slug]` (case studies).

**All copy, clients, team members, testimonials, figures and contact details are placeholders** — they live in
`lib/data.ts`, so replace them there.

Deploying on Vercel: set the project's **Root Directory** to `client`. Node 22 is pinned via `engines`.
