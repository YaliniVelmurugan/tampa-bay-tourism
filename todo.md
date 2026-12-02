# TODO

- Correct the Google Maps address for restaurants where the mapped location is inaccurate.
- Find a freely licensed photo for Armature Works and TreeUmph! Adventure Course — Wikimedia Commons has none, so both cards fall back to the gradient panel.
- Replace the illustrative hotel photos (Hotel Haya, Epicurean, Westin Waterside, Seminole Hard Rock, Tampa EDITION, JW Marriott Water Street) with real photos of each hotel once a free or permitted photo exists. Commons has EDITION and JW Marriott photos, but their uploader relabelled another photographer's work as CC0, so those licences were not trusted.
- Review the Things to Do descriptions and local tips for accuracy.
- Decide whether the EVENTS nav link on the Events, Places and Things to Do pages should go to `/#events` (home "What's happening") or stay on `/events`.
- Fill in SITE_EMAIL in src/InfoPage.tsx, or leave it empty: the contact page only offers a mailbox when it is set.
- Build listings for Shopping, Entertainment and Family fun. They are hidden from the `/places` grid until they have a section; add each name to `listedCategoryNames` in `src/placeCategoryData.ts` when it is ready. (`/places/<slug>` still shows the "check back soon" page if someone opens it directly.)
- The newsletter form on the home page is a preview that stores nothing. Connect it to a real mailing list, or keep the wording honest.
- Raise the contrast of the smallest captions (text-white/55 and text-white/60 over the teal) to meet 4.5:1, and update the "what is not finished" list on /accessibility once done.
- Download the hotlinked Wikimedia photos into public/images/ and point the credit modules at the local copies.
- Split the bundle per route: all pages ship in one 380 KB chunk.
- Re-check the Festivals & traditions dates each year (`src/resources/traditions.json`): Gasparilla and the Strawberry Festival name one confirmed 2027 date range, and St. Pete Pride's 2027 dates were not yet announced. The Florida State Fair and Florida State Parks sites block automated link checks, so open those two links by hand.
- Optionally redirect `www.tampabayvisitorsbureau.com` to the bare domain (both serve the site today), and change the default page titles from "Visit Tampa Bay" to "Tampa Bay Visitors Bureau" in `src/siteMeta.ts` and `.figma/make/site.json`.
- The Howl-O-Scream card photo is a 2009 shop entrance at Busch Gardens; swap it for a current photo if a free one appears.
- Credits page: list the official venue websites as the source of hotel, restaurant and attraction facts.
- Test on a real phone, a tablet and Safari or Firefox; the audit so far used browser emulation only.
- Create CloudFormation or script-based publishing that has actually been run (`deploy/aws/` has not), or delete it.
