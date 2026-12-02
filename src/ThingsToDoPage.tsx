import { useState } from 'react'
import { attractions, familyAdventures, type Attraction } from './thingsToDoData'
import { creditLabel, thingsToDoImageCredits } from './thingsToDoImageCredits'
import { useMyTrip } from './myTrip'
import { HeroCredit, SiteFooter, SkipLink } from './SitePage'
import { siteImageCredits } from './siteImageCredits'

type IconName = 'arrow' | 'chevron' | 'compass' | 'heart' | 'menu' | 'pin' | 'wave' | 'x'

function Icon({ name, className = 'h-5 w-5' }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    wave: <><path d="M3 9c3-3 6 3 9 0s6 3 9 0M3 15c3-3 6 3 9 0s6 3 9 0" /></>,
    x: <><path d="m6 6 12 12M18 6 6 18" /></>,
  }

  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}


const mapsUrl = (address: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

function AttractionImage({ attraction }: { attraction: Attraction }) {
  const [failed, setFailed] = useState(false)
  const credit = attraction.imageCredit ? thingsToDoImageCredits[attraction.imageCredit] : undefined
  if (!credit || failed) {
    return (
      <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(135deg,#0d3d3e_0%,#1f6b68_55%,#e55e3d_130%)] text-white/70">
        <div className="text-center">
          <Icon name="compass" className="mx-auto h-10 w-10" />
          <p className="mt-3 font-display text-2xl text-white">{attraction.title}</p>
        </div>
      </div>
    )
  }
  return (
    <img
      src={credit.src}
      alt={credit.alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
    />
  )
}

function AttractionCard({
  attraction,
  index,
  isSaved,
  onToggleSaved,
}: {
  attraction: Attraction
  index: number
  isSaved: boolean
  onToggleSaved: (title: string) => void
}) {
  const credit = attraction.imageCredit ? thingsToDoImageCredits[attraction.imageCredit] : undefined
  return (
    <article className={`group grid overflow-hidden rounded-[1.35rem] border border-[#113b3d]/10 bg-white transition hover:shadow-[0_16px_40px_rgba(17,59,61,.1)] md:grid-cols-2 ${index % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''}`}>
      <div className="relative min-h-[260px] overflow-hidden bg-[#e8e2d5] md:min-h-[340px]">
        <AttractionImage attraction={attraction} />
        <span className="absolute left-5 top-5 grid h-14 w-14 place-items-center rounded-full bg-[#ffcf63] font-display text-2xl text-[#113b3d] shadow-lg">{index + 1}</span>
        <button
          type="button"
          onClick={() => onToggleSaved(attraction.title)}
          aria-pressed={isSaved}
          aria-label={`${isSaved ? 'Remove' : 'Add'} ${attraction.title} ${isSaved ? 'from' : 'to'} my trip`}
          className={`absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full backdrop-blur transition ${isSaved ? 'bg-[#e55e3d] text-white' : 'bg-white/90 text-[#113b3d] hover:bg-white'}`}
        >
          <Icon name="heart" className={`h-5 w-5 ${isSaved ? 'fill-current' : ''}`} />
        </button>
        {credit && (
          <a href={credit.sourceUrl} target="_blank" rel="noreferrer" className="absolute bottom-3 right-3 rounded-full bg-black/45 px-2.5 py-1 text-[8px] text-white/85 backdrop-blur hover:text-white">
            Photo: {creditLabel(credit)}
          </a>
        )}
      </div>
      <div className="flex flex-col justify-center p-7 sm:p-10">
        <p className="text-[10px] font-bold tracking-[.22em] text-[#e55e3d]">{attraction.category}</p>
        <h3 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
          <a href={attraction.url} target="_blank" rel="noreferrer" className="transition hover:text-[#e55e3d]">{attraction.title}</a>
        </h3>
        <p className="mt-4 text-sm leading-7 text-[#31595a]">{attraction.description}</p>
        <p className="mt-4 rounded-xl bg-[#f7f3ea] px-4 py-3 text-sm text-[#113b3d]"><strong className="font-semibold">Local tip:</strong> {attraction.highlight}</p>
        <a href={mapsUrl(attraction.address)} target="_blank" rel="noreferrer" className="mt-5 flex items-start gap-2 text-xs text-[#31595a] hover:text-[#e55e3d]">
          <Icon name="pin" className="mt-px h-4 w-4 shrink-0 text-[#e55e3d]" />{attraction.address}
        </a>
        <a href={attraction.url} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-[#113b3d] px-5 py-3 text-[10px] font-bold tracking-[.14em] text-white transition hover:bg-[#e55e3d]">
          {attraction.url.includes('google.com/maps') ? 'GET DIRECTIONS' : 'VISIT WEBSITE'} <Icon name="arrow" className="h-4 w-4" />
        </a>
      </div>
    </article>
  )
}

export default function ThingsToDoPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { saved, toggle: toggleSaved } = useMyTrip()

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
            <a className="nav-link text-[#ffcf63]" href="/things-to-do" aria-current="page">THINGS TO DO</a>
            <a className="nav-link" href="/events">EVENTS</a>
            <a className="nav-link" href="/places">PLACES TO GO</a>
            <a className="nav-link" href="/#traditions"><span className="xl:hidden">FESTIVALS</span><span className="hidden xl:inline">FESTIVALS &amp; SEASONS</span></a>
            <a className="nav-link" href="/#plan">PLAN YOUR TRIP</a>
            <a className="nav-link" href="/#about">OUR TAMPA</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="/trip" className="hidden h-10 items-center gap-2 rounded-full border border-white/40 px-4 text-[11px] font-bold tracking-wider text-white transition hover:bg-white hover:text-[#113b3d] sm:flex">
              <Icon name="heart" className="h-4 w-4" />
              MY TRIP {saved.length > 0 && `(${saved.length})`}
            </a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-black/10 lg:hidden" aria-label="Toggle menu" aria-expanded={menuOpen} aria-controls="mobile-navigation">
              <Icon name={menuOpen ? 'x' : 'menu'} />
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav id="mobile-navigation" className="mx-5 rounded-2xl bg-[#f7f3ea] p-6 text-[#113b3d] shadow-2xl lg:hidden">
            {[
              ['Things to do', '/things-to-do'],
              ['Events', '/events'],
              ['Places to go', '/places'],
              ['Festivals & seasons', '/#traditions'],
              ['Plan your trip', '/#plan'],
              ['Our Tampa', '/#about'],
              ['My trip', '/trip'],
            ].map(([label, href]) => (
              <a key={label} onClick={() => setMenuOpen(false)} href={href} className="flex items-center justify-between border-b border-[#113b3d]/10 py-4 font-bold uppercase tracking-wider">
                {label}<Icon name="chevron" className="h-4 w-4" />
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="main">
        <section className="hero relative flex min-h-[420px] items-end overflow-hidden px-5 pb-8 pt-[6.5rem] text-white sm:px-8 lg:min-h-[460px] lg:px-12 lg:pb-10">
          <div className="absolute inset-0">
            <img src={siteImageCredits.tampaHero.src} alt="" className="h-full w-full object-cover object-[70%_50%]" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,42,44,.78)_0%,rgba(7,37,39,.32)_50%,rgba(4,27,30,.12)_100%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(5,32,34,.62)_0%,transparent_48%,rgba(3,24,26,.35)_100%)]" />
          </div>
          <HeroCredit />
          <div className="relative z-10 mx-auto w-full max-w-[1344px]">
            <p className="flex items-center gap-3 text-[10px] font-bold tracking-[.24em] text-[#ffcf63]"><span className="h-px w-8 bg-[#ffcf63]" />TOP 10 THINGS TO DO</p>
            <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.6rem,5vw,4.25rem)] leading-[.85] tracking-[-.04em]">The best of<br /><span className="italic text-[#ffcf63]">Tampa Bay.</span></h1>
            <p className="mt-4 max-w-lg text-sm leading-6 text-white/75 sm:text-base">Coasters and coral reefs, cigar-city history and sunset strolls. Start your trip with the ten experiences locals love most.</p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[11px] font-bold tracking-[.14em] text-white/75">
              <a href="#top-10" className="border-b border-white/30 pb-1 hover:text-white">TOP 10</a>
              <a href="#family-fun" className="border-b border-white/30 pb-1 hover:text-white">FAMILY FUN &amp; ADVENTURES</a>
            </div>
          </div>
        </section>

        <section id="top-10" className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-[1240px]">
            <p className="eyebrow">YOUR TAMPA BUCKET LIST</p>
            <h2 className="mt-4 font-display text-4xl tracking-[-.025em] sm:text-5xl">Top 10 things to do in Tampa</h2>

            <ol className="mt-12 space-y-8">
              {attractions.map((attraction, index) => (
                <li key={attraction.title}>
                  <AttractionCard attraction={attraction} index={index} isSaved={saved.includes(attraction.title)} onToggleSaved={toggleSaved} />
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="family-fun" className="bg-[#0d3d3e] px-5 py-16 text-white sm:px-8 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-[1240px]">
            <p className="eyebrow text-[#ffcf63] before:bg-[#ffcf63]">FOR THE WHOLE CREW</p>
            <h2 className="mt-4 font-display text-4xl tracking-[-.025em] sm:text-5xl">Family fun &amp; <span className="italic text-[#ffcf63]">adventures</span></h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70">Water slides, dinosaur trails, mangrove kayaking, and treetop zip lines. Here&apos;s where to go when everyone needs to burn off some energy.</p>

            <ol className="mt-12 space-y-8 text-[#113b3d]">
              {familyAdventures.map((attraction, index) => (
                <li key={attraction.title}>
                  <AttractionCard attraction={attraction} index={index} isSaved={saved.includes(attraction.title)} onToggleSaved={toggleSaved} />
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-[#f0eadc] px-5 py-12 sm:px-8">
          <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-2xl">Plan the rest of your trip.</p>
              <p className="mt-1 text-sm text-[#31595a]">See what&apos;s on this week, or explore more places around the bay.</p>
            </div>
            <div className="flex gap-6">
              <a href="/events" className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[.12em] text-[#e55e3d]">UPCOMING EVENTS <Icon name="arrow" className="h-4 w-4" /></a>
              <a href="/places" className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[.12em] text-[#e55e3d]">PLACES TO GO <Icon name="arrow" className="h-4 w-4" /></a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
