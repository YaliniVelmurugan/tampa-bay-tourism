# Project Skills

## Address links

Whenever the UI displays a physical address, make the address clickable and link it to Google Maps using a URL-encoded address query (for example, `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`). If a map icon appears beside the address, include it in the same link. Open external Google Maps links in a new tab with `target="_blank"` and `rel="noreferrer"`.

## Data-driven place categories

For category listings such as theme parks, keep venue records in a dedicated JSON file under `src/resources/`, add a typed loader and runtime validation following `src/restaurantData.ts`, and render the listing from its own React section component. Include useful venue details, a description, official website, and full address; make addresses link to Google Maps using an encoded query. Add search and relevant filters when they help users browse the list. When images are included, use venue-specific photos where possible and keep the source, creator, and license details with the data; show attribution in the UI.

## Festivals, traditions and seasons

Festivals, local traditions and seasonal advice are data too: records in `src/resources/traditions.json` and `seasons.json` with the loader `src/traditionData.ts`. Every record names an official website and a full address (a Google Maps link). Describe dates that change each year in words ("early February") and give an exact date only for one named year the organiser has confirmed. Re-check them before each competition or release.

## Photos and credits

Every photo needs a creator, licence, licence link and source link kept with its data, and an attribution shown in the UI and on `/credits`. Use freely licensed photos (Wikimedia Commons). Never use stock sites (iStock, Expedia, Getty) or Google image results. If no free photo of a venue exists, use a clearly labelled illustrative photo (`illustrative: true`, "Illustrative photo…" alt text, a visible tag) or the gradient panel; never imply the photo is the venue.

## Brand wordmark

The site's name is Tampa Bay Visitors Bureau: "TAMPA BAY" with "VISITORS BUREAU" beneath it in the header, and the same wording in the footer and the home-link `aria-label`. The footer keeps the line "A student-built visitor guide".

## Hosting

The live site is https://tampabayvisitorsbureau.com on S3 + CloudFront. Publish with `pnpm build`, upload `dist/`, then invalidate `/*`; see `deploy/aws/DEPLOY.md`.
