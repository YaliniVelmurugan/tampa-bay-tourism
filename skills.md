# Project Skills

## Address links

Whenever the UI displays a physical address, make the address clickable and link it to Google Maps using a URL-encoded address query (for example, `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`). If a map icon appears beside the address, include it in the same link. Open external Google Maps links in a new tab with `target="_blank"` and `rel="noreferrer"`.

## Data-driven place categories

For category listings such as theme parks, keep venue records in a dedicated JSON file under `src/resources/`, add a typed loader and runtime validation following `src/restaurantData.ts`, and render the listing from its own React section component. Include useful venue details, a description, official website, and full address; make addresses link to Google Maps using an encoded query. Add search and relevant filters when they help users browse the list. When images are included, use venue-specific photos where possible and keep the source, creator, and license details with the data; show attribution in the UI.
