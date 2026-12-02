import SitePage, { SiteIcon } from './SitePage'
import { hotels } from './hotelData'
import { naturePlaces } from './natureData'
import { restaurantImageCredits } from './restaurantImageCredits'
import { siteImageCredits, type SiteImageCreditId } from './siteImageCredits'
import { themeParks } from './themeParkData'
import { thingsToDoImageCredits } from './thingsToDoImageCredits'
import { traditionImageCredits } from './traditionData'

/**
 * Every photograph on this site in one list, assembled from the same credit records the pages
 * themselves render — so a photo cannot appear on a page and be missing from here.
 */
type Credit = {
  title: string
  creator: string
  creatorUrl?: string
  license: string
  licenseUrl: string
  sourceUrl: string
  /** The page the photo appears on. */
  usedOn: string
}

type CreditGroup = { heading: string; note: string; credits: Credit[] }

/** Where each site photo appears, so the credits list says so. */
const siteImageUsedOn: Record<SiteImageCreditId, string> = {
  tampaHero: 'Banner on Home, Events, Things to do and Places',
  tampaSkyline: 'Home · Your trip, made easy',
  cheetahHunt: 'Places to go · Theme parks thumbnail',
}

const groups: CreditGroup[] = [
  {
    heading: 'Things to do',
    note: 'Photographs on the Things to Do page and the three cards on the home page.',
    credits: Object.values(thingsToDoImageCredits).map((credit) => ({
      title: credit.title,
      creator: credit.creator,
      license: credit.license,
      licenseUrl: credit.licenseUrl,
      sourceUrl: credit.sourceUrl,
      usedOn: 'Things to do',
    })),
  },
  {
    heading: 'Festivals & traditions',
    note: 'Photographs on the Festivals & traditions page. A festival with no freely licensed photo shows a plain panel instead, so it has no entry here.',
    credits: Object.values(traditionImageCredits).map((credit) => ({
      title: credit.title,
      creator: credit.creator,
      license: credit.license,
      licenseUrl: credit.licenseUrl,
      sourceUrl: credit.sourceUrl,
      usedOn: 'Festivals & traditions',
    })),
  },
  {
    heading: 'Restaurants',
    note: 'Photographs on the Restaurants category page. Where a venue photo was not available under a free licence, the listing shows an illustrative dish or drink instead, and says so.',
    credits: Object.values(restaurantImageCredits).map((credit) => ({
      title: credit.title,
      creator: credit.creator,
      creatorUrl: credit.creatorUrl,
      license: credit.license,
      licenseUrl: credit.licenseUrl,
      sourceUrl: credit.sourceUrl,
      usedOn: 'Places to go · Restaurants',
    })),
  },
  {
    heading: 'Theme parks',
    note: 'Photographs on the Theme parks category page.',
    credits: themeParks.map((park) => ({
      title: park.imageAlt,
      creator: park.imageCredit,
      license: park.imageLicense,
      licenseUrl: park.licenseUrl,
      sourceUrl: park.imageSource,
      usedOn: 'Places to go · Theme parks',
    })),
  },
  {
    heading: 'Nature',
    note: 'Photographs on the Nature category page.',
    credits: naturePlaces.map((place) => ({
      title: place.imageAlt,
      creator: place.imageCredit,
      license: place.imageLicense,
      licenseUrl: place.licenseUrl,
      sourceUrl: place.imageSource,
      usedOn: 'Places to go · Nature',
    })),
  },
  {
    heading: 'Hospitality',
    note: 'Photographs on the Hospitality category page. No freely licensed photo exists for some hotels, so their cards show a photo of a similar hotel, marked illustrative, with its own credit here.',
    credits: hotels
      .filter((hotel) => hotel.image)
      .map((hotel) => ({
        title: hotel.imageAlt,
        creator: hotel.imageCredit,
        license: hotel.imageLicense,
        licenseUrl: hotel.licenseUrl,
        sourceUrl: hotel.imageSource,
        usedOn: 'Places to go · Hospitality',
      })),
  },
  {
    heading: 'Site banners',
    note: 'Photographs used by the site itself rather than by one listing.',
    credits: (Object.keys(siteImageCredits) as SiteImageCreditId[]).map((id) => {
      const credit = siteImageCredits[id]
      return {
        title: credit.title,
        creator: credit.creator,
        license: credit.license,
        licenseUrl: credit.licenseUrl,
        sourceUrl: credit.sourceUrl,
        usedOn: siteImageUsedOn[id],
      }
    }),
  },
]

const dataSources = [
  {
    label: 'That’s So Tampa',
    note: 'The live event listings on the home page and the events page, read from their public events feed. Event titles, dates, venues and links belong to the organisers and to That’s So Tampa.',
    href: 'https://thatssotampa.com/events/',
  },
  {
    label: 'Open-Meteo',
    note: 'The current temperature and sky conditions in the “Right now in Tampa” card, under the Open-Meteo free licence (CC BY 4.0). Forecast data originates with national weather services.',
    href: 'https://open-meteo.com/',
  },
  {
    label: 'Wikimedia Commons',
    note: 'The source of most photographs on this site. Each file’s own page is the authoritative record of its author and licence, and every credit below links to it.',
    href: 'https://commons.wikimedia.org/',
  },
  {
    label: 'Festival and tradition organisers',
    note: 'The dates, places and descriptions on the Festivals & traditions page come from each organiser’s or operator’s own website, linked from its card, and from the National Weather Service Tampa Bay office for the seasonal weather. Dates change each year, so every card sends you to the source.',
    href: 'https://www.weather.gov/tbw/rainyseason',
  },
  {
    label: 'City of Tampa & Visit Tampa Bay',
    note: 'The visitor information, transport links and seasonal advice in the “Good to know” blocks come from official city and destination pages, each linked where it is used.',
    href: 'https://www.tampa.gov/',
  },
  {
    label: 'Google Fonts',
    note: 'DM Sans and DM Serif Display, both under the SIL Open Font License.',
    href: 'https://fonts.google.com/',
  },
]

function CreditRow({ credit }: { credit: Credit }) {
  return (
    <li className="grid gap-1 border-b border-[#113b3d]/10 py-4 sm:grid-cols-[1.6fr_1fr_.8fr] sm:items-baseline sm:gap-6">
      <a
        href={credit.sourceUrl}
        target="_blank"
        rel="noreferrer"
        className="text-sm font-semibold underline-offset-4 hover:underline"
      >
        {credit.title}
      </a>
      <p className="text-xs text-[#113b3d]/70">
        {credit.creatorUrl ? (
          <a href={credit.creatorUrl} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
            {credit.creator}
          </a>
        ) : (
          credit.creator
        )}
      </p>
      <a
        href={credit.licenseUrl}
        target="_blank"
        rel="noreferrer"
        className="text-xs font-semibold text-[#e55e3d] underline-offset-4 hover:underline"
      >
        {credit.license}
      </a>
    </li>
  )
}

export default function CreditsPage() {
  const total = groups.reduce((count, group) => count + group.credits.length, 0)

  return (
    <SitePage>
      <article className="px-5 pb-20 pt-12 sm:px-8 lg:px-12 lg:pb-24">
        <div className="mx-auto max-w-[900px]">
          <p className="eyebrow text-[#e55e3d]">CREDITS &amp; SOURCES</p>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,4.5vw,3.5rem)] leading-[.95] tracking-[-.03em]">
            Where everything here came from
          </h1>
          <p className="mt-5 text-base leading-7 text-[#113b3d]/75">
            This guide uses {total} photographs, every one of them published under a licence that allows reuse. Each
            entry below links to the original file, names the photographer as the source names them, and links the
            licence it is used under. Nothing on this site is used without a licence that permits it.
          </p>

          <section className="mt-12">
            <h2 className="font-display text-3xl">Information &amp; data sources</h2>
            <ul className="mt-5 grid gap-3">
              {dataSources.map((source) => (
                <li key={source.label}>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-start gap-3 rounded-xl border border-[#113b3d]/12 bg-white p-4 transition hover:border-[#113b3d]/35"
                  >
                    <span className="flex-1">
                      <span className="flex items-center gap-2 text-sm font-semibold">
                        {source.label}
                        <SiteIcon name="arrow" className="h-3.5 w-3.5 text-[#e55e3d] opacity-0 transition group-hover:opacity-100" />
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-[#113b3d]/65">{source.note}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {groups.map((group) => (
            <section key={group.heading} className="mt-12">
              <h2 className="font-display text-3xl">
                {group.heading} ({group.credits.length})
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#113b3d]/70">{group.note}</p>
              <ul className="mt-5 border-t border-[#113b3d]/10">
                {group.credits.map((credit) => (
                  <CreditRow key={`${group.heading}-${credit.title}-${credit.creator}`} credit={credit} />
                ))}
              </ul>
            </section>
          ))}

          <section className="mt-12 rounded-2xl border border-[#113b3d]/12 bg-white p-6">
            <h2 className="font-display text-2xl">Using these photographs yourself</h2>
            <p className="mt-3 text-sm leading-6 text-[#113b3d]/75">
              The licences above are between you and the photographer, not with this site. If you want to reuse a
              photograph, follow the link to its original page and the terms recorded there. A Creative Commons licence
              generally asks you to name the photographer and the licence, and a share-alike licence asks you to
              release your version on the same terms.
            </p>
            <p className="mt-3 text-sm leading-6 text-[#113b3d]/75">
              If you are the photographer of something here and the credit is wrong, tell us on the{' '}
              <a href="/contact" className="font-semibold text-[#e55e3d] underline-offset-4 hover:underline">
                contact page
              </a>{' '}
              and we will correct or remove it.
            </p>
          </section>
        </div>
      </article>
    </SitePage>
  )
}
