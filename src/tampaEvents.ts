// Live Tampa Bay events from That's So Tampa, fetched through the /api/tampa-events Vite proxy.

export type EventItem = {
  id: number
  startDay: string
  endDay: string
  date: string
  time: string
  title: string
  venue: string
  price?: string
  description: string
  image?: string
  url: string
}

type ApiEvent = {
  id: number
  title: string
  description: string
  excerpt: string
  url: string
  all_day: boolean
  start_date: string
  end_date: string
  cost: string
  image: false | { url: string; sizes?: Record<string, { url: string }> }
  venue: [] | { venue?: string; city?: string }
}

export const DAYS_AHEAD = 10

const pad = (value: number) => String(value).padStart(2, '0')
export const toDayKey = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
export const addDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
const parseApiDate = (value: string) => {
  const [day, time = '00:00:00'] = value.split(' ')
  const [year, month, date] = day.split('-').map(Number)
  const [hours, minutes] = time.split(':').map(Number)
  return new Date(year, month - 1, date, hours, minutes)
}

export const monthDay = (date: Date) => date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
const clockTime = (date: Date) => date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })

const decodeHtml = (html: string) => new DOMParser().parseFromString(html, 'text/html').body.textContent?.replace(/\s+/g, ' ').trim() ?? ''

function toEventItem(event: ApiEvent): EventItem {
  const start = parseApiDate(event.start_date)
  const end = parseApiDate(event.end_date)
  const startDay = toDayKey(start)
  const endDay = toDayKey(end)
  const sameDay = startDay === endDay
  const sameMonth = start.getMonth() === end.getMonth()

  const date = sameDay
    ? monthDay(start)
    : `${monthDay(start)}–${sameMonth ? end.getDate() : monthDay(end)}`
  const time = event.all_day
    ? 'All day'
    : sameDay && end > start
      ? `${clockTime(start)}–${clockTime(end)}`
      : clockTime(start)

  const venue = Array.isArray(event.venue) ? '' : [event.venue.venue, event.venue.city].filter(Boolean).join(' · ')
  const image = event.image ? (event.image.sizes?.medium_large?.url ?? event.image.url) : undefined

  return {
    id: event.id,
    startDay,
    endDay,
    date,
    time,
    title: decodeHtml(event.title),
    venue: decodeHtml(venue) || 'Tampa Bay',
    price: event.cost ? decodeHtml(event.cost) : undefined,
    description: decodeHtml(event.excerpt || event.description),
    image,
    url: event.url,
  }
}

export async function fetchEvents(from: Date, to: Date, signal: AbortSignal): Promise<EventItem[]> {
  const results: ApiEvent[] = []
  let page = 1
  let totalPages = 1
  do {
    const params = new URLSearchParams({
      start_date: `${toDayKey(from)} 00:00:00`,
      end_date: `${toDayKey(to)} 23:59:59`,
      per_page: '50',
      page: String(page),
    })
    const response = await fetch(`/api/tampa-events?${params}`, { signal })
    if (!response.ok) throw new Error(`Events request failed (${response.status})`)
    const data = await response.json() as { events?: ApiEvent[]; total_pages?: number }
    results.push(...(data.events ?? []))
    totalPages = data.total_pages ?? 1
    page += 1
  } while (page <= totalPages)

  return results.map(toEventItem)
}


export const occursOn = (event: EventItem, day: string) => event.startDay <= day && event.endDay >= day
