// Per-page document metadata.
//
// `.figma/make/site.json` can only set one title and one description for the whole site, and the
// pages are served by one static shell, so every route would otherwise share them. `applyPageMeta`
// runs once per page load (navigation here is a full page load) and rewrites the title, the
// description, the Open Graph pair and the canonical link for the route that is rendering.

export type PageMeta = {
  /** The part before " | Visit Tampa Bay"; the home page passes its own full title. */
  title: string
  description: string
  /** Path of this page, used for the canonical URL. */
  path: string
}

const SITE_NAME = 'Visit Tampa Bay'

const pageTitle = (meta: PageMeta) => (meta.path === '/' ? meta.title : `${meta.title} | ${SITE_NAME}`)

function setMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function setCanonical(path: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.appendChild(link)
  }
  link.href = new URL(path, window.location.origin).href
}

/** Rewrites the shell's title, description, Open Graph tags and canonical link for one route. */
export function applyPageMeta(meta: PageMeta) {
  const title = pageTitle(meta)
  document.title = title
  setMeta('meta[name="description"]', 'name', 'description', meta.description)
  setMeta('meta[property="og:title"]', 'property', 'og:title', title)
  setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description)
  setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME)
  setMeta('meta[property="og:type"]', 'property', 'og:type', 'website')
  setMeta('meta[property="og:url"]', 'property', 'og:url', new URL(meta.path, window.location.origin).href)
  setCanonical(meta.path)
}

export const pageMeta = {
  home: {
    title: 'Visit Tampa Bay — Official Visitor Guide to Tampa, Florida',
    description:
      'Plan a trip to Tampa Bay: top attractions, this week’s events and festivals, restaurants, theme parks, nature and practical visitor information.',
    path: '/',
  },
  events: {
    title: 'Events & Festivals',
    description:
      'Live listings of what is on in Tampa over the next ten days — festivals, markets, concerts and free events, with dates, venues and ticket links.',
    path: '/events',
  },
  thingsToDo: {
    title: 'Things to Do',
    description:
      'The ten best things to do in Tampa, plus family trips around the bay: aquariums, historic Ybor City, the Riverwalk, theme parks and the Gulf beaches.',
    path: '/things-to-do',
  },
  festivals: {
    title: 'Festivals & Traditions',
    description:
      'Gasparilla, the Florida State Fair, Ybor City’s cigar heritage, the Tampa Cuban sandwich and manatee season: what to see in Tampa Bay in every season, with official links.',
    path: '/festivals',
  },
  places: {
    title: 'Places to Go',
    description:
      'Browse Tampa by category — restaurants, theme parks, nature preserves and more — with addresses, descriptions and links to every venue.',
    path: '/places',
  },
  credits: {
    title: 'Photo Credits & Sources',
    description:
      'Every photograph and data source used on this Tampa Bay visitor guide, with its creator, licence and a link to the original.',
    path: '/credits',
  },
  trip: {
    title: 'My Trip',
    description:
      'The attractions, restaurants and places you have saved while browsing this Tampa Bay guide, kept in your own browser.',
    path: '/trip',
  },
  contact: {
    title: 'Contact',
    description:
      'Who to contact about Tampa Bay visitor information, city services, the airport and the convention centre — and how to reach the team behind this guide.',
    path: '/contact',
  },
  accessibility: {
    title: 'Accessibility Statement',
    description:
      'How this Tampa Bay visitor guide is built to work with a keyboard, a screen reader and reduced motion, what is not finished yet, and how to report a problem.',
    path: '/accessibility',
  },
  privacy: {
    title: 'Privacy',
    description:
      'This guide has no accounts, no analytics and no advertising. What your browser requests while a page loads, and what stays on your own device.',
    path: '/privacy',
  },
  notFound: {
    title: 'Page Not Found',
    description: 'That page does not exist on the Tampa Bay visitor guide. Try things to do, events or places to go.',
    path: '/404',
  },
} as const satisfies Record<string, PageMeta>

/** The title and description for a search results page. */
export const searchMeta = (query: string): PageMeta => ({
  title: query.trim() ? `Search: ${query.trim()}` : 'Search',
  description: 'Search Tampa Bay attractions, restaurants, theme parks, nature and live events in one place.',
  path: query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : '/search',
})

/** The title and description for one `/places/:category` page. */
export const placesCategoryMeta = (category: string, slug: string): PageMeta => ({
  title: `${category} in Tampa`,
  description: `${category} in and around Tampa Bay, with descriptions, addresses and official links for every listing.`,
  path: `/places/${slug}`,
})
