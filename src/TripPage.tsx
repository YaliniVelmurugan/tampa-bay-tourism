import SitePage, { SiteIcon } from './SitePage'
import { searchIndex } from './searchIndex'
import { useMyTrip } from './myTrip'

const mapsUrl = (address: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

export default function TripPage() {
  const { saved, remove } = useMyTrip()

  const entries = saved.map((title) => ({
    title,
    listing: searchIndex.find((result) => result.title === title),
  }))

  return (
    <SitePage>
      <section className="px-5 pb-20 pt-12 sm:px-8 lg:px-12 lg:pb-24">
        <div className="mx-auto max-w-[900px]">
          <p className="eyebrow text-[#e55e3d]">MY TRIP</p>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,4.5vw,3.5rem)] leading-[.95] tracking-[-.03em]">
            Your saved list
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#113b3d]/75">
            Everything you have saved with the heart button. The list is kept in this browser on this device — it is
            not sent anywhere, and nobody else can see it.
          </p>

          {entries.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-[#113b3d]/12 bg-white p-8">
              <p className="font-display text-2xl">Nothing saved yet</p>
              <p className="mt-3 text-sm leading-6 text-[#113b3d]/70">
                Tap the heart on anything you like the look of and it will appear here, ready for when you are planning
                the days.
              </p>
              <ul className="mt-5 grid gap-2.5 text-sm">
                {[
                  ['Browse things to do', '/things-to-do'],
                  ['See what is on this week', '/events'],
                  ['Browse places by category', '/places'],
                ].map(([label, href]) => (
                  <li key={href}>
                    <a href={href} className="inline-flex items-center gap-2 font-semibold text-[#e55e3d]">
                      {label} <SiteIcon name="arrow" className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <>
              <p className="mt-8 text-sm text-[#113b3d]/65" role="status">
                {entries.length} saved {entries.length === 1 ? 'place' : 'places'}
              </p>
              <ul className="mt-5 grid gap-4">
                {entries.map((entry) => (
                  <li
                    key={entry.title}
                    className="flex items-start gap-5 rounded-2xl border border-[#113b3d]/12 bg-white p-5"
                  >
                    <div className="flex-1">
                      {entry.listing && (
                        <p className="text-[9px] font-bold tracking-[.18em] text-[#e55e3d]">
                          {entry.listing.category.toUpperCase()}
                        </p>
                      )}
                      <h2 className="mt-1.5 font-display text-2xl leading-tight">{entry.title}</h2>
                      {entry.listing && (
                        <p className="mt-2 text-sm leading-6 text-[#113b3d]/70">{entry.listing.description}</p>
                      )}
                      {entry.listing?.address && (
                        <a
                          href={mapsUrl(entry.listing.address)}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-3 inline-flex items-start gap-1.5 text-xs text-[#113b3d]/60 underline-offset-4 hover:underline"
                        >
                          <SiteIcon name="pin" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          {entry.listing.address}
                        </a>
                      )}
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[10px] font-bold tracking-[.13em]">
                        {entry.listing && (
                          <a href={entry.listing.href} className="inline-flex items-center gap-2 text-[#e55e3d]">
                            SEE IT ON THIS SITE <SiteIcon name="arrow" className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {entry.listing?.url && (
                          <a
                            href={entry.listing.url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[#113b3d]/55 transition hover:text-[#113b3d]"
                          >
                            OFFICIAL SITE ↗
                          </a>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => remove(entry.title)}
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#113b3d]/15 text-[#113b3d]/55 transition hover:border-[#e55e3d] hover:text-[#e55e3d]"
                      aria-label={`Remove ${entry.title} from my trip`}
                    >
                      <SiteIcon name="x" className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
    </SitePage>
  )
}
