import SitePage, { SiteIcon } from './SitePage'

const suggestions = [
  ['Things to do', 'The ten best things to do in Tampa, plus family adventures.', '/things-to-do'],
  ['Events & festivals', 'Everything on over the next ten days.', '/events'],
  ['Places to go', 'Restaurants, theme parks and nature, by category.', '/places'],
  ['Search the guide', 'Look for an attraction, a restaurant or an event by name.', '/search'],
] as const

/**
 * Shown for any address this site does not have. The router sends unknown paths here rather than to
 * the home page, so a mistyped or out-of-date link says plainly that it leads nowhere.
 */
export default function NotFoundPage({ path }: { path: string }) {
  return (
    <SitePage>
      <section className="px-5 pb-24 pt-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[760px]">
          <p className="eyebrow text-[#e55e3d]">404</p>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,4.5vw,3.5rem)] leading-[.95] tracking-[-.03em]">
            That page is not here
          </h1>
          <p className="mt-5 text-base leading-7 text-[#113b3d]/75">
            There is nothing at <code className="rounded bg-[#113b3d]/8 px-1.5 py-0.5 text-sm">{path}</code>. It may
            have been a typing slip, or a link that has moved. Here is where most people are going.
          </p>

          <ul className="mt-9 grid gap-3 sm:grid-cols-2">
            {suggestions.map(([label, note, href]) => (
              <li key={href}>
                <a
                  href={href}
                  className="group flex h-full items-start gap-3 rounded-xl border border-[#113b3d]/12 bg-white p-4 transition hover:border-[#113b3d]/35"
                >
                  <span className="flex-1">
                    <span className="flex items-center gap-2 text-sm font-semibold">
                      {label}
                      <SiteIcon name="arrow" className="h-3.5 w-3.5 text-[#e55e3d] opacity-0 transition group-hover:opacity-100" />
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-[#113b3d]/65">{note}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <a href="/" className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#113b3d] px-6 py-3 text-[11px] font-bold tracking-[.14em] text-white transition hover:bg-[#e55e3d]">
            BACK TO THE HOME PAGE <SiteIcon name="arrow" className="h-4 w-4" />
          </a>
        </div>
      </section>
    </SitePage>
  )
}
