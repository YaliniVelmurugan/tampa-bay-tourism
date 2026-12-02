# Tampa Bay Tourism

A marketing / visitor-guide website for Tampa Bay, Florida. React 19 + Vite + Tailwind CSS v4,
built and previewed inside **Figma Make**, shipped as a static site. (`CLAUDE.md` is just `@AGENTS.md`,
so this file is the single brief for every agent.)

## Commands

- `pnpm dev` — Vite dev server. **Inside Figma Make it is already running** on `$PORT` (default 8443);
  don't start a second one. Outside Figma Make, run it yourself.
- `pnpm build` — production build into `dist/`
- `pnpm preview` — serve `dist/` (keeps the events proxy, see below)
- `pnpm format` — oxfmt

Toolchain is pinned in `.mise.toml`: Node 22, pnpm 10.34.3. There is a stale `package-lock.json`
beside `pnpm-lock.yaml`; **pnpm is the package manager**. There are no tests and no lint config —
verify changes by loading the affected page.

## History note (read this first)

A `git reset --hard` back to `2236cb2` discarded two commits whose files the remaining source still
imported, so `main` would not build. `src/ThingsToDoPage.tsx` (from `dc7034e`) and `src/tampaEvents.ts`
(from `fbf945e`) have been restored into the working tree; they are not committed yet.

Those two commits are still reachable as dangling objects (`git show dc7034e`, `git show fbf945e`) and
hold work that is **not** in `main`: a `README.md` documenting every page and the events feed — which
`todo.md` already links to — plus a different `EventsPage`/`HomePage` split and a `vite.config.ts`
without the events proxy. Recover from them deliberately, not wholesale; they expire with `git gc`.
A fresh `README.md` and `DESIGN.md` have since been written from the current source, so that old README is not needed.

## Structure

- `index.html` — Vite shell with `#root` and `figma:` comment markers (Figma injects title/lang/head)
- `src/main.tsx` — mounts `App` in StrictMode, imports `src/index.css`
- `src/App.tsx` — **the router** (see below)
- `src/HomePage.tsx` — landing page; its sections, top to bottom, are anchors: `#discover`, `#plan`, `#events`, `#places`, `#traditions` (the
  "Festivals & traditions" teaser), `#about`
- `src/EventsPage.tsx` — `/events`, live event feed with search, date filter, free-only, list/calendar views
- `src/PlacesPage.tsx` — `/places` and `/places/:category`; renders the category grid and one section component;
  only categories in `listedPlaceCategories` (`placeCategoryData.ts`) appear in the grid and in the home page's "Places to go" block (Shopping, Entertainment and Family fun are hidden until built)
- `src/NatureSection.tsx`, `src/RestaurantsSection.tsx`, `src/ThemeParksSection.tsx`, `src/HospitalitySection.tsx` — per-category listings
  (presentation only; each reads its records from a loader)
- `src/ThingsToDoPage.tsx` — `/things-to-do`, the top-10 list and "Family fun & adventures"
  (its attraction data and icons are inline, not in `src/resources/`)
- `src/TraditionsPage.tsx` — `/festivals`, the festivals, traditions and best-time-to-visit-by-season guide, with season and type filters
- `src/traditionData.ts` — loader for `resources/traditions.json` and `resources/seasons.json`; every record names an official `url`, and
  dates that move each year are described in words ("early February") rather than hard-coded
- `src/resources/traditionImageCredits.json` — the photo credit for each festival card, keyed by id (`imageCredit` in
  `traditions.json`; `""` means a gradient panel). `illustrative: true` marks a photo that is an example of the subject
  (a shortcake for the Strawberry Festival) rather than the event, and the card says so
- `src/thingsToDoData.ts` — loader for the Things to Do listings (`attractions`, `familyAdventures`); they sit
  beside the page so the search index can read them too
- `src/thingsToDoImageCredits.ts` — every Things to Do photo: Commons URL, alt text, creator, licence and
  licence URL, keyed by id; an attraction references one with `imageCredit`, and a card with no id (or whose
  photo fails to load) falls back to a gradient panel
- `src/tampaEvents.ts` — shared events module: `EventItem`, `fetchEvents`, `DAYS_AHEAD`, date helpers
- `src/tampaWeather.ts` — current Tampa conditions from Open-Meteo, with the WMO code table
- `src/WeatherCard.tsx` — the "Right now in Tampa" card that reads it
- `src/TripEssentials.tsx` — the four "Good to know" blocks and the resources each one opens
- `src/resources/*.json` — **all listing data**: `thingsToDo.json`, `familyAdventures.json`, `restaurants.json`,
  `themeParks.json`, `nature.json`, `hotels.json`, `placeCategories.json`, `traditions.json`, `seasons.json`
- `src/thingsToDoData.ts`, `src/restaurantData.ts`, `src/themeParkData.ts`, `src/natureData.ts`, `src/hotelData.ts`,
  `src/placeCategoryData.ts` — typed loaders + runtime validation, one per JSON file
- `src/restaurantImageCredits.ts` — photo credit records keyed by id
- `src/siteImageCredits.ts` — photos belonging to the site rather than a listing: the banner photo (`tampaHero`,
  "Courtney Campbell Sunset" by Gregory Urbano, CC BY 2.0, served from `public/images/tampa-hero.jpg` and shown with a
  `HeroCredit` badge on Home, Events, Things to do and Places), the home-page skyline and the Theme parks thumbnail
  (`cheetahHunt`). Every photo on the site must have a record here or in another credit module
- `src/SitePage.tsx` — the shared chrome: `SkipLink`, the solid header, `SiteFooter` and the `SitePage` shell. The brand
  wordmark reads **TAMPA BAY / VISITORS BUREAU** in the header and footer, and the link's `aria-label` says "Tampa Bay
  Visitors Bureau home"; the four hero pages repeat the wordmark and the nav, so change all five together
- `DESIGN.md` — the design system (brand, colour, type, spacing, components, imagery rules); `README.md` — the overview;
  `deploy/aws/DEPLOY.md` — how the live site is hosted and updated
- `src/siteMeta.ts` — the per-page title, description, Open Graph tags and canonical link
- `src/searchIndex.ts` — one searchable index over every listing and section, with the ranking
- `src/SearchPage.tsx` — `/search?q=`, results grouped by kind, live events included
- `src/myTrip.ts` — the `useMyTrip` hook: the saved list, in localStorage
- `src/TripPage.tsx` — `/trip`, the saved list resolved against the search index
- `src/CreditsPage.tsx` — `/credits`, every photo and data source, built from the credit modules
- `src/InfoPage.tsx` — `/contact`, `/accessibility` and `/privacy`
- `src/NotFoundPage.tsx` — the 404 page every unknown address lands on
- `src/index.css` — Tailwind entry, `@theme` tokens, global `@layer base` / `@layer components`
- `public/images/...` — photos served from the site root
- `vite.config.ts` — React, Tailwind, the events proxy, and several Figma Make plugins
- `.figma/` — Figma Make scripts and site config; committed on purpose, don't hand-edit
- `.claude/skills/tampa-website-migration-redesign/` — project skill for redesign / migration work
- `skills.md` — project conventions (address links, data-driven place categories)
- `todo.md` — outstanding content and data fixes

## Routing

There is no router library. `App.tsx` reads `window.location.pathname`, strips trailing slashes and
switches on it: `/`, `/events`, `/things-to-do`, `/festivals`, `/places`, `/places/<category-slug>`, `/search`, `/trip`,
`/credits`, `/contact`, `/accessibility` and `/privacy`. **Anything else renders `NotFoundPage`** — never the
home page, so a mistyped link says so. Category slugs are mapped to display names (`theme-parks` →
`Theme parks`) inside `App.tsx`.

`route()` returns the page *and* its `PageMeta`, and `App` applies that metadata (see below). A new page
needs an entry in `pageMeta` as well as a branch in `route()`.

Navigation is plain `<a href>` — full page loads, not client-side transitions. Cross-page links to home
sections use `/#discover`, `/#events`, etc.

To add a page: create the component, add a branch in `App.tsx` with its `pageMeta` entry, and link it from
the navigation. A page without a photographic hero should wrap itself in `SitePage` (header, skip link,
`<main id="main">` and `SiteFooter`) rather than repeating the chrome; the four pages with heroes keep
their own headers, because theirs sit over the photo, and each has its own copy of the nav — keep those
in sync.

## Data pattern

Every listing on this site is data, not JSX — attractions, family adventures, restaurants, theme parks,
nature places and the `/places` category grid. Follow `restaurantData.ts`:

1. Records live in a JSON file under `src/resources/`.
2. A sibling `*Data.ts` imports the JSON, declares the `type`, and validates **every** record at module
   load with hand-written type guards, throwing with the offending index if the data is malformed.
3. Allowed values (food categories, neighbourhood areas, park types) are `as const` arrays that double as
   the filter options in the UI.
4. A section component renders the list with search and the filters that help.

Each record carries a description, official `url`, and full `address`. Keep image source, creator and
licence with the data (`themeParks.json` and `nature.json` carry the fields inline; `thingsToDo.json` and
`restaurants.json` name an id in a credit module) and show the attribution in the UI.

When no free photo of a venue exists, a card may show a photo of a similar place **only if it is labelled**: set
`illustrative: true` (hotels do this in `hotels.json`; festivals in `traditionImageCredits.json`), word the alt text "Illustrative photo…",
and keep the full credit. The card then shows a yellow "ILLUSTRATIVE PHOTO" tag. Never present such a photo as the venue itself.

A component should never hold a listing array. If you are about to paste records into a `.tsx`, put them in
`src/resources/` and add a loader instead — `/credits` and the search index both read the loaders, so data
that lives in a component is invisible to them.

## Address links

Whenever the UI shows a physical address, make it a link to Google Maps with a URL-encoded query:
`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`. If a map icon sits beside
the address, put it inside the same link. External map links open with `target="_blank" rel="noreferrer"`.

## Live events

`src/tampaEvents.ts` (shared by the home page and `/events`) fetches `/api/tampa-events`, which `vite.config.ts` proxies to That's So Tampa's WordPress
Tribe Events API (`https://thatssotampa.com/wp-json/tribe/events/v1/events`) because that API sends no CORS
headers. The proxy exists in `server` **and** `preview`, so it works under `pnpm dev` and `pnpm preview`
only. A plain static host has no proxy and the feed would fail, so the AWS site (see Hosting on AWS) forwards it with a
CloudFront Function. The page has loading / error
states; requests are aborted via `AbortController` on unmount.

## Hosting on AWS

The site is live at **https://tampabayvisitorsbureau.com** (also `www.`). It is the static `dist/` build in a private S3
bucket, served over HTTPS by CloudFront (distribution `fbla-web`, `d2io7db5vcou15.cloudfront.net`) with an ACM
certificate and Route 53 alias records (A and AAAA) for both names. The live site was set up by hand in the AWS console.
Settings the site depends on:

- **Default root object** `index.html`.
- **Custom error responses** 403 and 404 → `/index.html` with status 200 (TTL 0). The app reads the address itself, so
  `/events`, `/festivals` and the rest have no file in the bucket.
- **Events proxy:** a second origin `thatssotampa.com` (HTTPS only) and a behaviour for `/api/tampa-events` using the managed
  CachingDisabled and AllViewerExceptHostHeader policies plus a viewer-request CloudFront Function, `events-rewrite`, that
  sets the URI to `/wp-json/tribe/events/v1/events`. If the proxy in `vite.config.ts` changes, change the Function too.

To publish a new version: `pnpm build`, upload the contents of `dist/` to the bucket (overwrite), then create a CloudFront
invalidation for `/*`. Full steps and troubleshooting are in `deploy/aws/DEPLOY.md`. `deploy/aws/template.yaml` and
`deploy.ps1` describe the same setup as CloudFormation; they have not been run.

## Current weather

The "Right now in Tampa" card on the home page (`src/WeatherCard.tsx`) — the yellow panel over the
photo in the "Your trip, made easy" section — shows Tampa's temperature and sky from
[Open-Meteo](https://open-meteo.com): `fetchCurrentWeather` in `src/tampaWeather.ts` reads
`/v1/forecast` for downtown Tampa and maps the WMO `weather_code` to a condition, a label and a glyph.

Open-Meteo needs no API key and sends `Access-Control-Allow-Origin: *`, so — unlike the events feed —
it needs no proxy and keeps working in a static production build. Keep it that way: no key, no proxy entry.

The card fetches on mount, refreshes every `WEATHER_REFRESH_MS` (10 minutes), and renders `null` while
loading or if the request fails, so a dead feed leaves the photo looking normal instead of showing an error
or a made-up temperature. `shortCondition()` supplies the one word after the degrees ("84° & Sunny").

## "Good to know" blocks

`src/TripEssentials.tsx` holds the four blocks at the foot of the "Your trip, made easy" section:
Visitor guide, Weather & seasons, Getting around, Plan your stay. The tiles keep their original two-up
place in the section's right-hand column; clicking one opens a single shared panel directly beneath them,
so the 2×2 grid never reflows around an expanding card. The buttons carry `aria-expanded` and `aria-controls`, and the panel is always
in the DOM with `hidden` toggled, so the markup stays valid when nothing is open.

Each block is a list of resources in the `essentials` array: a label, a one-line note, and an optional
`href`. Entries without an `href` render as plain facts (the seasons advice). **Every link must point at
an official source** — the City of Tampa, the operator of the service, the National Weather Service, or a
page on this site — and must be checked before it is added. External links open in a new tab with
`rel="noreferrer"`; internal ones are ordinary links.

## Page metadata

The shell is one static `index.html`, so every route would otherwise share the title and description that
`.figma/make/site.json` sets. `src/siteMeta.ts` fixes that: `pageMeta` holds one `PageMeta` per route, and
`applyPageMeta` rewrites `document.title`, the description, `og:title`/`og:description`/`og:url` and the
canonical link once per page load. `searchMeta()` and `placesCategoryMeta()` build the two dynamic ones.

Give every new page a title that says what the page is, not what the site is — the title is what a search
result and a shared link show.

## Search

`src/searchIndex.ts` builds one index from `thingsToDoData`, `restaurants`, `themeParks`, `naturePlaces`, `hotels`, `traditions` and
a hand-written list of the site's own sections. `searchSite(query)` requires **every** word of the query to
match something, and ranks a title match above a category match above a description match.

The hero form on the home page and the form on `/search` are plain `GET` forms pointing at `/search`, so a
search has a URL that can be shared, bookmarked and reloaded. `SearchPage` also fetches the live events
feed and filters it, so an event matches a search as well as a listing does.

A new listing source belongs in `searchIndex.ts` — otherwise it exists on its page but cannot be found.

## My trip

`useMyTrip()` in `src/myTrip.ts` keeps the saved list in `localStorage` under `tampa-bay:my-trip`. Navigation
is a full page load, so React state alone would lose it on the next click. Entries are listing **titles**,
which `/trip` matches back against the search index to render a full card. The list never leaves the
device, and `/privacy` says so — keep those two true of each other.

## Credits and the information pages

`/credits` is assembled from the credit modules themselves (`thingsToDoImageCredits`,
`restaurantImageCredits`, `themeParks`, `naturePlaces`, `hotels`, `traditionImageCredits`, `siteImageCredits`), so a photo cannot appear on a
page and be missing from the list. Add a photo to its credit module and it appears there automatically.

`/contact`, `/accessibility` and `/privacy` live in `src/InfoPage.tsx`. Everything they say has to stay true
of the site as it actually is: the accessibility statement lists what the site does and what is not
finished, and the privacy page lists every third-party request a page makes. Change one of those things
and change the wording here in the same commit.

## Styling

Tailwind CSS v4 through `@tailwindcss/vite` — no `tailwind.config` and no PostCSS config. `src/index.css`
imports the Google fonts, then `tailwindcss`, then lists top-level pages with `@source` (Tailwind also
auto-detects `src/`, so these are belt-and-braces; add new pages to the list to match the convention).

- Fonts: `DM Sans` (`--font-sans`), `DM Serif Display` (`--font-display`, via the `.font-display` class)
- Palette used throughout the JSX as arbitrary values: deep teals `#113b3d`, `#0d3d3e`, `#082f31`;
  cream background `#f7f3ea`; gold accent `#ffcf63`; coral eyebrow `#e55e3d`
- Shared component classes in `index.css`: `.nav-link` (animated underline), `.eyebrow` (rule + label)
- Global element styles go in `@layer base` so utilities still win; Preflight already handles resets
- `prefers-reduced-motion` is honoured globally — don't reintroduce unconditional animation

Layouts are mobile-first with a `max-w-[1440px]` centred container and `px-5 sm:px-8 lg:px-12` gutters;
mobile nav is a toggled panel, desktop nav appears at `lg:`.

## Conventions and gotchas

- TypeScript is `strict`; `@/*` is aliased to `src/*` (rarely used — most imports are relative).
- Formatting is inconsistent across files (some use semicolons and double quotes, others don't). Match the
  file you are editing rather than reformatting it.
- `.gitattributes` routes images, video and other binaries through **Git LFS**.
- `Tampa_Bay_Tourism_Slideshow.avi` (16 MB) sits untracked at the repo root; don't commit it casually.
- `.figma/make/site.json` holds the shell's title, description and `robots.index` (now `true`). It is the
  only place the default `<title>` can be set; everything per-page goes through `src/siteMeta.ts`.
- Figma Make plugins in `vite.config.ts` (error-overlay replay, refresh-boundary fallback, stories kit,
  site configuration) are platform infrastructure; leave them in place.
- Remote is `github.com/YaliniVelmurugan/tampa-bay-tourism`, branch `main`. Pushes from a terminal here get a 403 with the
  saved credential; pushing from the IntelliJ copy (`C:\Users\svelm\IdeaProjects\tampa-bay-tourism`) works.
- Every external link must be one you have opened: `floridastatefair.com` and Marriott/Hyatt pages block automated checks.
