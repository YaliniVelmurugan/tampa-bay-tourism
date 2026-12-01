import SitePage, { SiteIcon } from './SitePage'

/**
 * The three footer pages: contact, accessibility and privacy. They share one layout because each is
 * a short page of prose, and keeping them together keeps their wording consistent.
 *
 * Everything on these pages has to stay true of the site as it actually is. If a feature changes —
 * a new third-party request, a different store of visitor data — change the wording here too.
 */
export type InfoTopic = 'contact' | 'accessibility' | 'privacy'

/**
 * Where to write about the site itself. Leave it empty and the contact page says to ask the team
 * in person instead of offering a mailbox that nobody reads.
 */
const SITE_EMAIL = ''

type Block = {
  heading: string
  paragraphs?: string[]
  links?: { label: string; note: string; href: string }[]
  list?: string[]
}

type Info = {
  eyebrow: string
  title: string
  intro: string
  blocks: Block[]
}

const contact: Info = {
  eyebrow: 'CONTACT',
  title: 'Who to ask',
  intro:
    'This guide is put together by students, so for anything you need answered officially — bookings, accessibility at a venue, press, or anything time-sensitive — go straight to the organisations below. They are the people who actually run what you are asking about.',
  blocks: [
    {
      heading: 'Official visitor information',
      links: [
        {
          label: 'Visit Tampa Bay',
          note: 'The destination marketing organisation for Tampa and Hillsborough County, and the official visitor information centre.',
          href: 'https://www.visittampabay.com/about-us/contact-us/',
        },
        {
          label: 'City of Tampa',
          note: 'City services, permits, parks and the customer service centre.',
          href: 'https://www.tampa.gov/contact-us',
        },
        {
          label: 'Tampa International Airport',
          note: 'Flights, terminals, parking and ground transport.',
          href: 'https://www.tampaairport.com/contact-us',
        },
        {
          label: 'Tampa Convention Center',
          note: 'Event schedules and visitor information for the waterfront venue.',
          href: 'https://www.tampa.gov/tcc',
        },
      ],
    },
    {
      heading: 'About this site',
      paragraphs: [
        'This is a student-built visitor guide, not an official publication of any tourism bureau. The listings, descriptions and photo credits are compiled by the project team; the events come live from a local events feed and the weather from a public forecast API.',
        'If something here is out of date, wrong, or hard to use, we would rather know. Corrections are the fastest way to make the guide better.',
      ],
    },
  ],
}

const accessibility: Info = {
  eyebrow: 'ACCESSIBILITY',
  title: 'Accessibility statement',
  intro:
    'We want this guide to work for everyone who uses it, including people who browse with a keyboard, a screen reader, a magnifier, or with animation turned off. This statement says what we have done, what we know is not finished, and how to tell us about a problem.',
  blocks: [
    {
      heading: 'What this site does',
      list: [
        'Every page starts with a “skip to content” link, so a keyboard does not have to walk through the navigation each time.',
        'Pages are built from real landmarks — header, navigation, main and footer — with one page heading and headings in order below it.',
        'Every control can be reached and operated with a keyboard, and the focus outline stays visible as you move.',
        'Form fields, buttons and the expanding “Good to know” panels carry proper labels and state, so a screen reader announces what they are and whether they are open.',
        'Every photograph has alternative text describing what is in it, not just its file name.',
        'Text sits on backgrounds chosen for contrast, and the layout reflows down to a phone-width screen without side-scrolling.',
        'If your system asks for reduced motion, the site honours it and stops its animations.',
      ],
    },
    {
      heading: 'What is not finished',
      list: [
        'A few smaller captions and photo credits sit below the contrast ratio we want, and are being raised.',
        'The live events listing depends on an outside feed. When that feed is unavailable the page says so, but the events themselves are then missing.',
        'We have not yet tested every page with every screen reader; the testing so far has been with keyboard navigation and automated checks.',
      ],
    },
    {
      heading: 'Telling us about a problem',
      paragraphs: [
        'If a page stops you from doing something, tell us what page it was and what happened. We will fix it and say when it is done. Venue accessibility — step-free entrances, parking, quiet hours — is best confirmed with the venue itself; every listing here links to its official site.',
      ],
    },
  ],
}

const privacy: Info = {
  eyebrow: 'PRIVACY',
  title: 'Privacy',
  intro:
    'The short version: this site has no accounts, no analytics and no advertising, and it does not collect anything about you. The longer version explains the few requests your browser makes while a page loads.',
  blocks: [
    {
      heading: 'What we store',
      list: [
        'Nothing on a server. There is no account to make and no form on this site that sends your details anywhere.',
        'Your “My trip” list is kept in your own browser, on your own device, and never leaves it. Clearing your browser data clears the list.',
        'No advertising or analytics cookies are set.',
      ],
    },
    {
      heading: 'Requests your browser makes',
      links: [
        {
          label: 'Open-Meteo',
          note: 'The current temperature and sky for downtown Tampa. The request asks for Tampa’s coordinates, not yours.',
          href: 'https://open-meteo.com/en/terms',
        },
        {
          label: 'That’s So Tampa',
          note: 'The live events listings shown on the home page and the events page.',
          href: 'https://thatssotampa.com/',
        },
        {
          label: 'Wikimedia Commons',
          note: 'Many of the photographs are served from Commons, so your browser requests the image files from there.',
          href: 'https://foundation.wikimedia.org/wiki/Policy:Privacy_policy',
        },
        {
          label: 'Google Fonts',
          note: 'The two typefaces the site uses are loaded from Google’s font service.',
          href: 'https://policies.google.com/privacy',
        },
      ],
      paragraphs: [
        'Each of those services can see the ordinary things any web request carries, such as your IP address, and each has its own privacy policy, linked above. We do not send them anything about you beyond that.',
      ],
    },
    {
      heading: 'Links to other sites',
      paragraphs: [
        'Listings link out to venues, operators and official city pages. Once you follow one of those links you are on their site, under their privacy policy, not this one.',
      ],
    },
  ],
}

const topics: Record<InfoTopic, Info> = { contact, accessibility, privacy }

export default function InfoPage({ topic }: { topic: InfoTopic }) {
  const info = topics[topic]

  return (
    <SitePage>
      <article className="px-5 pb-20 pt-12 sm:px-8 lg:px-12 lg:pb-24">
        <div className="mx-auto max-w-[760px]">
          <p className="eyebrow text-[#e55e3d]">{info.eyebrow}</p>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,4.5vw,3.5rem)] leading-[.95] tracking-[-.03em]">
            {info.title}
          </h1>
          <p className="mt-5 text-base leading-7 text-[#113b3d]/75">{info.intro}</p>

          {topic === 'contact' && SITE_EMAIL && (
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#e55e3d] px-6 py-3 text-xs font-bold tracking-[.14em] text-white transition hover:bg-[#c84b2d]"
            >
              EMAIL THE TEAM <SiteIcon name="arrow" className="h-4 w-4" />
            </a>
          )}

          {info.blocks.map((block) => (
            <section key={block.heading} className="mt-12">
              <h2 className="font-display text-3xl">{block.heading}</h2>

              {block.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-sm leading-7 text-[#113b3d]/75">
                  {paragraph}
                </p>
              ))}

              {block.list && (
                <ul className="mt-5 grid gap-3">
                  {block.list.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-[#113b3d]/75">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e55e3d]" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {block.links && (
                <ul className="mt-5 grid gap-3">
                  {block.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-start gap-3 rounded-xl border border-[#113b3d]/12 bg-white p-4 transition hover:border-[#113b3d]/35"
                      >
                        <span className="flex-1">
                          <span className="flex items-center gap-2 text-sm font-semibold">
                            {link.label}
                            <SiteIcon name="arrow" className="h-3.5 w-3.5 text-[#e55e3d] opacity-0 transition group-hover:opacity-100" />
                          </span>
                          <span className="mt-1 block text-xs leading-5 text-[#113b3d]/65">{link.note}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </article>
    </SitePage>
  )
}
