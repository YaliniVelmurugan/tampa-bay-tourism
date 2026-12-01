# TODO

- Correct the Google Maps address for restaurants where the mapped location is inaccurate.
- Add a server-side proxy for the That's So Tampa events API so live events work in a static production build (see README "Live events").
- Find a freely licensed photo for Armature Works and TreeUmph! Adventure Course — Wikimedia Commons has none, so both cards fall back to the gradient panel.
- Find freely licensed photos for Hotel Haya, Epicurean Hotel, The Westin Tampa Waterside, Seminole Hard Rock, The Tampa EDITION and JW Marriott Tampa Water Street — their Hospitality cards show the plain panel. (Commons has EDITION and JW Marriott photos, but their uploader relabelled another photographer's work as CC0, so those licences were not trusted.)
- Review the Things to Do descriptions and local tips for accuracy.
- Decide whether the EVENTS nav link on the Events, Places and Things to Do pages should go to `/#events` (home "What's happening") or stay on `/events`.
- Fill in SITE_EMAIL in src/InfoPage.tsx, or leave it empty: the contact page only offers a mailbox when it is set.
- Clean up the test data in src/resources/restaurants.json: one listing is named "Columbia Restaurant-test" with neighbourhood "Ybor City :)".
- Raise the contrast of the smallest captions (text-white/55 and text-white/60 over the teal) to meet 4.5:1, and update the "what is not finished" list on /accessibility once done.
- Download the hotlinked Wikimedia photos into public/images/ and point the credit modules at the local copies.
- Split the bundle per route: all pages ship in one 380 KB chunk.
