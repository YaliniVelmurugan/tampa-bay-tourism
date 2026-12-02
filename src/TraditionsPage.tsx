import { useState } from 'react'
import SitePage, { SiteIcon } from './SitePage'
import {
  happensIn,
  seasonGuides,
  traditionImageCredits,
  traditionKinds,
  traditionSeasons,
  traditions,
  type Tradition,
  type TraditionKind,
  type TraditionSeason,
} from './traditionData'

const mapsUrl = (address: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

/** The card's photo with its credit, or the gradient panel when there is no free photo or it fails to load. */
function TraditionHeader({ tradition }: { tradition: Tradition }) {
  const [failed, setFailed] = useState(false)
  const credit = tradition.imageCredit ? traditionImageCredits[tradition.imageCredit] : undefined
  const label = (
    <>
      <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#ffcf63]">
        {tradition.kind} · {tradition.seasons.join(', ')}
      </p>
      <h3 className="mt-2 font-display text-3xl leading-tight tracking-[-.02em]">{tradition.name}</h3>
    </>
  )

  if (!credit || failed) {
    return <div className="bg-[linear-gradient(135deg,#0d3d3e_0%,#1f6b68_60%,#e55e3d_140%)] px-6 py-5 text-white">{label}</div>
  }

  return (
    <div className="relative h-56 overflow-hidden bg-[#082f31] text-white">
      <img
        src={credit.src}
        alt={credit.alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#082f31] via-[#082f31]/55 to-transparent" />
      {credit.illustrative && (
        <span className="absolute left-3 top-3 rounded-full bg-[#ffcf63] px-2.5 py-1 text-[9px] font-bold tracking-[.08em] text-[#113b3d]">
          ILLUSTRATIVE PHOTO
        </span>
      )}
      <div className="absolute inset-x-0 bottom-0 px-6 pb-9">{label}</div>
      <a
        href={credit.sourceUrl}
        target="_blank"
        rel="noreferrer"
        className="absolute bottom-2 left-6 text-[9px] text-white/85 underline underline-offset-2 hover:text-white"
      >
        Photo: {credit.creator} · {credit.license}
      </a>
    </div>
  )
}

function TraditionCard({ tradition }: { tradition: Tradition }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-[1.35rem] border border-[#113b3d]/12 bg-white/70 transition duration-300 hover:-translate-y-1 hover:border-[#e55e3d]/50 hover:shadow-[0_18px_40px_rgba(17,59,61,.09)]">
      <TraditionHeader tradition={tradition} />
      <div className="flex flex-1 flex-col px-6 pb-6 pt-5">
        <p className="flex items-start gap-2 text-sm font-semibold leading-6">
          <SiteIcon name="calendar" className="mt-0.5 h-4 w-4 shrink-0 text-[#e55e3d]" />
          {tradition.when}
        </p>
        <p className="mt-3 flex-1 text-sm leading-6 text-[#31595a]">{tradition.description}</p>
        <a
          href={mapsUrl(tradition.address)}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${tradition.name} on Google Maps: ${tradition.address}`}
          className="mt-4 flex items-start gap-2 text-xs leading-5 text-[#31595a] hover:text-[#e55e3d]"
        >
          <SiteIcon name="pin" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e55e3d]" />
          {tradition.address}
        </a>
        <a
          href={tradition.url}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold tracking-[.14em] text-[#e55e3d] hover:text-[#bd482f]"
        >
          OFFICIAL WEBSITE <SiteIcon name="arrow" className="h-4 w-4" />
          <span className="sr-only">for {tradition.name} (opens in a new tab)</span>
        </a>
      </div>
    </article>
  )
}

export default function TraditionsPage() {
  const [season, setSeason] = useState<'all' | TraditionSeason>('all')
  const [kind, setKind] = useState<'all' | TraditionKind>('all')

  const shown = traditions.filter(
    (tradition) => (season === 'all' || happensIn(tradition, season)) && (kind === 'all' || tradition.kind === kind),
  )

  const clearFilters = () => {
    setSeason('all')
    setKind('all')
  }

  return (
    <SitePage>
      <section className="px-5 pb-12 pt-12 sm:px-8 lg:px-12 lg:pb-16">
        <div className="mx-auto max-w-[1144px]">
          <p className="eyebrow text-[#e55e3d]">FESTIVALS &amp; TRADITIONS</p>
          <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.6rem,5vw,4rem)] leading-[.95] tracking-[-.03em]">
            Festivals, heritage
            <br />
            <span className="italic text-[#e55e3d]">and local flavour.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#113b3d]/75">
            Pirates who invade the city every January, a cigar-making district built by Cuban, Spanish and Italian
            immigrants, and manatees that come in from the cold. Pick a season to see what is on, and use each
            organiser&rsquo;s own site for this year&rsquo;s dates.
          </p>
        </div>
      </section>

      <section className="bg-[#0d3d3e] px-5 py-14 text-white sm:px-8 lg:px-12" aria-labelledby="best-time">
        <div className="mx-auto max-w-[1144px]">
          <p className="eyebrow text-[#ffcf63] before:bg-[#ffcf63]">WHEN TO VISIT</p>
          <h2 id="best-time" className="mt-4 font-display text-4xl sm:text-5xl">
            The year in Tampa Bay
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {seasonGuides.map((guide) => (
              <article key={guide.season} className="flex flex-col rounded-2xl border border-white/15 bg-white/[.06] p-6">
                <p className="text-[10px] font-bold tracking-[.16em] text-[#ffcf63]">{guide.months.toUpperCase()}</p>
                <h3 className="mt-2 font-display text-3xl">{guide.season}</h3>
                <p className="mt-1 text-sm font-semibold text-white/90">{guide.headline}</p>
                <p className="mt-3 flex-1 text-sm leading-6 text-white/75">{guide.summary}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSeason(guide.season)
                    setKind('all')
                    document.getElementById('festivals-list')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="mt-5 self-start text-[10px] font-bold tracking-[.14em] text-[#ffcf63] underline-offset-4 hover:underline"
                >
                  SEE {guide.season.toUpperCase()} EVENTS
                </button>
              </article>
            ))}
          </div>
          <p className="mt-6 text-xs leading-5 text-white/60">
            Weather facts from the{' '}
            <a
              href="https://www.weather.gov/tbw/rainyseason"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 hover:text-white"
            >
              National Weather Service Tampa Bay
            </a>
            . Hurricane season: 1 June to 30 November.
          </p>
        </div>
      </section>

      <section id="festivals-list" className="scroll-mt-6 bg-white/45 px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-[1144px]">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-[10px] font-bold tracking-[.15em] text-[#31595a]">SEASON</span>
              <select
                value={season}
                onChange={(event) => setSeason(event.target.value as 'all' | TraditionSeason)}
                className="h-14 w-full rounded-xl border border-[#113b3d]/15 bg-white px-4 text-sm outline-none transition focus:border-[#e55e3d]"
              >
                <option value="all">All seasons</option>
                {traditionSeasons
                  .filter((name) => name !== 'Year-round')
                  .map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-[10px] font-bold tracking-[.15em] text-[#31595a]">TYPE</span>
              <select
                value={kind}
                onChange={(event) => setKind(event.target.value as 'all' | TraditionKind)}
                className="h-14 w-full rounded-xl border border-[#113b3d]/15 bg-white px-4 text-sm outline-none transition focus:border-[#e55e3d]"
              >
                <option value="all">All types</option>
                {traditionKinds.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-5 border-b border-[#113b3d]/15 pb-4">
            <p className="text-[11px] font-bold tracking-[.13em] text-[#31595a]" aria-live="polite">
              {shown.length} {shown.length === 1 ? 'FESTIVAL OR TRADITION' : 'FESTIVALS & TRADITIONS'}
              {season !== 'all' ? ` · ${season.toUpperCase()} (INCLUDES YEAR-ROUND)` : ''}
            </p>
          </div>

          {shown.length > 0 ? (
            <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {shown.map((tradition) => (
                <TraditionCard key={tradition.name} tradition={tradition} />
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-2xl border border-[#113b3d]/12 bg-white p-8 text-center">
              <h2 className="font-display text-2xl">Nothing matches</h2>
              <p className="mt-2 text-sm text-[#31595a]">Try another season or type.</p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 rounded-full bg-[#113b3d] px-5 py-3 text-[10px] font-bold tracking-[.12em] text-white transition hover:bg-[#e55e3d]"
              >
                CLEAR FILTERS
              </button>
            </div>
          )}

          <p className="mt-10 text-sm leading-6 text-[#113b3d]/70">
            Looking for what is on in the next ten days?{' '}
            <a href="/events" className="font-semibold text-[#e55e3d] underline-offset-4 hover:underline">
              See the live events calendar
            </a>
            .
          </p>
        </div>
      </section>
    </SitePage>
  )
}
