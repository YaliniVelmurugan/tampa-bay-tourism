import { useState } from 'react'
import { siteImageCredits } from './siteImageCredits'
import { creditLabel } from './thingsToDoImageCredits'

export type SiteIconName =
  | 'arrow'
  | 'chevron'
  | 'compass'
  | 'calendar'
  | 'menu'
  | 'pin'
  | 'search'
  | 'wave'
  | 'x'

export function SiteIcon({ name, className = 'h-5 w-5' }: { name: SiteIconName; className?: string }) {
  const paths: Record<SiteIconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    calendar: <><path d="M6 2v4M18 2v4M3 9h18" /><rect x="3" y="4" width="18" height="17" rx="2" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    wave: <><path d="M3 9c3-3 6 3 9 0s6 3 9 0M3 15c3-3 6 3 9 0s6 3 9 0" /></>,
    x: <><path d="m6 6 12 12M18 6 6 18" /></>,
  }

  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

const navItems = [
  ['Things to do', '/things-to-do'],
  ['Events', '/events'],
  ['Places to go', '/places'],
  ['Festivals & seasons', '/#traditions'],
  ['Plan your trip', '/#plan'],
  ['Our Tampa', '/#about'],
] as const

/** The mobile menu also carries the saved list, which has no room in the desktop bar. */
const mobileNavItems = [...navItems, ['My trip', '/trip']] as const

/** The first thing a keyboard reaches on the page: it jumps the header nav. */
/** The "Photo: creator · licence" badge for the banner photo; place it inside the hero `<section>`. */
export function HeroCredit() {
  const credit = siteImageCredits.tampaHero
  return (
    <a
      href={credit.sourceUrl}
      target="_blank"
      rel="noreferrer"
      className="absolute bottom-1.5 right-3 z-10 rounded-full bg-black/55 px-2.5 py-1 text-[9px] text-white/90 backdrop-blur transition hover:text-white"
    >
      Photo: {creditLabel(credit)}
    </a>
  )
}

export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#ffcf63] focus:px-5 focus:py-3 focus:text-xs focus:font-bold focus:tracking-[.14em] focus:text-[#113b3d]"
    >
      SKIP TO CONTENT
    </a>
  )
}

/** The solid header used by the pages that have no photographic hero of their own. */
function SiteHeader({ current }: { current?: string }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="bg-[#113b3d]">
      <div className="mx-auto flex h-24 max-w-[1440px] items-center justify-between px-5 text-white sm:px-8 lg:px-12">
        <a href="/" className="flex items-center gap-3" aria-label="Tampa Bay Visitors Bureau home">
          <span className="grid h-11 w-11 place-items-center rounded-full border border-white/50 bg-white/10">
            <SiteIcon name="wave" className="h-6 w-6" />
          </span>
          <span className="leading-none">
            <strong className="block font-display text-[1.35rem] font-normal tracking-wide">TAMPA BAY</strong>
            <span className="mt-1 block text-[9px] font-bold tracking-[.2em] text-white/75">VISITORS BUREAU</span>
          </span>
        </a>

        <nav className="hidden items-center gap-4 text-[10px] font-bold tracking-[.13em] lg:flex xl:gap-8 xl:text-[12px]" aria-label="Main">
          {navItems.map(([label, href]) => (
            <a
              key={label}
              className={`nav-link${href === current ? ' text-[#ffcf63]' : ''}`}
              href={href}
              aria-current={href === current ? 'page' : undefined}
            >
              {label.toUpperCase()}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-black/10 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <SiteIcon name={menuOpen ? 'x' : 'menu'} />
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" className="mx-5 mb-5 rounded-2xl bg-[#f7f3ea] p-6 text-[#113b3d] shadow-2xl lg:hidden" aria-label="Main">
          {mobileNavItems.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)} className="flex items-center justify-between border-b border-[#113b3d]/10 py-4 font-bold uppercase tracking-wider">
              {label}
              <SiteIcon name="chevron" className="h-4 w-4" />
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

const footerColumns = [
  {
    heading: 'Explore',
    links: [
      ['Things to do', '/things-to-do'],
      ['Events & festivals', '/events'],
      ['Festivals & traditions', '/festivals'],
      ['Places to go', '/places'],
      ['Search the guide', '/search'],
      ['My trip', '/trip'],
    ],
  },
  {
    heading: 'Plan your trip',
    links: [
      ['Good to know', '/#plan'],
      ['What is on this week', '/events'],
      ['Visit Tampa Bay (official)', 'https://www.visittampabay.com/'],
      ['City of Tampa', 'https://www.tampa.gov/'],
    ],
  },
  {
    heading: 'About this site',
    links: [
      ['Contact', '/contact'],
      ['Accessibility', '/accessibility'],
      ['Privacy', '/privacy'],
      ['Photo credits & sources', '/credits'],
    ],
  },
] as const

/** The site-wide footer: every link goes somewhere real. */
export function SiteFooter() {
  return (
    <footer className="bg-[#082f31] px-5 pb-8 pt-14 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1344px]">
        <div className="grid gap-10 border-b border-white/15 pb-12 sm:grid-cols-2 lg:grid-cols-[1.1fr_repeat(3,.63fr)]">
          <div>
            <a href="/" className="flex items-center gap-3" aria-label="Tampa Bay Visitors Bureau home">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-white/40">
                <SiteIcon name="wave" className="h-6 w-6" />
              </span>
              <span className="font-display text-xl">TAMPA BAY VISITORS BUREAU</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/60">
              A visitor guide to Tampa, Florida: what to see, what is on this week, and what you need to know before
              you arrive.
            </p>
          </div>

          {footerColumns.map((column) => (
            <nav key={column.heading} aria-label={column.heading}>
              <h2 className="text-[10px] font-bold tracking-[.2em] text-[#ffcf63]">{column.heading.toUpperCase()}</h2>
              <ul className="mt-4 grid gap-2.5 text-sm text-white/65">
                {column.links.map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                      className="transition hover:text-white"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col gap-4 pt-7 text-[10px] font-semibold tracking-[.12em] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 TAMPA BAY VISITORS BUREAU · A STUDENT-BUILT VISITOR GUIDE</p>
          <div className="flex flex-wrap gap-6">
            <a href="/privacy" className="transition hover:text-white">PRIVACY</a>
            <a href="/accessibility" className="transition hover:text-white">ACCESSIBILITY</a>
            <a href="/contact" className="transition hover:text-white">CONTACT</a>
            <a href="/credits" className="transition hover:text-white">CREDITS</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

/**
 * The shell for pages without a photographic hero — search, credits, the information pages and the
 * 404. The pages with heroes keep their own headers, because theirs sit over the photo.
 */
export default function SitePage({ current, children }: { current?: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#f7f3ea] text-[#113b3d]">
      <SkipLink />
      <SiteHeader current={current} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}
