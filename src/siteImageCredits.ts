// Photos that belong to the site itself rather than to one listing — at the moment, the skyline in
// the "Your trip, made easy" section of the home page.
//
// The shape matches src/thingsToDoImageCredits.ts so the credits page can render them together.

import type { ThingsToDoImageCredit } from './thingsToDoImageCredits'

export const siteImageCredits = {
  tampaSkyline: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Tampa_night.jpg/1280px-Tampa_night.jpg',
    alt: 'The downtown Tampa skyline at dusk, with the lit bridge reflected in the Hillsborough River',
    title: 'Tampa night',
    creator: 'Dennis Ludlow (Sharkshock)',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tampa_night.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    isVenuePhoto: true,
  },
} as const satisfies Record<string, ThingsToDoImageCredit>

export type SiteImageCreditId = keyof typeof siteImageCredits
