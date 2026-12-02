# Design system — Tampa Bay Visitors Bureau

The rules the site is built to. Change a rule here and in the code in the same commit.

## Brand

- **Name:** Tampa Bay Visitors Bureau. In the header and footer the wordmark is **TAMPA BAY** with **VISITORS BUREAU**
  in small, widely spaced capitals beneath it, beside a round wave icon. The home link's accessible name is "Tampa Bay
  Visitors Bureau home".
- **Voice:** warm, plain and welcoming, written for someone visiting for the first time. Short sentences, concrete
  nouns, no sales language. The footer always says the site is a student-built visitor guide.
- **Browser tab titles:** "Page name | Visit Tampa Bay"; the home page has its own full title. (Aligning these with the
  wordmark is an open item in `todo.md`.)

## Colour

| Use | Value |
|---|---|
| Deep teal (header, dark sections, text) | `#113b3d`, `#0d3d3e`, `#082f31` |
| Cream page background | `#f7f3ea` |
| Gold accent (buttons on dark, tags, links on dark) | `#ffcf63` |
| Coral accent (eyebrows, links, hover) | `#e55e3d` |
| Mid teal (secondary body text) | `#31595a` |
| Gradient panel (no-photo cards) | `#0d3d3e` → `#1f6b68` → `#e55e3d` at 135° |

Text on dark teal is white or white at 75–90 % opacity; keep body text at 4.5:1 contrast. The smallest captions
(`text-white/55`–`/60`) are known to fall short and are listed in `todo.md`.

## Typography

- **DM Serif Display** (`.font-display`) for headings and the wordmark; italic coral for the second line of a headline
  ("Find your *home base.*").
- **DM Sans** for everything else. Eyebrows are 10–11 px bold capitals with wide tracking; a short rule precedes them
  (`.eyebrow`).

## Layout and spacing

- Mobile first. Content sits in a centred `max-w-[1344px]` column (1144 px on listing pages) inside a `max-w-[1440px]`
  frame, with side gutters `px-5 sm:px-8 lg:px-12`.
- Stacked home-page blocks share one rhythm: top padding `pt-12 lg:pt-14` (about 56 px on desktop) and no gap-adding
  bottom padding between neighbouring blocks, so Events, Places to go and Festivals & traditions sit on the same cream
  background. Dark blocks (Good to know, newsletter) are the only full-width colour changes.
- Card grids: 1 column on phones, 2 from `sm`, 3–4 from `lg`; 20 px gaps; rounded corners about 22 px.
- The desktop menu appears from `lg` (1024 px). Below that a toggled panel lists the same links plus "My trip".

## Navigation

Main menu, in order: **Things to do · Events · Places to go · Festivals & seasons · Plan your trip · Our Tampa**, with a
"My trip" button on the right (inside the phone menu on small screens). On the home page the items scroll to their
section (`#discover`, `#events`, `#places`, `#traditions`, `#plan`, `#about`); on other pages they link to the matching
page or to `/#section`. Below 1280 px the Festivals item shortens to "Festivals" so the bar never wraps. The footer has
three columns (Explore, Plan your trip, About this site) and a legal row. Every page links home, has one `h1`, and a
"Skip to content" link.

## Components

- **Hero (photo banner pages):** full-width photo with a dark gradient, headline bottom-left, and a `HeroCredit` badge
  bottom-right ("Photo: creator · licence"). The banner photo is "Courtney Campbell Sunset" (CC BY 2.0).
- **Listing cards:** photo (or gradient panel), title, type and place, description, a Google Maps address link with a
  pin icon, and an "official website" link that opens in a new tab.
- **Festival cards:** a photo header with the name over a dark gradient and the credit at its foot, the date in words,
  description, address and official website.
- **Filters:** a search box and select menus with a live result count (`aria-live`), and a "Clear filters" empty state.
- **Heart button:** saves a listing to "My trip" in the browser.
- **Season cards:** four cards on dark teal (Winter, Spring, Summer, Fall); each button filters the festival list below.

## Imagery

- Photos are freely licensed and credited with creator, licence, licence link and source link, on the card and on
  `/credits`. Never use stock-site or search-engine images.
- Alt text describes what is in the picture. Decorative banners use empty alt text.
- **Illustrative photos** (a similar hotel, a shortcake) are labelled with a yellow tag — "ILLUSTRATIVE PHOTO · NOT THIS
  HOTEL" on hotels — carry "Illustrative photo, not this hotel:" in the alt text, and keep a full credit.
- A card without a photo, or whose photo fails to load, shows the gradient panel with its title.
- Photos are loaded lazily and sized to about 960 px wide; the banner is 1920 px wide.

## Accessibility

Keyboard reachable everywhere, visible focus, skip link, one `h1` per page, labelled form fields and live regions for
result counts, `aria-expanded` on disclosure buttons, honouring `prefers-reduced-motion`. The statement on
`/accessibility` lists what is and is not finished and must stay true.

## Content rules

- Every listing has a description, an official website and a full address.
- Dates that change yearly are written in words ("early February"); an exact date appears only when the organiser has
  confirmed it for a named year.
- Every external link goes to an official source and has been opened.
- The saved trip never leaves the device; `/privacy` says so and lists every outside request a page makes.
