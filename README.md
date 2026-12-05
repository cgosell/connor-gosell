# connorgosell.com

Personal site of Connor Gosell: projects, writing, experience and community work.
Built with [Astro](https://astro.build) as static HTML, deployed on Netlify.

## Local development

Requires Node 20.3+ (Netlify builds with Node 22).

```bash
npm install
npm run dev        # http://localhost:4321  (also regenerates public/resume.pdf)
npm run build      # production build into dist/
npm run preview    # serve dist/ locally
npm run check      # type-check .astro and .ts files
```

After your first `npm install`, commit the generated `package-lock.json` so Netlify builds are reproducible.

Drafts and "Preview only" notes are shown in `npm run dev` and on Netlify **deploy previews**, never in production
(`SHOW_DRAFTS` in `src/data/site.ts` keys off Netlify's `CONTEXT`).

## Where things live

| What | File |
|---|---|
| Name, tagline, links, businesses, verification tokens | `src/data/site.ts` |
| Resume (HTML page **and** PDF) | `src/data/resume.json` ([JSON Resume](https://jsonresume.org/schema) format) |
| /now page and home "building now" list | `src/data/now.ts` |
| Project case studies | `src/content/projects/*.mdx` |
| Blog posts | `src/content/writing/*.mdx` |
| Static page list (OG images, llms.txt) | `src/data/pages.ts` |
| Styles and dark mode | `src/styles/global.css`, `public/theme.js` |
| JSON-LD schema | `src/lib/schema.ts` (+ per-page in each page) |
| llms.txt / llms-full.txt | `src/lib/llms.ts` |
| OG image template | `src/lib/og.ts` |
| Security headers, build settings | `netlify.toml` |
| AI crawler policy | `public/robots.txt` |

## Add a blog post

Create `src/content/writing/my-post-slug.mdx`:

```mdx
---
title: A clear, specific title
description: One or two sentences. Used for meta description, RSS and link previews.
pubDate: 2027-01-15
draft: false            # true = visible only in dev and deploy previews
tags: [Supabase, IoT]
projects: [greenhouse-monitoring]   # links the post and the project pages both ways
---

Write in Markdown. Link to projects like [this](/projects/snowloco/).
```

The URL is `/writing/my-post-slug/`. RSS, sitemap, OG image, JSON-LD and llms.txt update automatically.

## Add a project

Create `src/content/projects/my-project.mdx`. Copy the frontmatter from an existing project; the important fields:

- `summary`: one entity-first sentence ("Connor Gosell built X, which…"). It's the meta description, the card text and the llms.txt line.
- `featured: true` + `order` controls the home page and ordering.
- `status`, `role`, `started`, `url`, `org` (a key from `ORGS` in `site.ts`), `stack`, `results`, `next`, `related`.
- `todo`: notes that show only in previews. Delete them as you fill things in.
- Screenshots: put images in `src/assets/projects/` and set `cover: ../../assets/projects/my-shot.png` and `coverAlt`. Astro resizes and converts them to modern formats.

Architecture diagrams use the shared component so they all look the same and follow dark mode:

```mdx
import Diagram from '../../components/Diagram.astro';

<Diagram
  caption="One sentence describing the flow."
  columns={[
    { title: 'Client', nodes: [{ id: 'a', label: 'Browser', sub: 'optional detail' }] },
    { title: 'Backend', nodes: [{ id: 'b', label: 'API' }] },
  ]}
  edges={[{ from: 'a', to: 'b', label: 'HTTPS' }]}
/>
```

Keep public case studies free of secrets, customer data and details of how systems are secured.

## Update the resume

Edit `src/data/resume.json`. The `/experience/` page and `/resume.pdf` (built by `scripts/build-resume-pdf.mjs`)
both read it, so they never drift apart. Run `npm run resume:pdf` to regenerate the PDF on its own.
`meta.todo` items show as a preview-only note on the experience page.

## SEO and AI discoverability

- Every page sets a unique title, description, canonical URL, Open Graph and Twitter tags, and a generated OG image (`/og/<path>.png`).
- JSON-LD: Person, WebSite, an Organization per business (with `founder` pointing to the Person), ProfilePage, BlogPosting, SoftwareApplication/WebSite per project, BreadcrumbList and FAQPage.
- `/llms.txt` and `/llms-full.txt` give LLMs a plain, factual summary.
- `/sitemap-index.xml`, `/rss.xml`, `/robots.txt`.
- IndexNow: `netlify/plugins/indexnow` submits sitemap URLs after each production deploy. The key file is `public/3ddd0bd05cda99f34b0a6c20ffdcf323.txt` (public by design).

See `docs/promotion-checklist.md` for one-time setup steps (Search Console, Bing, profile links).

## Security headers

Set in `netlify.toml`: CSP (`script-src 'self'`, no inline scripts; that's why the theme script lives in
`public/theme.js`), HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, COOP.
If you add a third-party script or embed, update the CSP. Netlify's preview drawer on deploy previews may be blocked
by the CSP; that only affects previews.
