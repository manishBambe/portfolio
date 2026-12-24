# Manish Bambeshwar · Portfolio

Next.js (App Router), TypeScript, Tailwind CSS 4 and Motion. Fully static.

## Run locally

Needs Node 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run typecheck
npm run build && npm start
```

## Update content

| What | Where |
|------|-------|
| Text, projects, skills, experience, links | `lib/content.ts` |
| About paragraph and principles | `app/page.tsx` |
| Resume | replace `public/Manish_Bambeshwar_Resume.pdf` |
| Photo | `public/me.jpg` and the background-free `public/me-cutout.webp` |
| Project screenshots | `public/projects/`, then set `image` on the project |
| Colours | `@theme` block in `app/globals.css` |

The downloadable resume is public once deployed, including any phone number in it.

## Push to GitHub

1. Create an empty public repository at https://github.com/new named `portfolio`
   (no README, no .gitignore).
2. In this folder:

```bash
git init -b main
git add .
git commit -m "Portfolio website"
git remote add origin https://github.com/manishBambe/portfolio.git
git push -u origin main
```

## Deploy to Vercel

1. Sign in at https://vercel.com with GitHub.
2. **Add New → Project**, then import `portfolio`.
3. Keep the detected Next.js settings and click **Deploy**.

Every later `git push` redeploys. Canonical URL, sitemap and social preview use
the Vercel production domain automatically. With a custom domain, add it under
**Settings → Domains**, set `NEXT_PUBLIC_SITE_URL=https://your-domain` in
**Settings → Environment Variables**, and redeploy.

After deploying, add the live URL to your GitHub profile, LinkedIn and resume.
