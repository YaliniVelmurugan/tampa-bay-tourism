import { useEffect, useState } from 'react'
import { DAYS_AHEAD, addDays, fetchEvents, toDayKey, type EventItem } from './tampaEvents'
import { HeroCredit, SiteFooter, SkipLink } from './SitePage'
import { listedPlaceCategories, placeCategorySlug } from './placeCategoryData'
import { traditions } from './traditionData'
import { useMyTrip } from './myTrip'
import { siteImageCredits } from './siteImageCredits'
import { creditLabel, thingsToDoImageCredits, type ThingsToDoImageCreditId } from './thingsToDoImageCredits'
import TripEssentials from './TripEssentials'
import WeatherCard from './WeatherCard'

type IconName =
  | 'arrow'
  | 'calendar'
  | 'chevron'
  | 'compass'
  | 'heart'
  | 'menu'
  | 'pin'
  | 'search'
  | 'sun'
  | 'wave'
  | 'x'

function Icon({ name, className = 'h-5 w-5' }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    calendar: <><path d="M6 2v4M18 2v4M3 9h18" /><rect x="3" y="4" width="18" height="17" rx="2" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
    wave: <><path d="M3 9c3-3 6 3 9 0s6 3 9 0M3 15c3-3 6 3 9 0s6 3 9 0" /></>,
    x: <><path d="m6 6 12 12M18 6 6 18" /></>,
  }

  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

// The three cards under "Start here". Each one names a photo in src/thingsToDoImageCredits.ts, so
// its alt text and its credit come from the same record the Things to Do page uses.
const attractions: { category: string; title: string; place: string; url: string; imageCredit: ThingsToDoImageCreditId }[] = [
  {
    category: 'WILD ENCOUNTERS',
    title: 'The Florida Aquarium',
    place: 'Channel District',
    url: 'https://www.flaquarium.org/',
    imageCredit: 'floridaAquarium',
  },
  {
    category: 'LOCAL FLAVOR',
    title: 'Ybor City',
    place: 'Historic District',
    url: 'https://ybor.org/',
    imageCredit: 'yborCity',
  },
  {
    category: 'ON THE WATER',
    title: 'Riverwalk',
    place: 'Downtown Tampa',
    url: 'https://thetampariverwalk.com/',
    imageCredit: 'riverwalk',
  },
]

const HOME_EVENT_COUNT = 8

// Ongoing events that began before today are shown under today's date.
const displayDate = (event: EventItem, todayKey: string) => {
  const [year, month, day] = (event.startDay < todayKey ? todayKey : event.startDay).split('-').map(Number)
  const date = new Date(year, month - 1, day)
  return { day: String(day), month: date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase() }
}

/** The traditions the home page teases; the rest are on /festivals. */
const featuredNames = ['Gasparilla Pirate Fest', "Ybor City's cigar heritage", 'The Tampa Cuban sandwich', 'Manatee season at the Manatee Viewing Center']
const featuredTraditions = featuredNames.map((name) => {
  const tradition = traditions.find((item) => item.name === name)
  if (!tradition) throw new Error(`Featured tradition not found: ${name}`)
  return tradition
})

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { saved, toggle: toggleSaved } = useMyTrip()
  const [query, setQuery] = useState('')
  const [signedUp, setSignedUp] = useState(false)
  const [events, setEvents] = useState<EventItem[]>([])
  const [eventsStatus, setEventsStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [todayKey] = useState(() => toDayKey(new Date()))

  // Links from other pages (e.g. /#discover) arrive before React renders the target, so scroll once it exists.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    fetchEvents(today, addDays(today, DAYS_AHEAD), controller.signal)
      .then((items) => {
        setEvents(items.slice(0, HOME_EVENT_COUNT))
        setEventsStatus('ready')
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return
        setEventsStatus('error')
      })
    return () => controller.abort()
  }, [])

  const explore = () => {
    document.querySelector('#discover')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#f7f3ea] text-[#113b3d]">
      <SkipLink />
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="mx-auto flex h-24 max-w-[1440px] items-center justify-between px-5 text-white sm:px-8 lg:px-12">
          <a href="/" className="group flex items-center gap-3" aria-label="Tampa Bay Visitors Bureau home">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-white/50 bg-white/10 backdrop-blur">
              <Icon name="wave" className="h-6 w-6" />
            </span>
            <span className="leading-none">
              <strong className="block font-display text-[1.35rem] font-normal tracking-wide">TAMPA BAY</strong>
              <span className="mt-1 block text-[9px] font-bold tracking-[.2em] text-white/75">VISITORS BUREAU</span>
            </span>
          </a>

          <nav className="hidden items-center gap-4 text-[10px] font-bold tracking-[.13em] lg:flex xl:gap-8 xl:text-[12px]">
            <a className="nav-link" href="#discover">THINGS TO DO</a>
            <a className="nav-link" href="#events">EVENTS</a>
            <a className="nav-link" href="#places">PLACES TO GO</a>
            <a className="nav-link" href="#traditions"><span className="xl:hidden">FESTIVALS</span><span className="hidden xl:inline">FESTIVALS &amp; SEASONS</span></a>
            <a className="nav-link" href="#plan">PLAN YOUR TRIP</a>
            <a className="nav-link" href="#about">OUR TAMPA</a>
          </nav>

          <div className="flex items-center gap-2">
            <a href="/trip" className="hidden h-10 items-center gap-2 rounded-full border border-white/40 px-4 text-[11px] font-bold tracking-wider transition hover:bg-white hover:text-[#113b3d] sm:flex">
              <Icon name="heart" className="h-4 w-4" />
              MY TRIP {saved.length > 0 && `(${saved.length})`}
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-black/10 lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              <Icon name={menuOpen ? 'x' : 'menu'} />
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav id="mobile-navigation" className="mx-5 rounded-2xl bg-[#f7f3ea] p-6 text-[#113b3d] shadow-2xl lg:hidden">
            {['Things to do', 'Events', 'Places to go', 'Festivals & seasons', 'Plan your trip', 'Our Tampa', 'My trip'].map((item, index) => (
              <a key={item} onClick={() => setMenuOpen(false)} href={['#discover', '#events', '#places', '#traditions', '#plan', '#about', '/trip'][index]} className="flex items-center justify-between border-b border-[#113b3d]/10 py-4 font-bold uppercase tracking-wider">
                {item}<Icon name="chevron" className="h-4 w-4" />
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="main">
        <section className="hero relative flex min-h-[420px] items-end overflow-hidden px-5 pb-8 pt-[6.5rem] text-white sm:px-8 lg:min-h-[460px] lg:px-12 lg:pb-10">
          <div className="absolute inset-0">
            <img src={siteImageCredits.tampaHero.src} alt={siteImageCredits.tampaHero.alt} className="h-full w-full object-cover object-[70%_50%]" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,42,44,.78)_0%,rgba(7,37,39,.32)_50%,rgba(4,27,30,.12)_100%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(5,32,34,.62)_0%,transparent_48%,rgba(3,24,26,.35)_100%)]" />
          </div>
          <HeroCredit />

          <div className="relative z-10 mx-auto w-full max-w-[1344px]">
            <div className="mb-5 flex items-center gap-3 text-[11px] font-bold tracking-[.24em] text-[#ffd876]">
              <span className="h-px w-10 bg-[#ffd876]" />
              FLORIDA&apos;S MOST
            </div>
            <h1 className="max-w-3xl font-display text-[clamp(2.6rem,5vw,4.25rem)] leading-[.85] tracking-[-.04em]">
              Beautiful<br /><span className="italic text-[#ffcf63]">Tampa.</span>
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-6 text-white/85 sm:text-base">
              Where waterfront days meet historic nights. Come discover a city with sunshine in its soul.
            </p>

            {/* A real GET form: it lands on /search?q=…, so a search can be shared and reloaded. */}
            <form
              action="/search"
              method="get"
              role="search"
              onSubmit={(event) => {
                // Nothing typed: send them down to the attractions rather than to an empty result page.
                if (!query.trim()) {
                  event.preventDefault()
                  explore()
                }
              }}
              className="mt-6 flex max-w-[780px] flex-col overflow-hidden rounded-2xl bg-white p-2 text-[#113b3d] shadow-[0_20px_60px_rgba(0,0,0,.25)] sm:flex-row"
            >
              <div className="flex flex-1 items-center gap-3 px-4 py-3">
                <label htmlFor="hero-search" className="sr-only">
                  Search attractions, places and events in Tampa
                </label>
                <Icon name="search" className="h-5 w-5 text-[#e45f3c]" />
                <input
                  id="hero-search"
                  name="q"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="What are you looking for?"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-[#113b3d]/45"
                />
              </div>
              <div className="mx-2 hidden w-px bg-[#113b3d]/10 sm:block" />
              <button type="submit" className="flex items-center justify-center gap-2 rounded-xl bg-[#e55e3d] px-7 py-4 text-xs font-bold tracking-[.15em] text-white transition hover:bg-[#c84b2d]">
                {query.trim() ? 'SEARCH' : 'EXPLORE'} <Icon name="arrow" className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[11px] font-bold tracking-[.14em] text-white/75">
              <span className="text-white/45">POPULAR:</span>
              <a href="https://thetampariverwalk.com/" target="_blank" rel="noreferrer" className="border-b border-white/30 pb-1 hover:text-white">RIVERWALK</a>
              <a href="https://ybor.org/" target="_blank" rel="noreferrer" className="border-b border-white/30 pb-1 hover:text-white">YBOR CITY</a>
              <a href="https://www.flaquarium.org/" target="_blank" rel="noreferrer" className="border-b border-white/30 pb-1 hover:text-white">FLORIDA AQUARIUM</a>
              <a href="/events" className="border-b border-white/30 pb-1 hover:text-white">THIS WEEKEND</a>
            </div>
          </div>

          <div className="absolute bottom-8 right-10 hidden items-center gap-3 text-[10px] font-bold tracking-[.18em] text-white/70 xl:flex">
            <span>SCROLL TO DISCOVER</span><span className="h-px w-14 bg-white/50" />
          </div>
        </section>

        <section id="discover" className="px-5 pb-20 pt-16 sm:px-8 lg:px-12 lg:pb-24 lg:pt-20">
          <div className="mx-auto max-w-[1344px]">
            <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
              <div>
                <p className="eyebrow">FIND YOUR FAVORITE TAMPA</p>
                <h2 className="mt-5 max-w-xl font-display text-5xl leading-[.95] tracking-[-.03em] sm:text-6xl">
                  More than a<br /><span className="italic text-[#e55e3d]">sunny disposition.</span>
                </h2>
              </div>
              <div className="lg:pb-2">
                <p className="max-w-xl text-base leading-7 text-[#31595a]">Thrilling rides, wild encounters, Cuban culture, and sparkling water are all part of the story. Make your own Tampa Bay adventure.</p>
                <a href="/things-to-do" className="mt-7 inline-flex items-center gap-3 text-xs font-bold tracking-[.16em] text-[#e55e3d]">VIEW ALL THINGS TO DO <Icon name="arrow" className="h-4 w-4" /></a>
              </div>
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {attractions.map((item, index) => {
                const isSaved = saved.includes(item.title)
                const credit = thingsToDoImageCredits[item.imageCredit]
                return (
                  <article key={item.title} className={`group relative min-h-[470px] overflow-hidden rounded-[1.35rem] ${index === 1 ? 'md:translate-y-8' : ''}`}>
                    <img src={credit.src} alt={credit.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#082f31]/90 via-transparent to-black/10" />
                    <button
                      onClick={() => toggleSaved(item.title)}
                      className={`absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full backdrop-blur transition ${isSaved ? 'bg-[#e55e3d] text-white' : 'bg-white/90 text-[#113b3d] hover:bg-white'}`}
                      aria-label={`${isSaved ? 'Remove' : 'Add'} ${item.title} ${isSaved ? 'from' : 'to'} trip`}
                    >
                      <Icon name="heart" className={`h-5 w-5 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                    <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                      <p className="text-[10px] font-bold tracking-[.22em] text-[#ffcf63]">{item.category}</p>
                      <h3 className="mt-3 font-display text-3xl">
                        <a href={item.url} target="_blank" rel="noreferrer" className="transition hover:text-[#ffcf63]">{item.title}</a>
                      </h3>
                      <p className="mt-3 flex items-center gap-2 text-xs text-white/70"><Icon name="pin" className="h-4 w-4" />{item.place}</p>
                      <a href={item.url} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold tracking-[.18em] text-[#ffcf63] hover:text-white">
                        VISIT WEBSITE <Icon name="arrow" className="h-4 w-4" />
                      </a>
                      <a href={credit.sourceUrl} target="_blank" rel="noreferrer" className="mt-2 inline-block text-[9px] text-white/70 underline underline-offset-2 hover:text-white">
                        Photo: {creditLabel(credit)}
                      </a>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="plan" className="bg-[#0d3d3e] px-5 py-20 text-white sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-[1344px] gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-12">
            <div className="relative overflow-hidden rounded-[1.5rem]">
              <img
                src={siteImageCredits.tampaSkyline.src}
                alt={siteImageCredits.tampaSkyline.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover object-[50%_45%] lg:aspect-auto lg:h-full lg:min-h-[480px]"
              />
              <WeatherCard className="absolute bottom-5 left-5" />
              <a
                href={siteImageCredits.tampaSkyline.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-3 right-3 rounded-full bg-black/45 px-2.5 py-1 text-[9px] text-white/85 backdrop-blur transition hover:text-white"
              >
                Photo: {creditLabel(siteImageCredits.tampaSkyline)}
              </a>
            </div>
            <div className="lg:self-center lg:pl-12">
              <p className="eyebrow text-[#ffcf63] before:bg-[#ffcf63]">GOOD TO KNOW</p>
              <h2 className="mt-5 font-display text-5xl leading-none sm:text-6xl">Your trip,<br /><span className="italic text-[#ffcf63]">made easy.</span></h2>
              <p className="mt-6 max-w-lg leading-7 text-white/68">From the best time to visit to where to park, we&apos;ve gathered everything you need for an effortless escape.</p>
              <TripEssentials />
            </div>
          </div>
        </section>

        <section id="events" className="px-5 pt-12 sm:px-8 lg:px-12 lg:pt-14">
          <div className="mx-auto max-w-[1344px]">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">MARK YOUR CALENDAR</p>
                <h2 className="mt-4 font-display text-5xl transition hover:text-[#e55e3d] sm:text-6xl">
                  <a href="/events">What&apos;s happening.</a>
                </h2>
              </div>
              <a href="/events" className="inline-flex items-center gap-3 text-xs font-bold tracking-[.15em] text-[#e55e3d]">SEE ALL EVENTS <Icon name="arrow" className="h-4 w-4" /></a>
            </div>

            {eventsStatus === 'ready' && events.length > 0 ? (
              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {events.map((event) => {
                  const { day, month } = displayDate(event, todayKey)
                  return (
                    <article key={event.id} className="group flex flex-col overflow-hidden rounded-[1.25rem] border border-[#113b3d]/12 bg-white transition hover:-translate-y-1 hover:border-[#e55e3d]/45 hover:shadow-[0_18px_40px_rgba(17,59,61,.09)]">
                      <a href={event.url} target="_blank" rel="noreferrer" className="relative block aspect-[1.85/1] overflow-hidden bg-[#e8e2d5]" aria-label={`Details for ${event.title}`}>
                        {event.image ? (
                          <img src={event.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                        ) : (
                          <span className="absolute inset-0 grid place-items-center text-[#113b3d]/30"><Icon name="calendar" className="h-8 w-8" /></span>
                        )}
                        <span className="absolute left-3 top-3 flex h-11 w-11 flex-col items-center justify-center rounded-lg bg-[#f7f3ea]/95 shadow-[0_6px_18px_rgba(17,59,61,.18)]">
                          <span className="font-display text-lg leading-none text-[#e55e3d]">{day}</span>
                          <span className="mt-0.5 text-[8px] font-bold tracking-[.16em]">{month}</span>
                        </span>
                      </a>
                      <div className="flex flex-1 flex-col p-4">
                        <h3 className="font-display text-base leading-snug transition group-hover:text-[#e55e3d]">
                          <a href={event.url} target="_blank" rel="noreferrer">{event.title}</a>
                        </h3>
                        <p className="mt-2 flex flex-col gap-0.5 text-[11px] leading-[1.45] text-[#31595a]">
                          <span>{event.venue}</span>
                          <span>{event.time}{event.price ? ` · ${event.price}` : ''}</span>
                        </p>
                        <a href={event.url} target="_blank" rel="noreferrer" className="mt-auto flex items-center gap-2 pt-3 text-[9px] font-bold tracking-[.14em] text-[#e55e3d]" aria-label={`More about ${event.title}`}>
                          DETAILS <Icon name="arrow" className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                        </a>
                      </div>
                    </article>
                  )
                })}
              </div>
            ) : (
              <div className="mt-12 border-y border-[#113b3d]/15 py-12 text-center">
                <p className="font-display text-2xl">
                  {eventsStatus === 'loading' ? 'Loading upcoming events…' : eventsStatus === 'error' ? 'Events are taking a break' : 'No upcoming events right now'}
                </p>
                {eventsStatus !== 'loading' && (
                  <a href="/events" className="mt-4 inline-flex items-center gap-2 text-xs font-bold tracking-[.15em] text-[#e55e3d]">BROWSE THE EVENTS PAGE <Icon name="arrow" className="h-4 w-4" /></a>
                )}
              </div>
            )}
          </div>
        </section>

        <section id="places" className="px-5 pt-12 sm:px-8 lg:px-12 lg:pt-14">
          <div className="mx-auto max-w-[1344px]">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">WHERE TO NEXT</p>
                <h2 className="mt-4 font-display text-5xl transition hover:text-[#e55e3d] sm:text-6xl">
                  <a href="/places">Places to go.</a>
                </h2>
              </div>
              <a href="/places" className="inline-flex items-center gap-3 text-xs font-bold tracking-[.15em] text-[#e55e3d]">SEE ALL PLACES <Icon name="arrow" className="h-4 w-4" /></a>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {listedPlaceCategories.map((category) => (
                <a
                  key={category.name}
                  href={`/places/${placeCategorySlug(category.name)}`}
                  className="group overflow-hidden rounded-[1.35rem] border border-[#113b3d]/12 bg-white/65 transition duration-300 hover:-translate-y-1 hover:border-[#e55e3d]/50 hover:shadow-[0_18px_40px_rgba(17,59,61,.09)]"
                >
                  <div className="relative h-40 overflow-hidden bg-[#d8dfd9]">
                    <img src={category.image} alt={category.imageAlt} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    <span className="absolute bottom-2 left-2 rounded-full bg-[#082f31]/85 px-2.5 py-1 text-[9px] font-medium text-white">Photo: {category.credit}</span>
                  </div>
                  <h3 className="px-6 py-5 font-display text-3xl tracking-[-.02em] transition group-hover:text-[#e55e3d]">{category.name}</h3>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="traditions" className="px-5 pb-16 pt-12 sm:px-8 lg:px-12 lg:pb-20 lg:pt-14">
          <div className="mx-auto max-w-[1344px]">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">LOCAL TRADITIONS</p>
                <h2 className="mt-4 font-display text-5xl transition hover:text-[#e55e3d] sm:text-6xl">
                  <a href="/festivals">Festivals &amp; traditions.</a>
                </h2>
              </div>
              <a href="/festivals" className="inline-flex items-center gap-3 text-xs font-bold tracking-[.15em] text-[#e55e3d]">SEE EVERY SEASON <Icon name="arrow" className="h-4 w-4" /></a>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredTraditions.map((tradition) => (
                <a
                  key={tradition.name}
                  href="/festivals"
                  className="group flex flex-col rounded-[1.35rem] bg-[linear-gradient(135deg,#0d3d3e_0%,#1f6b68_60%,#e55e3d_140%)] p-6 text-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(17,59,61,.18)]"
                >
                  <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#ffcf63]">{tradition.kind}</p>
                  <h3 className="mt-3 font-display text-3xl leading-tight">{tradition.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-white/80">{tradition.when}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold tracking-[.16em] text-[#ffcf63] group-hover:text-white">LEARN MORE <Icon name="arrow" className="h-4 w-4" /></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="bg-[#082f31] px-5 pb-16 pt-16 text-white sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-[1344px] gap-12 lg:grid-cols-[1.2fr_.8fr]">
            <div>
              <h2 className="font-display text-4xl leading-tight sm:text-5xl">Let Tampa brighten<br />your inbox.</h2>
              <p className="mt-4 text-sm text-white/60">Fresh events, local finds, and travel inspiration—sunshine included.</p>
            </div>
            <form
              className="self-end"
              onSubmit={(event) => {
                event.preventDefault()
                setSignedUp(true)
              }}
            >
              <label htmlFor="newsletter-email" className="text-[10px] font-bold tracking-[.2em] text-[#ffcf63]">
                YOUR EMAIL ADDRESS
              </label>
              <div className="mt-3 flex border-b border-white/40 pb-3">
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  required
                  placeholder="hello@example.com"
                  className="flex-1 bg-transparent outline-none placeholder:text-white/35"
                />
                <button type="submit" className="flex items-center gap-2 text-xs font-bold tracking-[.13em]">
                  SIGN ME UP <Icon name="arrow" className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-xs leading-5 text-white/55" role="status">
                {signedUp
                  ? 'Thanks for your interest. This newsletter sign-up is a preview, so your address was not saved or sent anywhere.'
                  : 'Preview only: we do not store or send your address. See our privacy page.'}
              </p>
            </form>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
