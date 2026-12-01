import { useState } from 'react'

type IconName = 'arrow' | 'calendar' | 'chevron' | 'compass' | 'pin' | 'sun'

function Icon({ name, className = 'h-5 w-5' }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    calendar: <><path d="M6 2v4M18 2v4M3 9h18" /><rect x="3" y="4" width="18" height="17" rx="2" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  }

  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

/** A link out to an official resource, or a plain fact when it has no `href`. */
type Resource = {
  label: string
  note: string
  href?: string
}

type Essential = {
  id: string
  icon: IconName
  label: string
  blurb: string
  items: Resource[]
}

// Every link here points at an official source: the City of Tampa, the operator of the service,
// the National Weather Service, or a page on this site. Check a link still resolves before adding one.
const essentials: Essential[] = [
  {
    id: 'visitor-guide',
    icon: 'compass',
    label: 'Visitor guide',
    blurb: 'Official guides, maps and self-guided tours to get your bearings before you arrive.',
    items: [
      {
        label: 'Visit Tampa Bay',
        note: 'The destination’s own visitor guide, with neighbourhood and itinerary ideas.',
        href: 'https://www.visittampabay.com/',
      },
      {
        label: 'City of Tampa guides',
        note: 'Events, city history and downtown guides published by the city.',
        href: 'https://www.tampa.gov/guide',
      },
      {
        label: 'Public art walking tours',
        note: 'Self-guided tours of the downtown lighting installations and Riverwalk art.',
        href: 'https://www.tampa.gov/art-programs/information-resources/visitors',
      },
      {
        label: 'Things to do in Tampa',
        note: 'Our own top ten, plus family trips further around the bay.',
        href: '/things-to-do',
      },
    ],
  },
  {
    id: 'weather-seasons',
    icon: 'sun',
    label: 'Weather & seasons',
    blurb: 'Tampa is warm all year, but the season you choose changes the trip. Today’s conditions are on the photo above.',
    items: [
      {
        label: 'December to April',
        note: 'Dry, mild and sunny — the busiest months, so book early.',
      },
      {
        label: 'June to September',
        note: 'Hot and humid, with short afternoon thunderstorms most days. Plan outdoor time for the morning.',
      },
      {
        label: 'Hurricane season',
        note: 'The Atlantic season runs 1 June to 30 November. Travel insurance is worth it in those months.',
      },
      {
        label: 'National Weather Service, Tampa Bay',
        note: 'The official local forecast, watches and warnings.',
        href: 'https://www.weather.gov/tbw/',
      },
      {
        label: 'National Hurricane Center',
        note: 'Tropical outlooks and active storm tracks.',
        href: 'https://www.nhc.noaa.gov/',
      },
    ],
  },
  {
    id: 'getting-around',
    icon: 'pin',
    label: 'Getting around',
    blurb: 'Downtown and Ybor City are walkable, and the streetcar, water taxi and buses join the rest together.',
    items: [
      {
        label: 'TECO Line Streetcar',
        note: 'Heritage streetcars between downtown, Channelside and Ybor City.',
        href: 'https://tecolinestreetcar.org/',
      },
      {
        label: 'Pirate Water Taxi',
        note: 'Hop-on, hop-off stops along the Riverwalk and the Hillsborough River.',
        href: 'https://piratewatertaxi.com/',
      },
      {
        label: 'HART buses',
        note: 'Routes, fares and trip planning across Hillsborough County.',
        href: 'https://www.gohart.org/',
      },
      {
        label: 'Parking in Tampa',
        note: 'City garages, lots, street parking and rates.',
        href: 'https://www.tampa.gov/parking',
      },
      {
        label: 'Maps and directions',
        note: 'The city’s own maps, including quick maps to popular places.',
        href: 'https://www.tampa.gov/maps',
      },
      {
        label: 'Transportation options',
        note: 'How the city lists every way of moving around, in one place.',
        href: 'https://www.tampa.gov/info/transportation-and-travel',
      },
    ],
  },
  {
    id: 'plan-your-stay',
    icon: 'calendar',
    label: 'Plan your stay',
    blurb: 'Pick a base, see what is on while you are here, and sort the arrival.',
    items: [
      {
        label: 'Where to stay',
        note: 'Hotels and resorts by neighbourhood, from downtown to the Gulf beaches.',
        href: '/places/hospitality',
      },
      {
        label: 'What’s on',
        note: 'Live events for today and the next ten days.',
        href: '/events',
      },
      {
        label: 'Places to go',
        note: 'Restaurants, theme parks, nature and more, by category.',
        href: '/places',
      },
      {
        label: 'Tampa International Airport',
        note: 'Flights, terminals and ground transport into the city.',
        href: 'https://www.tampaairport.com/',
      },
      {
        label: 'Tampa Convention Center',
        note: 'Event schedules and visitor information for the waterfront venue.',
        href: 'https://www.tampa.gov/tcc',
      },
    ],
  },
]

const isExternal = (href: string) => href.startsWith('http')

/**
 * The four "Good to know" blocks. Each tile opens one shared panel below the grid, so the
 * two-column layout never reflows around an expanding card.
 */
export default function TripEssentials() {
  const [openId, setOpenId] = useState<string | null>(null)
  const open = essentials.find((essential) => essential.id === openId) ?? null

  return (
    <div className="mt-9">
      <div className="grid gap-3 sm:grid-cols-2">
        {essentials.map((essential) => {
          const isOpen = essential.id === openId
          return (
            <button
              key={essential.id}
              type="button"
              onClick={() => setOpenId(isOpen ? null : essential.id)}
              aria-expanded={isOpen}
              aria-controls="trip-essentials-panel"
              className={`flex items-center justify-between rounded-xl border p-4 text-left transition ${
                isOpen
                  ? 'border-[#ffcf63] bg-white/[.1]'
                  : 'border-white/15 bg-white/[.04] hover:border-[#ffcf63]/70 hover:bg-white/[.08]'
              }`}
            >
              <span className="flex items-center gap-3 text-sm font-semibold">
                <Icon name={essential.icon} className="h-5 w-5 text-[#ffcf63]" />
                {essential.label}
              </span>
              <Icon
                name="chevron"
                className={`h-4 w-4 transition ${isOpen ? 'rotate-90 text-[#ffcf63]' : 'text-white/45'}`}
              />
            </button>
          )
        })}
      </div>

      <div
        id="trip-essentials-panel"
        hidden={!open}
        className="mt-3 rounded-xl border border-[#ffcf63]/35 bg-white/[.05] p-5 sm:p-6"
      >
        {open && (
          <>
            <h3 className="font-display text-2xl text-[#ffcf63]">{open.label}</h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">{open.blurb}</p>
            <ul className="mt-5 grid gap-2.5">
              {open.items.map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <a
                      href={item.href}
                      {...(isExternal(item.href) ? { target: '_blank', rel: 'noreferrer' } : {})}
                      className="group flex h-full items-start gap-3 rounded-lg border border-white/10 bg-white/[.03] p-3.5 transition hover:border-[#ffcf63]/60 hover:bg-white/[.08]"
                    >
                      <span className="flex-1">
                        <span className="flex items-center gap-2 text-sm font-semibold">
                          {item.label}
                          <Icon name="arrow" className="h-3.5 w-3.5 text-[#ffcf63] opacity-0 transition group-hover:opacity-100" />
                        </span>
                        <span className="mt-1 block text-xs leading-5 text-white/60">{item.note}</span>
                      </span>
                    </a>
                  ) : (
                    <div className="flex h-full items-start gap-3 rounded-lg border border-white/5 p-3.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ffcf63]" />
                      <span>
                        <span className="block text-sm font-semibold">{item.label}</span>
                        <span className="mt-1 block text-xs leading-5 text-white/60">{item.note}</span>
                      </span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  )
}
