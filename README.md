# Datanox website

The datanox.io rebuild. Next.js 16, React 19, TypeScript and Tailwind v4, deployed on Vercel with a server route for lead capture.

---

## Running it on your machine

You need **Node.js 20 or newer**. Check what you have:

```
node --version
```

If that errors or shows anything below 20, install the LTS build from [nodejs.org](https://nodejs.org). On Windows the installer handles everything, including adding Node to your PATH. Open a new terminal afterwards so the change takes effect.

### 1. Unpack

Extract `datanox-source.tar.gz` somewhere sensible, then extract `datanox-assets.tar.gz` **inside the same folder**. The second archive contains `public/og` and `public/papers`, so it has to land alongside the source rather than beside it.

You should end up with:

```
datanox/
  app/  components/  content/  lib/  scripts/
  public/
    og/        34 png files
    papers/    6 pdf files
  package.json
```

If `public/og` is missing the site still runs, but social preview images will 404.

### 2. Install dependencies

```
cd datanox
npm install
```

This takes a couple of minutes the first time and writes a `node_modules` folder of roughly 500 MB. It is not in the archive because it is entirely reproducible from `package.json`.

### 3. Start the dev server

```
npm run dev
```

Then open **http://localhost:3000**.

Edits to any file under `app/`, `components/` or `content/` appear in the browser without a restart. Editing `content/posts/*.md` updates the blog immediately.

Stop the server with `Ctrl` and `C`.

---

## Building the production site

```
npm run build
```

This generates the site and then checks it:

1. `generate-llms.mjs`, which writes `public/llms.txt` from `content/site.ts` and `lib/routes.ts`
2. `next build`, which prerenders pages where possible and builds the Vercel route handlers
3. `generate-llms-full.mjs`, which extracts readable text from the prerendered key pages
4. `generate-redirects.mjs`, which writes redirect and cache configuration for each supported host
5. `guards.mjs`, which fails the build if any check fails

Staging builds default to `noindex, nofollow` and a robots disallow rule. Set `SITE_INDEXABLE=true` in the Vercel Production environment and leave it false for Preview.

**The build fails on a guard failure.** That is deliberate. The five guards are: no dash characters in visitor facing copy, no `href="#"`, exactly one `h1` per route, no image without alt text, and every internal link resolving to a real route.

To run the production build locally:

```
npm run start
```

### Optional: regenerating the social cards

```
npx playwright install chromium    # once
npm run assets
```

Only needed if you change a page title or add a route. The 34 existing cards are already in `public/og`.

### The verification report

```
npm run verify
```

Writes `VERIFICATION.md`: every defect the original audit found, measured against the built output rather than asserted.

---

## Where to change things

| What you want to change | File |
|---|---|
| Company facts, founder, platforms | `content/site.ts` |
| A page's URL, label, or nav position | `lib/routes.ts` |
| A blog post | `content/posts/<slug>.md` |
| Colours, type scale, spacing, motion | `app/globals.css` |
| A redirect | `content/redirects.ts` |
| Lead submission route and JSON storage | `app/api/leads/route.ts` and `lib/leads.ts` |
| An infographic | `components/figures/` |
| Page copy | the page's own file under `app/` |

**Adding a page** means adding an entry to `lib/routes.ts` and a folder under `app/`. The sitemap, navigation, breadcrumbs and internal link checking all follow from that one entry, which is what stops a canonical and a sitemap drifting apart.

---

## Two writing rules the build enforces

**No dash characters in anything a visitor reads.** No hyphens, en dashes or em dashes. Write *no code*, *drag and drop*, *not for profit*, *end to end*. Kebab case in URLs and CSS is fine, because that is code rather than prose. The guard checks the rendered HTML, so it never confuses a class name for a sentence.

**The `h1` comes from the template, never from the markdown.** A blog post's title lives in frontmatter and the template renders it. That is why it is impossible to publish a post without an `h1`, which was the state of eleven of the twelve posts on the WordPress site.

---

## Deploying

See `CUTOVER.md`. Vercel deploys the Next.js app and its server routes from `main`; the redirects are generated from `content/redirects.ts`.
