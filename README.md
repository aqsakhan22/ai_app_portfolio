# AI + Flutter Portfolio

A production-ready, responsive portfolio for an AI Engineer / Flutter Developer, built with
Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion. Designed around the
site owner's dual discipline: an "AI panel" (training log) and a "Mobile panel" (phone
notification) connected by an animated data-flow line in the hero — the model becomes a
feature in the app.

## Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** for styling, with a custom token system (`tailwind.config.ts`)
- **Framer Motion** for scroll-reveal and micro-interactions
- **lucide-react** for icons
- Zero backend — fully static-friendly, deploys anywhere Next.js runs

## Project structure

```
app/
  layout.tsx      Fonts, metadata, global shell
  page.tsx         Composes all sections
  globals.css       Base styles, focus states, utility classes
components/
  Nav.tsx           Sticky header + mobile menu
  Hero.tsx          Signature split hero (AI log → app notification)
  About.tsx
  Skills.tsx        AI stack vs. Mobile stack
  Projects.tsx      Filterable project grid (All / AI / Mobile)
  Experience.tsx    Timeline
  Contact.tsx
  Footer.tsx
lib/
  data.ts           ALL editable content lives here
public/
  favicon.svg
  robots.txt
```

## 1. Content

All content in **`lib/data.ts`** is sourced from the CV you provided — name, role, bio,
skills, the 5 AI/GenAI projects, the 2 detailed Flutter apps, the "also published" list,
work history, and education. Nothing is invented.

Two things to finish before you deploy:
- `site.social.github` and `site.social.linkedin` in `lib/data.ts` are placeholders (`"#"`)
  — the source resume listed "LinkedIn" / "GitHub" as labels without the actual links, so
  add your real profile URLs there.
- Add a real `resume.pdf` to `public/` if you want the résumé link to work (see
  `Contact.tsx` / `ResumeLink`).

## 2. Run locally

Requires Node.js 18.18+ (Node 20 LTS recommended).

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

```bash
npm run build   # production build
npm run start   # run the production build locally
npm run lint     # lint
```

## 3. Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## 4. Deploy to Vercel

**Option A — Dashboard**
1. Go to [vercel.com/new](https://vercel.com/new) and import your GitHub repo.
2. Vercel auto-detects Next.js — no config needed. Click **Deploy**.
3. Every push to `main` redeploys automatically.

**Option B — CLI**
```bash
npm i -g vercel
vercel        # first deploy, follow prompts
vercel --prod # promote to production
```

No environment variables are required for the base site. If you later wire up a contact
form or CMS, add secrets in **Vercel → Project → Settings → Environment Variables**.

## Design notes

- **Palette:** ink (`#0B0E14`) base with two accent colors — `ai` (`#7C9EFF`, indigo) and
  `mobile` (`#43D9A3`, teal-green) — used consistently to tag which discipline a piece of
  content belongs to (skills, project tags, experience tags).
- **Type:** Space Grotesk for display headings, Inter for body copy, JetBrains Mono for
  labels, tags, and code-flavored UI (all loaded via `next/font/google`, self-hosted by
  Next.js — no external font requests at runtime).
- **Motion:** respects `prefers-reduced-motion` globally (see `globals.css`); all
  scroll-reveal animations run once (`viewport={{ once: true }}`) rather than replaying.
- **Accessibility:** visible focus rings, semantic headings, sufficient color contrast on
  the dark background, alt-free decorative SVGs marked appropriately.

## Customizing the palette

All colors are defined once in `tailwind.config.ts` under `theme.extend.colors`. Change
`ai` and `mobile` there to re-theme the entire site.
