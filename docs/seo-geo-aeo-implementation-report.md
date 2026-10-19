# SEO, GEO, and AEO implementation report

Date: 19 October 2026  
Site: https://harshityadav.dev  
Repository: this Next.js 15 App Router project

This report records what was verified in the repository and in the production build. It does not assign a new SEO, GEO, or AEO score. The live deployment was not updated by this work.

## 1. Issues discovered

The public site is a Next.js 15 app. Metadata is built in `src/config/Meta.tsx` and pages render as static HTML.

Verified defects:

- `siteConfig.url` preferred `NEXT_PUBLIC_URL`, whose documented value is `http://localhost:3000`. Production HTML therefore emitted localhost canonicals, Open Graph URLs, and image URLs.
- Blog posts and project case studies did not set `alternates.canonical`. They inherited the homepage canonical from the root layout.
- `/journey` and `/journey/certificates` were missing from the metadata map, so they reused the homepage title and description.
- There was no `robots.ts` or `sitemap.ts`.
- Project cards rendered the hover label "View Project" as an `h1`. The contact heading was an `h2`. Markdown `h1` elements were rendered as `h1` on pages that already had a title `h1`.
- Blog hover previews used empty `alt` text.
- Twitter metadata used `@HxshitYadav`. The homepage hero links to `https://x.com/HxrshitYadav`.
- The footer YouTube link pointed at `https://youtube.com`, not the channel linked from the hero.
- `/journey` was reachable from the command palette, not from a normal footer link.
- The 12 MDX case studies are published, but their GitHub and live URLs belong to `ramxcodes` / `ramx.in` (and one to pasandidaurat.com). `src/config/Projects.tsx` lists only ResuMate and Snipr, both with `details: false`, and those two do not have matching case-study routes.
- No JSON-LD was present.
- There is no automated test runner in the project. Core Web Vitals, Search Console, and backlinks were not measured.

## 2. Root causes

One metadata helper baked the environment URL into every tag, and dynamic routes did not override the canonical. Journey pages called that helper with paths that were not in the map, so the homepage copy was the fallback. Case studies were template content left `isPublished: true`, separate from the two projects this site actually lists.

## 3. Files changed

- `src/lib/site.ts` — production origin, canonical builder, profile URLs, schema objects, and the case-study ownership check.
- `src/lib/jsonld.ts` — re-exports those schema builders.
- `src/config/Meta.tsx` — route metadata, including journey and certificates.
- `src/app/layout.tsx` — title template and Person/WebSite JSON-LD.
- `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/llms.txt/route.ts`.
- `src/app/blog/[slug]/page.tsx`, `src/app/projects/[slug]/page.tsx`, `src/app/projects/page.tsx`, `src/app/work-experience/page.tsx`, `src/app/links/page.tsx`.
- `src/app/journey/page.tsx`, `src/app/journey/certificates/page.tsx`.
- `src/components/seo/JsonLd.tsx`.
- Heading, alt text, byline, and footer link updates in the components listed in the Git diff.
- `src/config/ChatPrompt.ts` — X handle aligned with the hero link.
- `scripts/validate-seo.ts`, `scripts/check-rendered-seo.mjs`.
- `package.json` — `seo:check` script.
- `tsconfig.json` — excludes `scripts` so the Node checker is not part of the Next.js typecheck.

## 4. Changes implemented

- Production builds ignore a localhost `NEXT_PUBLIC_URL` and use `https://harshityadav.dev`. A non-local `https` origin is still honored. Development can keep localhost.
- Every metadata helper sets that page's own canonical and matching `og:url`. Open Graph images resolve against the production origin.
- Homepage canonical and sitemap URL are `https://harshityadav.dev` with no trailing slash, matching Next.js while `trailingSlash` is off.
- Titles for inner pages use the `%s | Harshit Yadav` template. Journey and certificates have their own titles and descriptions, taken from the visible page copy.
- `/links` stays `noindex` and is omitted from the sitemap.
- `robots.txt` allows `/` and points at `https://harshityadav.dev/sitemap.xml`. No AI crawler is blocked. `robots.txt` is not access control.
- The sitemap lists the 10 public paths and the two published on-site essays. It does not list `/links` or the 12 template case studies.
- Those 12 case studies still render, so existing URLs do not 404. Each now canonicalizes to its own URL and sends `noindex, follow`. They are not added to the projects grid, because they are not Harshit's listed work.
- ResuMate and Snipr remain the projects index. Their live URLs are also in `ItemList` JSON-LD.
- Person and WebSite JSON-LD use the hero profile URLs, the about description, `hello@harshityadav.dev`, and `/assets/avatar.png`.
- Essays get `BlogPosting` JSON-LD from frontmatter, a breadcrumb list for Blog and the essay, and a visible "Harshit Yadav" byline next to the existing date.
- Work experience gets an `ItemList` of the roles already rendered on that page.
- One `h1` remains on the checked pages. The project hover label is a `span`. Contact's heading is an `h1` at the same size.
- Footer links include Work and Journey. Journey links to certificates. The footer YouTube URL matches the hero channel.
- `/llms.txt` lists the same public pages and essays. It does not grant indexing or citations.

No FAQ schema was added. The site does not have a visible FAQ, and a portfolio FAQ rich result should not be promised.

The tutorial essay was not rewritten. Its title, description, date, and section structure were already specific.

## 5. Routes covered

Indexable and in the sitemap:

- `/`
- `/projects`
- `/blog`
- `/blog/entry-level-jobs-are-disappearing`
- `/blog/why-watching-300-hours-of-tutorials-made-me-a-worse-developer`
- `/work-experience`
- `/contact`
- `/resume`
- `/gears`
- `/setup`
- `/journey`
- `/journey/certificates`

Noindex, still reachable:

- `/links`
- `/projects/appwrite-mcp-server`
- `/projects/chill-guy`
- `/projects/fest-x`
- `/projects/intent-js`
- `/projects/moonstone-fest`
- `/projects/notesbuddy`
- `/projects/pasandida-aurat`
- `/projects/poems-blog`
- `/projects/syncify`
- `/projects/that-startup`
- `/projects/the-quest`
- `/projects/valorant-remastered`

Also generated: `/robots.txt`, `/sitemap.xml`, `/llms.txt`.

API routes are not in the sitemap.

## 6. Tests and results

`npm run seo:check` passed:

`SEO checks passed (10 indexable paths, 2 essays, 12 unlisted case studies).`

`npm run build` passed on Next.js 15.5.20. Static generation completed for 35 pages. ESLint reported existing unused-variable warnings in files this change did not introduce. There is no separate unit-test suite.

`node scripts/check-rendered-seo.mjs` passed against `.next/server/app`. Checked production HTML has:

- no `localhost` or `127.0.0.1`
- self canonicals and matching `og:url` values on the homepage, blog, one essay, projects, one case study, journey, certificates, contact, links, and work experience
- `noindex, follow` on `/links` and `/projects/notesbuddy`
- one `h1` on each of those pages
- a sitemap of the 12 indexable URLs above and a robots file that references it

## 7. Remaining issues

- The 12 template case studies are still publicly reachable and still link to one another. They are `noindex` and absent from the sitemap. Removing or replacing that MDX is a content decision, not something this change invented.
- `/journey/certificates` can still show a placeholder titled "Example Certificate 2" if that image is in `public/certificates`. It was not deleted.
- Several case-study descriptions still say "Revamed". Those pages are noindexed.
- The two on-site essays are also published on Medium. This repo does not declare a preferred cross-domain canonical. The on-site canonical is the portfolio URL.
- `projectDetailsPageSlug` for ResuMate and Snipr points at routes that do not exist. The cards do not use those slugs because `details` is false.
- Favicon weight and Core Web Vitals were not optimized. No PageSpeed score was measured.
- `npm run seo:check` prints a Node warning because `package.json` has no `"type": "module"`. Adding that field would change the whole package and was left alone.

## 8. External validation not performed

- The current production host was not redeployed, so https://harshityadav.dev still serves the previous build until this code is deployed.
- Google Search Console, Rich Results Test, URL Inspection, and PageSpeed Insights were not run against the new build.
- Backlinks and field Core Web Vitals were not measured.
- No claim is made that Google has indexed the new URLs or that an AI system will cite the site.

## 9. Deployment requirements

Deploy this commit with a production Next.js build. If `NEXT_PUBLIC_URL` is unset or is localhost, the canonical host is `https://harshityadav.dev`. Set `NEXT_PUBLIC_URL` only when the public `https` origin should be something else.

After deploy, confirm:

- `https://harshityadav.dev/robots.txt`
- `https://harshityadav.dev/sitemap.xml`
- view-source of `/`, one blog post, and `/projects`, and check that canonical and `og:url` use `https://harshityadav.dev`

## 10. Before and after

| Issue                                | Before                                                   | Fix                                                                            | Validation                                     | Result                                                                               | Limitation                                            |
| ------------------------------------ | -------------------------------------------------------- | ------------------------------------------------------------------------------ | ---------------------------------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------------------- |
| Localhost canonicals                 | Live and source canonicals used `http://localhost:3000`  | Production origin helper ignores localhost in production builds                | `seo:check` and built HTML                     | Built canonicals use `https://harshityadav.dev`                                      | Live site changes only after deploy                   |
| Article and case-study canonicals    | Inherited the homepage canonical                         | Each route sets its own canonical                                              | Built HTML for one essay and NotesBuddy        | Essay canonical is its own URL. NotesBuddy canonical is its own URL and is `noindex` | Template studies remain reachable                     |
| Open Graph host                      | `og:url` and `og:image` used localhost                   | Same origin as the canonical                                                   | Built HTML                                     | Images and URLs are on `https://harshityadav.dev`                                    | None in the build                                     |
| Missing robots and sitemap           | Both returned 404 on the live site                       | `src/app/robots.ts` and `src/app/sitemap.ts`                                   | Built `robots.txt.body` and `sitemap.xml.body` | 12 indexable URLs, sitemap linked from robots                                        | Not checked on the live host                          |
| Journey metadata                     | Homepage title and 336-character description             | Dedicated titles and descriptions                                              | Built HTML                                     | Unique titles for `/journey` and `/journey/certificates`                             | None in the build                                     |
| Case studies absent from `/projects` | 12 MDX pages existed; the index lists ResuMate and Snipr | Not added to the index. Marked noindex because the content is another author's | Frontmatter check in `seo:check`               | 0 of 12 treated as owned work                                                        | Pages still exist                                     |
| Multiple H1s                         | Homepage had 3. Contact had 0. Some studies had 2        | Hover label is a span. Contact heading is an h1. Markdown h1 renders as h2     | Built HTML h1 count                            | Checked pages have one h1                                                            | Not every case study was counted individually         |
| No structured data                   | No JSON-LD                                               | Person, WebSite, BlogPosting, breadcrumbs, project list, experience list       | Built HTML contains `application/ld+json`      | Present in the production HTML                                                       | Not submitted to Google's Rich Results Test           |
| Handle mismatch                      | Metadata `@HxshitYadav` vs hero `HxrshitYadav`           | Metadata, schema, and chat prompt use the hero profile                         | `seo:check` reads the hero source              | Schema includes `https://x.com/HxrshitYadav`                                         | The old handle was not checked on X                   |
| AI crawler policy                    | None                                                     | Public pages stay allowed for `User-Agent: *`                                  | robots body                                    | No crawler-specific blocks                                                           | This does not control training use outside robots.txt |
| llms.txt                             | Absent                                                   | Static text route                                                              | Built `llms.txt.body`                          | Lists the public pages and two essays                                                | Does not cause citations                              |

## How to re-run the checks

```bash
npm run seo:check
npm run build
node scripts/check-rendered-seo.mjs
```
