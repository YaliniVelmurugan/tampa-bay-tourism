// Photos that belong to the site itself rather than to one listing: the banner photo at the top of
// the Home, Events, Things to do and Places pages, and the skyline in the "Your trip, made easy"
// section of the home page.
//
// The shape matches src/thingsToDoImageCredits.ts so the credits page can render them together.

import type { ThingsToDoImageCredit } from './thingsToDoImageCredits'

export const siteImageCredits = {
  // Served from public/images/tampa-hero.jpg: the original panorama resized to 1920px wide, so the
  // banner needs no network request. The licence terms are on the Commons page.
  tampaHero: {
    src: '/images/tampa-hero.jpg',
    alt: 'The downtown Tampa skyline across the Hillsborough River at dusk, beside a raised railroad bridge',
    title: 'Hillsborough River Panoramic',
    creator: 'Gregory Urbano',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hillsborough_River_Panoramic_(39899012302).jpg',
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
