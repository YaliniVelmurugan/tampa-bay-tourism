// Photos that belong to the site itself rather than to one listing: the banner photo at the top of
// the Home, Events, Things to do and Places pages, and the skyline in the "Your trip, made easy"
// section of the home page.
//
// The shape matches src/thingsToDoImageCredits.ts so the credits page can render them together.

import type { ThingsToDoImageCredit } from './thingsToDoImageCredits'

export const siteImageCredits = {
  // Served from public/images/tampa-hero.jpg: the original photo resized to 1920px wide by Wikimedia
  // Commons, so the banner needs no network request. The licence terms are on the Commons page.
  tampaHero: {
    src: '/images/tampa-hero.jpg',
    alt: 'Long-exposure photograph of sunset over Tampa Bay, with the two Courtney Campbell Causeway bridges stretching toward an orange horizon',
    title: 'Courtney Campbell Sunset',
    creator: 'Gregory Urbano',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Courtney_Campbell_Sunset_(28222280619).jpg',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    isVenuePhoto: true,
  },
  // The Theme parks thumbnail on the home page and /places (also named in resources/placeCategories.json).
  cheetahHunt: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Cheetah_Hunt_hill.jpg/960px-Cheetah_Hunt_hill.jpg',
    alt: 'The Cheetah Hunt roller coaster train cresting a green and yellow hill at Busch Gardens Tampa Bay, with pink blossom in the foreground',
    title: 'Cheetah Hunt hill',
    creator: 'Jeremy Thompson',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cheetah_Hunt_hill.jpg',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    isVenuePhoto: true,
  },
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
