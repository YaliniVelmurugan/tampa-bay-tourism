import { useEffect, useState } from 'react'
import SitePage, { SiteIcon } from './SitePage'
import { searchSite, searchTerms, type SearchResult, type SearchResultKind } from './searchIndex'
import { DAYS_AHEAD, addDays, fetchEvents, type EventItem } from './tampaEvents'

const mapsUrl = (address: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

const kindOrder: SearchResultKind[] = ['Thing to do', 'Restaurant', 'Theme park', 'Nature', 'Stay', 'Festival', 'Page']

const kindLabels: Record<SearchResultKind, string> = {
  'Thing to do': 'Things to do',
  Restaurant: 'Restaurants',
  'Theme park': 'Theme parks',
  Nature: 'Nature',
  Stay: 'Where to stay',
  Festival: 'Festivals & traditions',
  Page: 'Pages on this site',
}

/** Live events whose title, venue or description match every word of the query. */
function matchingEvents(events: EventItem[], query: string): EventItem[] {
  const terms = searchTerms(query)
  if (terms.length === 0) return []
  return events.filter((event) => {
    const haystack = `${event.title} ${event.venue} ${event.description}`.toLowerCase()
    return terms.every((term) => haystack.includes(term))
  })
}

function ResultCard({ result }: { result: SearchResult }) {
  return (
    <li className="group rounded-2xl border border-[#113b3d]/12 bg-white p-5 transition hover:border-[#113b3d]/35 hover:shadow-[0_18px_40px_-28px_rgba(17,59,61,.65)]">
      <p className="text-[9px] font-bold tracking-[.18em] text-[#e55e3d]">{result.category.toUpperCase()}</p>
      <h3 className="mt-2 font-display text-2xl leading-tight">
        <a href={result.href} className="transition group-hover:text-[#0d3d3e]">
          {result.title}
        </a>
      </h3>
      <p className="mt-2 text-sm leading-6 text-[#113b3d]/70">{result.description}</p>

      {result.address && (
        <a
          href={mapsUrl(result.address)}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-start gap-1.5 text-xs text-[#113b3d]/60 underline-offset-4 hover:underline"
        >
          <SiteIcon name="pin" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {result.address}
        </a>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-bold tracking-[.13em]">
        <a href={result.href} className="inline-flex items-center gap-2 text-[#e55e3d]">
          SEE IT ON THIS SITE <SiteIcon name="arrow" className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
        </a>
        {result.url && (
          <a href={result.url} target="_blank" rel="noreferrer" className="text-[#113b3d]/55 transition hover:text-[#113b3d]">
            OFFICIAL SITE ↗
          </a>
        )}
      </div>
    </li>
  )
}

export default function SearchPage({ query }: { query: string }) {
  const [draft, setDraft] = useState(query)
  const [events, setEvents] = useState<EventItem[]>([])
  const [eventsStatus, setEventsStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  const results = searchSite(query)
  const eventMatches = matchingEvents(events, query)
  const total = results.length + eventMatches.length

  useEffect(() => {
    if (!query.trim()) {
      setEventsStatus('ready')
      return
    }
    const controller = new AbortController()
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    fetchEvents(today, addDays(today, DAYS_AHEAD), controller.signal)
      .then((items) => {
        setEvents(items)
        setEventsStatus('ready')
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return
        setEventsStatus('error')
      })
    return () => controller.abort()
  }, [query])

  return (
    <SitePage>
      <section className="px-5 pb-20 pt-12 sm:px-8 lg:px-12 lg:pb-24">
        <div className="mx-auto max-w-[1100px]">
          <p className="eyebrow text-[#e55e3d]">SEARCH</p>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,4.5vw,3.5rem)] leading-[.95] tracking-[-.03em]">
            {query.trim() ? <>Results for “{query}”</> : <>Search the guide</>}
          </h1>

          <form action="/search" method="get" role="search" className="mt-7 max-w-xl">
            <label htmlFor="site-search" className="text-[10px] font-bold tracking-[.2em] text-[#113b3d]/60">
              SEARCH ATTRACTIONS, PLACES AND EVENTS
            </label>
            <div className="mt-3 flex items-center gap-3 rounded-full border border-[#113b3d]/20 bg-white px-5 py-3">
              <SiteIcon name="search" className="h-5 w-5 shrink-0 text-[#113b3d]/45" />
              <input
                id="site-search"
                name="q"
                type="search"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Try “aquarium”, “Cuban”, “free”…"
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-[#113b3d]/35"
              />
              <button type="submit" className="text-[10px] font-bold tracking-[.14em] text-[#e55e3d]">
                SEARCH
              </button>
            </div>
          </form>

          {query.trim() && (
            <p className="mt-6 text-sm text-[#113b3d]/65" role="status">
              {total === 0
                ? 'Nothing matched that search.'
                : `${total} result${total === 1 ? '' : 's'}${eventsStatus === 'loading' ? ' so far — still checking events…' : ''}`}
            </p>
          )}

          {query.trim() && total === 0 && eventsStatus !== 'loading' && (
            <div className="mt-8 rounded-2xl border border-[#113b3d]/12 bg-white p-8">
              <p className="font-display text-2xl">Try one of these instead</p>
              <ul className="mt-5 grid gap-2.5 text-sm">
                {[
                  ['Things to do in Tampa', '/things-to-do'],
                  ['Events over the next ten days', '/events'],
                  ['Places to go, by category', '/places'],
                ].map(([label, href]) => (
                  <li key={href}>
                    <a href={href} className="inline-flex items-center gap-2 text-[#e55e3d]">
                      {label} <SiteIcon name="arrow" className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {eventMatches.length > 0 && (
            <section className="mt-12">
              <h2 className="font-display text-3xl">Events ({eventMatches.length})</h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {eventMatches.map((event) => (
                  <li
                    key={event.id}
                    className="group rounded-2xl border border-[#113b3d]/12 bg-white p-5 transition hover:border-[#113b3d]/35"
                  >
                    <p className="text-[9px] font-bold tracking-[.18em] text-[#e55e3d]">
                      {event.date.toUpperCase()} · {event.time.toUpperCase()}
                    </p>
                    <h3 className="mt-2 font-display text-xl leading-snug">{event.title}</h3>
                    <p className="mt-1 text-xs text-[#113b3d]/60">{event.venue}</p>
                    <a
                      href={event.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold tracking-[.13em] text-[#e55e3d]"
                    >
                      EVENT DETAILS <SiteIcon name="arrow" className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {kindOrder.map((kind) => {
            const group = results.filter((result) => result.kind === kind)
            if (group.length === 0) return null
            return (
              <section key={kind} className="mt-12">
                <h2 className="font-display text-3xl">
                  {kindLabels[kind]} ({group.length})
                </h2>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {group.map((result) => (
                    <ResultCard key={result.id} result={result} />
                  ))}
                </ul>
              </section>
            )
          })}

          {query.trim() && eventsStatus === 'error' && (
            <p className="mt-10 text-xs text-[#113b3d]/50">
              The live events feed could not be reached, so events are not included in these results.
            </p>
          )}
        </div>
      </section>
    </SitePage>
  )
}
