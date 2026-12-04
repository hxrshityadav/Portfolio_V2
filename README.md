# Harshit Yadav — Portfolio

My personal site: who I am, what I'm building, and what I write about.

**Live:** [harshityadav.dev](https://harshityadav.dev)

Built with Next.js 15 (App Router), React 19, TypeScript and Tailwind CSS v4. Deployed on Vercel.

---

## What's on the site

| Page        | What it shows                                                                             |
| ----------- | ----------------------------------------------------------------------------------------- |
| `/`         | Intro, projects, GitHub contribution graph, skills, latest writing                        |
| `/projects` | [ResuMate](https://resumate.harshityadav.dev) and [Snipr](https://snipr.harshityadav.dev) |
| `/blog`     | Essays written in MDX, plus posts pulled from my Medium feed                              |
| `/resume`   | Embedded résumé with a download link                                                      |
| `/contact`  | Contact form (Web3Forms and/or Telegram)                                                  |
| `/gears`    | Hardware and tools I use                                                                  |
| `/links`    | Link-in-bio page (not indexed)                                                            |

Also included:

- **Command palette:** press `/` anywhere to jump between pages.
- **SEO:** canonical URLs, sitemap, robots, JSON-LD, `llms.txt`, and a preview card for each page in `public/meta/`.
- **Visitor count** from Vercel Web Analytics.
- Light and dark themes, view transitions and smooth scrolling.

---

## Run it locally

Requires Node.js 20+.

```bash
git clone https://github.com/hxrshityadav/Portfolio_V2.git
cd Portfolio_V2
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Environment variables

None are needed to run the site. Copy `.env.example` to `.env.local` to turn on the optional features:

| Variable                                   | Used for                                                       |
| ------------------------------------------ | -------------------------------------------------------------- |
| `NEXT_PUBLIC_URL`                          | Canonical URL override (defaults to the Vercel production URL) |
| `VERCEL_ANALYTICS_TOKEN`, `VERCEL_TEAM_ID` | Visitor count on the site                                      |
| `WEB3FORMS_ACCESS_KEY`                     | Contact form delivery by email                                 |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`   | Contact form delivery to Telegram                              |

---

## Scripts

| Command             | What it does                                     |
| ------------------- | ------------------------------------------------ |
| `npm run dev`       | Dev server with Turbopack                        |
| `npm run build`     | Production build                                 |
| `npm run start`     | Serve the production build                       |
| `npm run lint`      | ESLint                                           |
| `npm run format`    | Prettier                                         |
| `npm run knip`      | Find unused files, exports and dependencies      |
| `npm run seo:check` | Validate canonicals, sitemap and structured data |

After a build, `node scripts/check-rendered-seo.mjs` checks the rendered HTML meta tags.

---

## Where things live

```text
src/
├── app/            # Routes, API handlers (contact, github-contributions, visitors), sitemap, robots, llms.txt
├── components/     # Page sections and shared UI
├── config/         # Site content: Hero, Projects, Gears, About, Meta, Footer, links…
├── data/blog/      # Blog posts (MDX)
└── lib/            # Blog, Medium and project loaders, SEO helpers
public/
├── meta/           # Social preview images (1200×630)
├── project/        # Project screenshots
└── blog/           # Blog cover images
```

Most content changes only touch `src/config/`:

- **`Hero.tsx`**: name, avatar, bio, skills, social links
- **`Projects.tsx`**: project cards
- **`Gears.tsx`**: hardware and tools
- **`Meta.tsx`**: page titles, descriptions and preview images
- **`Resume.ts`**: résumé link

To add a blog post, create an `.mdx` file in `src/data/blog/` with `title`, `description`, `image`, `tags`, `date` and `isPublished` in the frontmatter.

---

## License

MIT. This site started from an open-source portfolio template; see [LICENSE](LICENSE).
