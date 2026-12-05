# Promotion and discoverability checklist

One-time steps after the new site is merged and live. Nothing here needs code changes unless noted.

## 1. Google Search Console

1. Go to <https://search.google.com/search-console> and **Add property → Domain** → `connorgosell.com`.
2. Verify with the **DNS TXT record** it gives you. Add it wherever your DNS is managed (Netlify DNS: Domains → connorgosell.com → DNS records).
   - Alternative: use the **URL prefix** property with the HTML tag method and paste the token into `googleSiteVerification` in `src/data/site.ts`.
3. **Sitemaps** → submit `https://connorgosell.com/sitemap-index.xml`.
4. **URL Inspection** → request indexing for `/`, `/about/`, `/projects/` and the three featured project pages.
5. Check back in about a week: Pages report (indexed vs not), Enhancements (Breadcrumbs, FAQ) and Performance.

## 2. Bing Webmaster Tools (feeds Copilot and other AI assistants)

1. Go to <https://www.bing.com/webmasters> → **Import from Google Search Console** (fastest; it copies verification and sitemaps).
   - Or add the site manually and paste the `msvalidate.01` token into `bingSiteVerification` in `src/data/site.ts`.
2. Confirm the sitemap is listed.
3. **IndexNow** runs automatically on every production deploy (see the build log line `IndexNow: submitted N URLs`). In Bing Webmaster Tools → IndexNow you can see the submissions.

## 3. Validate

- Rich results: <https://search.google.com/test/rich-results> on `/`, `/about/` and a project page.
- Schema: <https://validator.schema.org> on the same pages.
- Social cards: paste a URL into LinkedIn's Post Inspector (<https://www.linkedin.com/post-inspector/>) to refresh the preview image.
- Lighthouse: Chrome DevTools → Lighthouse → mobile, on `/` and a project page.
- Security headers: <https://securityheaders.com/?q=connorgosell.com>.

## 4. Link the site from everywhere you control

Consistent links and naming ("Connor Gosell") are what connect everything into one entity for search engines and LLMs.

- [ ] **GitHub profile**: set Website to `https://connorgosell.com`, and add the profile README in `docs/github-profile-readme.md` (create a public repo named `cgosell` with that file as `README.md`).
- [ ] **LinkedIn**: add `https://connorgosell.com` under Contact info → Website (type: Personal), and in the Featured section.
- [ ] **gosellgardens.com** footer: `Built by <a href="https://connorgosell.com">Connor Gosell</a>`.
- [ ] **allroundcontractingllc.com** footer: same.
- [ ] **snowloco.com** footer: same.
- [ ] **minnesotaarborvitae.com** and **kirillkaprizov.com** footers: same.
- [ ] On each business site, if it has JSON-LD, add `"founder": {"@type": "Person", "name": "Connor Gosell", "url": "https://connorgosell.com/"}`.
- [ ] City of Inver Grove Heights: if the Planning Commission page lists members with links, ask whether it can link to your site (optional).

## 5. Keep it fresh

- Update `src/data/now.ts` every month or two. A dated /now page is a cheap freshness signal.
- Publish the draft posts after editing them (`draft: false`). One real post every month or two beats a big burst.
- When you finish a project milestone, update its `results` and `status`.
- Keep `HSTS` as is for a few months; if everything stays on HTTPS you can add `; preload` and submit to <https://hstspreload.org> (hard to undo, so only when sure).
