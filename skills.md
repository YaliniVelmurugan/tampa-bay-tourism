# Project Skills

## Address links

Whenever the UI displays a physical address, make the address clickable and link it to Google Maps using a URL-encoded address query (for example, `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`). If a map icon appears beside the address, include it in the same link. Open external Google Maps links in a new tab with `target="_blank"` and `rel="noreferrer"`.
