# TODO

- Correct the Google Maps address for restaurants where the mapped location is inaccurate.
- Add a server-side proxy for the That's So Tampa events API so live events work in a static production build (see README "Live events").
- Find a freely licensed photo for Armature Works and TreeUmph! Adventure Course — Wikimedia Commons has none, so both cards fall back to the gradient panel.
- Add hotel listings to the Hospitality category: "Where to stay" in the Plan your stay block links to `/places/hospitality`, which still shows the "check back soon" placeholder.
- Review the Things to Do descriptions and local tips for accuracy.
- Decide whether the EVENTS nav link on the Events, Places and Things to Do pages should go to `/#events` (home "What's happening") or stay on `/events`.
- Fill in SITE_EMAIL in src/InfoPage.tsx, or leave it empty: the contact page only offers a mailbox when it is set.
- Clean up the test data in src/resources/restaurants.json: one listing is named "Columbia Restaurant-test" with neighbourhood "Ybor City :)".
- Raise the contrast of the smallest captions (text-white/55 and text-white/60 over the teal) to meet 4.5:1, and update the "what is not finished" list on /accessibility once done.
- Download the hotlinked Wikimedia photos into public/images/ and point the credit modules at the local copies.
- Split the bundle per route: all pages ship in one 380 KB chunk.
