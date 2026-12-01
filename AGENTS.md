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

## Structure

- `index.html` — Vite shell with `#root` and `figma:` comment markers (Figma injects title/lang/head)
- `src/main.tsx` — mounts `App` in StrictMode, imports `src/index.css`
- `src/App.tsx` — **the router** (see below)
- `src/HomePage.tsx` — landing page; its sections are anchors: `#discover`, `#plan`, `#events`, `#about`
- `src/EventsPage.tsx` — `/events`, live event feed with search, date filter, free-only, list/calendar views
- `src/PlacesPage.tsx` — `/places` and `/places/:category`; renders the category grid and one section component
- `src/NatureSection.tsx`, `src/RestaurantsSection.tsx`, `src/ThemeParksSection.tsx` — per-category listings
- `src/ThingsToDoPage.tsx` — `/things-to-do`, the top-10 list and "Family fun & adventures"; self-contained
  (its attraction data and icons are inline, not in `src/resources/`)
- `src/thingsToDoImageCredits.ts` — every Things to Do photo: Commons URL, alt text, creator, licence and
  licence URL, keyed by id; an attraction references one with `imageCredit`, and a card with no id (or whose
  photo fails to load) falls back to a gradient panel
- `src/tampaEvents.ts` — shared events module: `EventItem`, `fetchEvents`, `DAYS_AHEAD`, date helpers
- `src/tampaWeather.ts` — current Tampa conditions from Open-Meteo, with the WMO code table
- `src/WeatherCard.tsx` — the "Right now in Tampa" card that reads it
- `src/TripEssentials.tsx` — the four "Good to know" blocks and the resources each one opens
- `src/resources/*.json` — the venue data (`restaurants.json`, `themeParks.json`)
- `src/restaurantData.ts`, `src/themeParkData.ts` — typed loaders + runtime validation
- `src/restaurantImageCredits.ts` — photo credit records keyed by id
- `src/index.css` — Tailwind entry, `@theme` tokens, global `@layer base` / `@layer components`
- `public/images/...` — photos served from the site root
- `vite.config.ts` — React, Tailwind, the events proxy, and several Figma Make plugins
- `.figma/` — Figma Make scripts and site config; committed on purpose, don't hand-edit
- `.claude/skills/tampa-website-migration-redesign/` — project skill for redesign / migration work
- `skills.md` — project conventions (address links, data-driven place categories)
- `todo.md` — outstanding content and data fixes

## Routing

There is no router library. `App.tsx` reads `window.location.pathname`, strips trailing slashes and
switches on it: `/events`, `/things-to-do`, `/places`, `/places/<category-slug>`, everything else → home.
Category slugs are mapped to display names (`theme-parks` → `Theme parks`) inside `App.tsx`.

Navigation is plain `<a href>` — full page loads, not client-side transitions. Cross-page links to home
sections use `/#discover`, `/#events`, etc.

To add a page: create the component, add a branch in `App.tsx`, and link it from the headers/footers of
the other pages (each page has its own copy of the nav — keep them in sync).

## Data pattern

Venue listings are data, not JSX. Follow `restaurantData.ts`:

1. Records live in a JSON file under `src/resources/`.
2. A sibling `*Data.ts` imports the JSON, declares the `type`, and validates **every** record at module
   load with hand-written type guards, throwing with the offending index if the data is malformed.
3. Allowed values (food categories, neighbourhood areas, park types) are `as const` arrays that double as
   the filter options in the UI.
4. A section component renders the list with search and the filters that help.

Each record carries a description, official `url`, and full `address`. Keep image source, creator and
licence with the data (`themeParks.json` fields, or `restaurantImageCredits.ts` for restaurants) and show
the attribution in the UI.

## Address links

Whenever the UI shows a physical address, make it a link to Google Maps with a URL-encoded query:
`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`. If a map icon sits beside
the address, put it inside the same link. External map links open with `target="_blank" rel="noreferrer"`.

## Live events

`src/tampaEvents.ts` (shared by the home page and `/events`) fetches `/api/tampa-events`, which `vite.config.ts` proxies to That's So Tampa's WordPress
Tribe Events API (`https://thatssotampa.com/wp-json/tribe/events/v1/events`) because that API sends no CORS
headers. The proxy exists in `server` **and** `preview`, so it works under `pnpm dev` and `pnpm preview`
only — a plain static deploy of `dist/` has no proxy and the feed will fail. The page has loading / error
states; requests are aborted via `AbortController` on unmount.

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
- `.figma/make/site.json` sets `robots.index: false` — the site is not meant to be indexed yet.
- Figma Make plugins in `vite.config.ts` (error-overlay replay, refresh-boundary fallback, stories kit,
  site configuration) are platform infrastructure; leave them in place.
- Remote is `github.com/YaliniVelmurugan/tampa-bay-tourism`, branch `main`.
