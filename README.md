# Tampa Bay Visitors Bureau

A student-built visitor guide to Tampa Bay, Florida, made for an FBLA website design competition on the topic
"Explore Your Area: Create a Visitors Bureau Website". It helps a first-time visitor find attractions, events,
festivals, restaurants, places to stay, nature and practical trip information, and to save a short list of favourites.

**Live site:** https://tampabayvisitorsbureau.com

Built with React 19, Vite and Tailwind CSS v4 (started in Figma Make). It is a static site: there is no server and no
database. Pages are plain links with full page loads.

## Pages

| Address | What it is |
|---|---|
| `/` | Home: search, top things to do, "Your trip, made easy" (weather and good-to-know blocks), live events, places to go, festivals teaser, newsletter preview |
| `/things-to-do` | The top ten things to do plus family adventures |
| `/events` | Live events for the next ten days with search, date filter, free-only filter and a calendar view |
| `/festivals` | Festivals, traditions and local flavour, with a best-time-to-visit guide for each season |
| `/places` | Category grid: Restaurants, Theme parks, Nature, Hospitality |
| `/places/<category>` | Listings for one category with search and filters (`restaurants`, `theme-parks`, `nature`, `hospitality`) |
| `/search?q=` | One search over every listing, section and live event |
| `/trip` | "My trip": places saved with the heart button (kept in the browser, never sent anywhere) |
| `/credits` | Every photo and data source, with creator, licence and link |
| `/contact`, `/accessibility`, `/privacy` | Information pages |

Any other address shows the site's own "Page not found" page.

## Run it

Requires Node 22 and pnpm 10 (see `.mise.toml`).

```
pnpm install
pnpm dev        # development server (includes the events proxy)
pnpm build      # production build into dist/
pnpm preview    # serve dist/ locally (keeps the events proxy)
```

There are no automated tests: check a change by loading the pages it touches.

## How it is organised

- `src/App.tsx` is the router; `src/siteMeta.ts` sets each page's title and description.
- `src/resources/*.json` holds all listing data. Each file has a typed loader in `src/*Data.ts` that checks every record
  when the site loads, so bad data fails loudly. Components never hold listings.
- Photo credits live beside the data. `/credits` and the search index are built from those same loaders, so a photo or
  listing cannot be left out.
- `src/SitePage.tsx` holds the shared header and footer; the four pages with a photo banner keep their own header.
- The events come from That's So Tampa's public events feed through a small proxy (`/api/tampa-events`); current weather
  comes straight from Open-Meteo. Neither needs a key.

Read next: [AGENTS.md](AGENTS.md) (the full technical brief), [DESIGN.md](DESIGN.md) (design system),
[skills.md](skills.md) (project conventions), [todo.md](todo.md) (open work),
[competition-rubric.md](competition-rubric.md) (self-scoring sheet and latest audit) and
[deploy/aws/DEPLOY.md](deploy/aws/DEPLOY.md) (hosting).

## Photos, sources and honesty

All photos are freely licensed (mostly Wikimedia Commons) and credited on the page and on `/credits`. Where no free
photo of a place exists, the card shows a similar place's photo labelled "Illustrative photo", or a plain panel; it
never presents one as the real place. Event dates for festivals are described in words and sent to each organiser's
own website, because they change every year.

## Hosting

Static files in a private Amazon S3 bucket behind CloudFront with HTTPS, on the domain tampabayvisitorsbureau.com.
CloudFront also forwards `/api/tampa-events` to the events feed. To publish a change: `pnpm build`, upload `dist/`,
invalidate the CloudFront cache. Details in [deploy/aws/DEPLOY.md](deploy/aws/DEPLOY.md).

## Status

Content and technical self-audit: about 65 of 70 website points (see the latest audit in `competition-rubric.md`).
Open items are in `todo.md`.
