// One search index over everything this guide holds: the Things to Do listings, every place in the
// category pages, and the site's own sections. Live events are searched separately on the results
// page, because they come from a feed rather than from here.

import { attractions, familyAdventures } from './thingsToDoData'
import { hotels } from './hotelData'
import { naturePlaces } from './natureData'
import { restaurants } from './restaurantData'
import { themeParks } from './themeParkData'
import { traditions } from './traditionData'

export type SearchResultKind = 'Thing to do' | 'Restaurant' | 'Theme park' | 'Nature' | 'Stay' | 'Festival' | 'Page'

export type SearchResult = {
  id: string
  kind: SearchResultKind
  title: string
  /** The small label above the title — a food category, a neighbourhood, a section name. */
  category: string
  description: string
  /** Where this result lives on this site. */
  href: string
  address?: string
  /** The venue's own website, when it has one. */
  url?: string
  /** Extra words that should match but are not shown. */
  keywords?: string
}

const sitePages: SearchResult[] = [
  {
    id: 'page-things-to-do',
    kind: 'Page',
    title: 'Things to do',
    category: 'SECTION',
    description: 'The ten best things to do in Tampa, plus family adventures further around the bay.',
    href: '/things-to-do',
    keywords: 'attractions sightseeing top ten what to do',
  },
  {
    id: 'page-events',
    kind: 'Page',
    title: 'Events & festivals',
    category: 'SECTION',
    description: 'Everything on in Tampa over the next ten days, with a calendar view and a free-only filter.',
    href: '/events',
    keywords: 'festival concert market whats on calendar free',
  },
  {
    id: 'page-festivals',
    kind: 'Page',
    title: 'Festivals & traditions',
    category: 'SECTION',
    description: 'Gasparilla, the Florida State Fair, Ybor City heritage and manatee season, with the best time to visit in every season.',
    href: '/festivals',
    keywords: 'festival tradition culture heritage season best time to visit seasonal local customs gasparilla pirate',
  },
  {
    id: 'page-places',
    kind: 'Page',
    title: 'Places to go',
    category: 'SECTION',
    description: 'Browse Tampa by category: restaurants, theme parks, nature and more.',
    href: '/places',
    keywords: 'categories directory listings',
  },
  {
    id: 'page-plan',
    kind: 'Page',
    title: 'Plan your trip',
    category: 'SECTION',
    description: 'Visitor guides, the weather and seasons, getting around, and planning your stay.',
    href: '/#plan',
    keywords: 'weather season hurricane streetcar water taxi bus parking airport hotel transport good to know',
  },
  {
    id: 'page-credits',
    kind: 'Page',
    title: 'Photo credits & sources',
    category: 'SECTION',
    description: 'Every photograph and data source used on this site, with its creator and licence.',
    href: '/credits',
    keywords: 'copyright attribution licence license wikimedia commons sources bibliography',
  },
]

const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

/** Everything searchable that lives in this repository. */
export const searchIndex: SearchResult[] = [
  ...attractions.map((attraction) => ({
    id: `attraction-${slug(attraction.title)}`,
    kind: 'Thing to do' as const,
    title: attraction.title,
    category: attraction.category,
    description: attraction.description,
    href: '/things-to-do',
    address: attraction.address,
    url: attraction.url,
    keywords: attraction.highlight,
  })),
  ...familyAdventures.map((attraction) => ({
    id: `family-${slug(attraction.title)}`,
    kind: 'Thing to do' as const,
    title: attraction.title,
    category: attraction.category,
    description: attraction.description,
    href: '/things-to-do',
    address: attraction.address,
    url: attraction.url,
    keywords: `family kids children ${attraction.highlight}`,
  })),
  ...restaurants.map((restaurant) => ({
    id: `restaurant-${slug(restaurant.name)}`,
    kind: 'Restaurant' as const,
    title: restaurant.name,
    category: restaurant.neighborhood,
    description: restaurant.description,
    href: '/places/restaurants',
    address: restaurant.address,
    url: restaurant.url,
    keywords: `${restaurant.cuisine} ${restaurant.area} ${restaurant.foodCategories.join(' ')} eat dining food`,
  })),
  ...themeParks.map((park) => ({
    id: `park-${slug(park.name)}`,
    kind: 'Theme park' as const,
    title: park.name,
    category: park.type,
    description: park.description,
    href: '/places/theme-parks',
    address: park.address,
    url: park.url,
    keywords: `${park.city} rides coaster`,
  })),
  ...naturePlaces.map((place) => ({
    id: `nature-${slug(place.name)}`,
    kind: 'Nature' as const,
    title: place.name,
    category: 'NATURE',
    description: place.description,
    href: '/places/nature',
    address: place.address,
    keywords: 'park trail outdoors wildlife springs beach',
  })),
  ...hotels.map((hotel) => ({
    id: `stay-${slug(hotel.name)}`,
    kind: 'Stay' as const,
    title: hotel.name,
    category: hotel.neighborhood,
    description: hotel.description,
    href: '/places/hospitality',
    address: hotel.address,
    url: hotel.url,
    keywords: `${hotel.type} ${hotel.area} hotel resort stay accommodation lodging where to stay`,
  })),
  ...traditions.map((tradition) => ({
    id: `festival-${slug(tradition.name)}`,
    kind: 'Festival' as const,
    title: tradition.name,
    category: tradition.kind.toUpperCase(),
    description: `${tradition.when}. ${tradition.description}`,
    href: '/festivals',
    address: tradition.address,
    url: tradition.url,
    keywords: `${tradition.seasons.join(' ')} ${tradition.kind} festival tradition seasonal event culture heritage`,
  })),
  ...sitePages,
]

/** Splits a query into the words worth matching. */
export const searchTerms = (query: string): string[] =>
  query
    .toLowerCase()
    .split(/[^a-z0-9']+/)
    .filter((term) => term.length > 1)

function score(result: SearchResult, terms: string[]): number {
  const title = result.title.toLowerCase()
  const category = result.category.toLowerCase()
  const rest = `${result.description} ${result.address ?? ''} ${result.keywords ?? ''}`.toLowerCase()

  let total = 0
  for (const term of terms) {
    if (title.includes(term)) total += title.startsWith(term) ? 12 : 8
    else if (category.includes(term)) total += 4
    else if (rest.includes(term)) total += 2
    else return 0 // every word has to match something, or the result is not about this query
  }
  return total
}

/** The index, filtered and ranked for one query. An empty query matches nothing. */
export function searchSite(query: string): SearchResult[] {
  const terms = searchTerms(query)
  if (terms.length === 0) return []

  return searchIndex
    .map((result) => ({ result, score: score(result, terms) }))
    .filter((scored) => scored.score > 0)
    .sort((a, b) => b.score - a.score || a.result.title.localeCompare(b.result.title))
    .map((scored) => scored.result)
}
