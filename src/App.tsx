import { useEffect } from 'react'
import CreditsPage from './CreditsPage'
import EventsPage from './EventsPage'
import HomePage from './HomePage'
import InfoPage from './InfoPage'
import NotFoundPage from './NotFoundPage'
import PlacesPage from './PlacesPage'
import SearchPage from './SearchPage'
import ThingsToDoPage from './ThingsToDoPage'
import TraditionsPage from './TraditionsPage'
import TripPage from './TripPage'
import { applyPageMeta, pageMeta, placesCategoryMeta, searchMeta, type PageMeta } from './siteMeta'

/** Slug → display name for `/places/<slug>`. */
const placeCategories: Record<string, string> = {
  restaurants: 'Restaurants',
  'theme-parks': 'Theme parks',
  nature: 'Nature',
  shopping: 'Shopping',
  entertainment: 'Entertainment',
  hospitality: 'Hospitality',
  'family-fun': 'Family fun',
}

/** One route: what to render and the document metadata that belongs with it. */
function route(path: string): { meta: PageMeta; page: React.ReactNode } {
  if (path === '' || path === '/') return { meta: pageMeta.home, page: <HomePage /> }
  if (path === '/events') return { meta: pageMeta.events, page: <EventsPage /> }
  if (path === '/things-to-do') return { meta: pageMeta.thingsToDo, page: <ThingsToDoPage /> }
  if (path === '/festivals') return { meta: pageMeta.festivals, page: <TraditionsPage /> }

  if (path === '/trip') return { meta: pageMeta.trip, page: <TripPage /> }
  if (path === '/credits') return { meta: pageMeta.credits, page: <CreditsPage /> }
  if (path === '/contact') return { meta: pageMeta.contact, page: <InfoPage topic="contact" /> }
  if (path === '/accessibility') return { meta: pageMeta.accessibility, page: <InfoPage topic="accessibility" /> }
  if (path === '/privacy') return { meta: pageMeta.privacy, page: <InfoPage topic="privacy" /> }

  if (path === '/search') {
    const query = new URLSearchParams(window.location.search).get('q') ?? ''
    return { meta: searchMeta(query), page: <SearchPage query={query} /> }
  }

  if (path === '/places') return { meta: pageMeta.places, page: <PlacesPage selectedCategory={null} /> }
  if (path.startsWith('/places/')) {
    const slug = path.slice('/places/'.length)
    const category = placeCategories[slug]
    if (category) {
      return { meta: placesCategoryMeta(category, slug), page: <PlacesPage selectedCategory={category} /> }
    }
  }

  // Anything else is an address this site does not have: say so rather than quietly showing home.
  return { meta: pageMeta.notFound, page: <NotFoundPage path={window.location.pathname} /> }
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '')
  const { meta, page } = route(path)

  // Navigation is a full page load, so this runs once per page: it rewrites the shared shell's
  // title, description, Open Graph tags and canonical link for the route being rendered.
  useEffect(() => {
    applyPageMeta(meta)
  }, [meta])

  return page
}
