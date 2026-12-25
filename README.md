# TheOmniUSD

**A Comprehensive Dataset of Sim-Ready 3D Assets**

The Open Reality Research · [TheOpenReality](https://github.com/TheOpenReality)

[Project page](https://theopenreality.github.io/TheOmniUSD/) · [Technical report](public/report/TheOmniUSD.pdf) · [High-resolution PDF](public/assets/TheOmniUSD.pdf) · [Asset library](https://omniusd.theopenreality.com/)

TheOmniUSD models how the parts of an object fit together, which parts move, and how far they travel. The project page includes interactive demonstrations of robot learning, animation and industrial design.

## Local development

Use Node.js 24 and the pnpm version pinned in [package.json](package.json).

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local project page](http://localhost:3000/TheOmniUSD/). Development, static preview and deployment share the case-sensitive `/TheOmniUSD/` base path.

Run the same checks as the Pages workflow, then open [the production preview](http://localhost:4173/TheOmniUSD/).

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm test:pages
pnpm preview
```

## Editing the site

- [app/pages/index.vue](app/pages/index.vue) and [app/components](app/components) render the project page, gallery, video player and citation. Use `useSitePath()` for files in [public](public).
- [uno.config.ts](uno.config.ts) defines the UnoCSS theme, responsive breakpoints, animations, fonts and shared shortcuts. Component styles use UnoCSS utilities.
- [shared/films.ts](shared/films.ts) stores the video groups and cue times in seconds. [shared/images.ts](shared/images.ts) contains figure descriptions. [shared/research.ts](shared/research.ts) calculates percentages from the reported counts.
- The service worker caches both pages, BibTeX, scripts, fonts and posters. Videos and PDFs load on demand.

## Scholarly discovery

[The report page](app/pages/report.vue) presents the title, author, publication month, full abstract, PDF links and BibTeX in prerendered HTML. The homepage's Abstract heading links to it.

Update [shared/project.ts](shared/project.ts) when changing the report. [Nuxt SEO](https://nuxtseo.com/) and [the academic metadata composable](app/composables/academicSeo.ts) publish canonical URLs, citation tags, a sitemap and linked `Organization`, `Dataset` and `ScholarlyArticle` records. The primary entity is the dataset on the homepage and the article on the report page.

Keep the [searchable PDF](public/report/TheOmniUSD.pdf) beside the abstract and below 5 MB for [Google Scholar](https://scholar.google.com/intl/en/scholar/inclusion.html). The compact edition uses 155 dpi images at JPEG quality 82. Keep the full-resolution original at its existing URL. The release tests compare the extracted text of both editions page by page.

## Agent discovery

[Nuxt Agent Discovery](https://nuxt.com/modules/agent-discovery) and [nuxt-llms](https://nuxt.com/modules/llms) use [the content adapter](server/agent-source.ts) to build these static files under `/TheOmniUSD/`.

| Path | Contents |
| --- | --- |
| `llms.txt` | Index of the dataset, report, library and citation |
| `llms-full.txt` | Combined Markdown for both pages |
| `raw/index.md` and `index.md` | Dataset, demonstrations, cue times, evaluations and figures |
| `raw/report.md` and `report.md` | Report abstract, PDFs and BibTeX |
| `report/TheOmniUSD.bib` | Downloadable citation |
| `sitemap.md` and `sitemap.xml` | Markdown and HTML page indexes |
| `.well-known/api-catalog` | Machine-readable links to the discovery documents |

The development server supports `Accept: text/markdown`. For GitHub Pages, use the explicit Markdown links in the HTML head. All discovery files are generated at build time. The project controls its own subdirectory only, so the build leaves the host's root robots policy alone.

## GitHub Pages

Before the first deployment, a maintainer must select **GitHub Actions** under **Settings → Pages → Build and deployment → Source** in [the repository settings](https://github.com/TheOpenReality/TheOmniUSD/settings/pages).

The [workflow](.github/workflows/pages.yml) checks pushes to `refactor/nuxt` and `main`, and pull requests targeting `main`. A successful run on `main` publishes `.output/public`, including `.nojekyll` and `.well-known/api-catalog`. Run the workflow manually on `main` to redeploy.

## Notices

The Nuxt starter's [MIT notice](licenses/nuxt-template.txt) covers the template code. Font licenses are included with [Inter](public/assets/fonts/inter-license.txt) and [Plex](public/assets/fonts/plex-license.txt).
