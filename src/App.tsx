import EventsPage from './EventsPage'
import HomePage from './HomePage'
import PlacesPage from './PlacesPage'
import ThingsToDoPage from './ThingsToDoPage'

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '')
  if (path === '/events') return <EventsPage />
  if (path === '/things-to-do') return <ThingsToDoPage />
  if (path === '/places' || path.startsWith('/places/')) {
    const categorySlug = path.slice('/places/'.length)
    const category = {
      restaurants: 'Restaurants',
      'theme-parks': 'Theme parks',
      nature: 'Nature',
      shopping: 'Shopping',
      entertainment: 'Entertainment',
      hospitality: 'Hospitality',
      'family-fun': 'Family fun',
    }[categorySlug]

    if (path === '/places' || category) {
      return <PlacesPage selectedCategory={category ?? null} />
    }
  }
  return <HomePage />
}
