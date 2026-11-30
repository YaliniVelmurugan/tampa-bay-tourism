import { useState } from 'react'

type IconName = 'arrow' | 'chevron' | 'compass' | 'menu' | 'pin' | 'wave' | 'x'

function Icon({ name, className = 'h-5 w-5' }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    wave: <><path d="M3 9c3-3 6 3 9 0s6 3 9 0M3 15c3-3 6 3 9 0s6 3 9 0" /></>,
    x: <><path d="m6 6 12 12M18 6 6 18" /></>,
  }

  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

type Attraction = {
  title: string
  category: string
  description: string
  highlight: string
  address: string
  url: string
  image?: string
  imageAlt?: string
  credit?: { label: string; url: string }
}

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`

const attractions: Attraction[] = [
  {
    title: 'Busch Gardens Tampa Bay',
    category: 'THRILLS',
    description: 'Record-setting roller coasters share the park with African-themed animal habitats, live shows, and seasonal festivals.',
    highlight: 'Ride Iron Gwazi, one of the tallest hybrid coasters in North America.',
    address: '10165 N McKinley Dr, Tampa, FL 33612',
    url: 'https://buschgardens.com/tampa/',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Iron_Gwazi_%2811%29.jpg/960px-Iron_Gwazi_%2811%29.jpg',
    imageAlt: 'Iron Gwazi roller coaster at Busch Gardens Tampa Bay',
    credit: { label: 'Adog · CC BY-SA 4.0', url: commons('Iron_Gwazi_(11).jpg') },
  },
  {
    title: 'Tampa Riverwalk',
    category: 'ON THE WATER',
    description: 'A 2.6-mile waterfront path along the Hillsborough River linking parks, museums, restaurants, and downtown hotels.',
    highlight: 'Rent a bike or hop on the Pirate Water Taxi between stops.',
    address: 'Tampa Riverwalk, Tampa, FL 33602',
    url: 'https://thetampariverwalk.com/',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Tampa_Riverwalk%2C_Tampa%2C_Florida_April_2024_-_Shade.jpg/960px-Tampa_Riverwalk%2C_Tampa%2C_Florida_April_2024_-_Shade.jpg',
    imageAlt: 'Tampa Riverwalk along the downtown waterfront',
    credit: { label: 'Ken Lund · CC BY-SA 2.0', url: commons('Tampa_Riverwalk,_Tampa,_Florida_April_2024_-_Shade.jpg') },
  },
  {
    title: 'The Florida Aquarium',
    category: 'WILD ENCOUNTERS',
    description: 'Walk through a coral reef, meet sea turtles and penguins, and splash in the outdoor water play zone.',
    highlight: 'Look for the glass-domed lobby on the Channelside waterfront.',
    address: '701 Channelside Dr, Tampa, FL 33602',
    url: 'https://www.flaquarium.org/',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/0a/Florida_aquarium_exterior.jpg',
    imageAlt: 'Florida Aquarium exterior in Tampa',
    credit: { label: 'Zeng8r · CC BY-SA 3.0', url: commons('Florida_aquarium_exterior.jpg') },
  },
  {
    title: 'Ybor City',
    category: 'LOCAL FLAVOR',
    description: 'Tampa’s historic cigar district, with brick streets, hand-rolled cigars, Cuban sandwiches, and lively nightlife.',
    highlight: 'Dine at the Columbia Restaurant, open since 1905.',
    address: 'E 7th Ave, Ybor City, Tampa, FL 33605',
    url: 'https://ybor.org/',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/7th_Avenue_in_Ybor_City%2C_Tampa%2C_Florida%2C_on_16_January_2025.jpg/960px-7th_Avenue_in_Ybor_City%2C_Tampa%2C_Florida%2C_on_16_January_2025.jpg',
    imageAlt: 'Storefronts along 7th Avenue in Ybor City',
    credit: { label: 'MatthewHoobin · CC0', url: commons('7th_Avenue_in_Ybor_City,_Tampa,_Florida,_on_16_January_2025.jpg') },
  },
  {
    title: 'ZooTampa at Lowry Park',
    category: 'FAMILY FUN',
    description: 'A lush zoo with Florida wildlife, African savanna animals, and a critical care center for injured manatees.',
    highlight: 'Watch manatees up close at the David A. Straz Jr. Manatee Critical Care Center.',
    address: '1101 W Sligh Ave, Tampa, FL 33604',
    url: 'https://zootampa.org/',
    image: 'https://upload.wikimedia.org/wikipedia/commons/7/7f/Lowry_Park_Zoo_Sign_in_Tampa.jpg',
    imageAlt: 'Entrance sign at ZooTampa at Lowry Park',
    credit: { label: 'Wikimedia Commons', url: commons('Lowry_Park_Zoo_Sign_in_Tampa.jpg') },
  },
  {
    title: 'Tampa Bay History Center',
    category: 'CULTURE',
    description: 'Twelve thousand years of Florida history, from native peoples and Spanish explorers to cigar makers and pirates.',
    highlight: 'Don’t miss the Treasure Seekers pirate exhibit.',
    address: '801 Water St, Tampa, FL 33602',
    url: 'https://tampabayhistorycenter.org/',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Tampa_Bay_History_Center.jpg/960px-Tampa_Bay_History_Center.jpg',
    imageAlt: 'Tampa Bay History Center on the downtown waterfront',
    credit: { label: 'Wikimedia Commons', url: commons('Tampa_Bay_History_Center.jpg') },
  },
  {
    title: 'Henry B. Plant Museum',
    category: 'CULTURE',
    description: 'Tour the lavish 1891 Tampa Bay Hotel, crowned by silver minarets on the University of Tampa campus.',
    highlight: 'Visit in December for the Victorian Christmas Stroll.',
    address: '401 W Kennedy Blvd, Tampa, FL 33606',
    url: 'https://www.plantmuseum.com/',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Tampa_Bay_Hotel--7022-1.jpg/960px-Tampa_Bay_Hotel--7022-1.jpg',
    imageAlt: 'Minarets of the historic Tampa Bay Hotel',
    credit: { label: 'Wikimedia Commons', url: commons('Tampa_Bay_Hotel--7022-1.jpg') },
  },
  {
    title: 'Bayshore Boulevard',
    category: 'OUTDOORS',
    description: 'One of the longest continuous sidewalks in the world, tracing Hillsborough Bay past historic South Tampa homes.',
    highlight: 'Go at sunset for a walk, run, or bike ride with bay views.',
    address: 'Bayshore Blvd, Tampa, FL 33606',
    url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Bayshore Blvd, Tampa, FL 33606')}`,
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Tampa_Bayshore_Blvd_looking_north01.jpg/960px-Tampa_Bayshore_Blvd_looking_north01.jpg',
    imageAlt: 'Bayshore Boulevard sidewalk along Hillsborough Bay',
    credit: { label: 'Wikimedia Commons', url: commons('Tampa_Bayshore_Blvd_looking_north01.jpg') },
  },
  {
    title: 'Tampa Museum of Art',
    category: 'ARTS',
    description: 'Modern and contemporary art alongside Greek and Roman antiquities, set in Curtis Hixon Waterfront Park.',
    highlight: 'After dark, the building’s facade glows with an LED light installation.',
    address: '120 W Gasparilla Plaza, Tampa, FL 33602',
    url: 'https://tampamuseum.org/',
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Tampa_Museum_of_Art.jpg',
    imageAlt: 'Tampa Museum of Art on the Hillsborough River',
    credit: { label: 'Wikimedia Commons', url: commons('Tampa_Museum_of_Art.jpg') },
  },
  {
    title: 'Armature Works',
    category: 'FOOD & DRINK',
    description: 'A restored 1910 streetcar warehouse turned food hall, with local restaurants, rooftop bars, and riverfront lawns.',
    highlight: 'Grab a bite at Heights Public Market and picnic by the river.',
    address: '1910 N Ola Ave, Tampa, FL 33602',
    url: 'https://armatureworks.com/',
  },
]

const familyAdventures: Attraction[] = [
  {
    title: 'Adventure Island',
    category: 'WATER PARK',
    description: 'Tampa’s water park, with towering slides, a wave pool, a lazy river, and splash zones for little ones.',
    highlight: 'Open seasonally. Check the calendar before you go.',
    address: '10001 N McKinley Dr, Tampa, FL 33612',
    url: 'https://adventureisland.com/',
  },
  {
    title: 'Glazer Children’s Museum',
    category: 'LITTLE EXPLORERS',
    description: 'Hands-on play spaces where kids can captain a ship, fight fires, and run their own tiny town.',
    highlight: 'Pair it with a picnic in Curtis Hixon Waterfront Park next door.',
    address: '110 W Gasparilla Plaza, Tampa, FL 33602',
    url: 'https://glazermuseum.org/',
  },
  {
    title: 'Clearwater Marine Aquarium',
    category: 'WILD ENCOUNTERS',
    description: 'A working marine rescue center caring for dolphins, sea turtles, otters, and other rescued sea life.',
    highlight: 'Add a boat trip from the aquarium to spot wild dolphins in the bay.',
    address: '249 Windward Passage, Clearwater, FL 33767',
    url: 'https://www.cmaquarium.org/',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/View_of_Clearwater_Marine_Aquarium_-_panoramio_%281%29.jpg/960px-View_of_Clearwater_Marine_Aquarium_-_panoramio_%281%29.jpg',
    imageAlt: 'Clearwater Marine Aquarium on the waterfront',
    credit: { label: 'Wikimedia Commons', url: commons('View_of_Clearwater_Marine_Aquarium_-_panoramio_(1).jpg') },
  },
  {
    title: 'Dinosaur World',
    category: 'FAMILY FUN',
    description: 'Wander a shady trail lined with life-size dinosaur models, then dig for fossils and explore the museum.',
    highlight: 'Kids love the fossil dig and the dino-themed playground.',
    address: '5145 Harvey Tew Rd, Plant City, FL 33565',
    url: 'https://dinosaurworld.com/florida/',
  },
  {
    title: 'Pirate Water Taxi',
    category: 'ON THE WATER',
    description: 'Hop aboard a pirate-themed boat that cruises the Hillsborough River between stops along the Riverwalk.',
    highlight: 'Buy a day pass and use it to hop between museums, parks, and restaurants.',
    address: 'Tampa Riverwalk, Tampa, FL 33602',
    url: 'https://piratewatertaxi.com/',
  },
  {
    title: 'Hillsborough River State Park',
    category: 'ADVENTURE',
    description: 'Paddle a canoe or kayak, hike shaded trails, and see rare Class II rapids, all a short drive from downtown.',
    highlight: 'Rent a canoe at the park and look out for turtles and alligators.',
    address: '15402 US-301 N, Thonotosassa, FL 33592',
    url: 'https://www.floridastateparks.org/parks-and-trails/hillsborough-river-state-park',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Hillsboro_River.JPG',
    imageAlt: 'The Hillsborough River winding through the state park',
    credit: { label: 'Wikimedia Commons', url: commons('Hillsboro_River.JPG') },
  },
  {
    title: 'Weedon Island Preserve',
    category: 'ADVENTURE',
    description: 'Kayak through mangrove tunnels on a marked paddling trail, or walk the boardwalks and observation tower.',
    highlight: 'Go early for calm water and the best chance to see wading birds.',
    address: '1800 Weedon Dr NE, St. Petersburg, FL 33702',
    url: 'https://weedonislandpreserve.org/',
  },
  {
    title: 'Fort De Soto Park',
    category: 'BEACHES',
    description: 'White-sand beaches, a historic fort to explore, bike paths, fishing piers, and kayak trails.',
    highlight: 'Bring the dog: the park has its own dog beach.',
    address: '3500 Pinellas Bayway S, Tierra Verde, FL 33715',
    url: 'https://www.pinellascounty.org/park/05_ft_desoto.htm',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/La_Plage_%5E1%2C_Fort_De_Soto_Park%2C_Tierra_Verde%2C_Floride._%5E1_beach_-_panoramio.jpg/960px-La_Plage_%5E1%2C_Fort_De_Soto_Park%2C_Tierra_Verde%2C_Floride._%5E1_beach_-_panoramio.jpg',
    imageAlt: 'Beach at Fort De Soto Park',
    credit: { label: 'Wikimedia Commons', url: commons('La_Plage_^1,_Fort_De_Soto_Park,_Tierra_Verde,_Floride._^1_beach_-_panoramio.jpg') },
  },
  {
    title: 'TreeUmph! Adventure Course',
    category: 'THRILLS',
    description: 'Zip lines, rope bridges, and treetop obstacle courses for climbers of all ages and skill levels.',
    highlight: 'Younger kids can try the lower junior courses.',
    address: '21805 FL-70, Bradenton, FL 34202',
    url: 'https://treeumph.com/',
  },
]

const mapsUrl = (address: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

function AttractionImage({ attraction }: { attraction: Attraction }) {
  const [failed, setFailed] = useState(false)
  if (!attraction.image || failed) {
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
      src={attraction.image}
      alt={attraction.imageAlt ?? attraction.title}
      loading="lazy"
      onError={() => setFailed(true)}
      className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
    />
  )
}

function AttractionCard({ attraction, index }: { attraction: Attraction; index: number }) {
  return (
    <article className={`group grid overflow-hidden rounded-[1.35rem] border border-[#113b3d]/10 bg-white transition hover:shadow-[0_16px_40px_rgba(17,59,61,.1)] md:grid-cols-2 ${index % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''}`}>
      <div className="relative min-h-[260px] overflow-hidden bg-[#e8e2d5] md:min-h-[340px]">
        <AttractionImage attraction={attraction} />
        <span className="absolute left-5 top-5 grid h-14 w-14 place-items-center rounded-full bg-[#ffcf63] font-display text-2xl text-[#113b3d] shadow-lg">{index + 1}</span>
        {attraction.credit && (
          <a href={attraction.credit.url} target="_blank" rel="noreferrer" className="absolute bottom-3 right-3 rounded-full bg-black/45 px-2.5 py-1 text-[8px] text-white/85 backdrop-blur hover:text-white">
            Photo: {attraction.credit.label}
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

  return (
    <div className="min-h-screen bg-[#f7f3ea] text-[#113b3d]">
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="mx-auto flex h-24 max-w-[1440px] items-center justify-between px-5 text-white sm:px-8 lg:px-12">
          <a href="/" className="group flex items-center gap-3" aria-label="Tampa Bay home">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-white/50 bg-white/10 backdrop-blur">
              <Icon name="wave" className="h-6 w-6" />
            </span>
            <span className="leading-none">
              <strong className="block font-display text-[1.35rem] font-normal tracking-wide">TAMPA BAY</strong>
              <span className="mt-1 block text-[9px] font-bold tracking-[.34em] text-white/75">FLORIDA</span>
            </span>
          </a>
          <nav className="hidden items-center gap-4 text-[10px] font-bold tracking-[.13em] lg:flex xl:gap-8 xl:text-[12px]">
            <a className="nav-link text-[#ffcf63]" href="/things-to-do" aria-current="page">THINGS TO DO</a>
            <a className="nav-link" href="/events">EVENTS</a>
            <a className="nav-link" href="/places">PLACES TO GO</a>
            <a className="nav-link" href="/#plan">PLAN YOUR TRIP</a>
            <a className="nav-link" href="/#about">OUR TAMPA</a>
          </nav>
          <button onClick={() => setMenuOpen(!menuOpen)} className="grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-black/10 lg:hidden" aria-label="Toggle menu" aria-expanded={menuOpen} aria-controls="mobile-navigation">
            <Icon name={menuOpen ? 'x' : 'menu'} />
          </button>
        </div>
        {menuOpen && (
          <nav id="mobile-navigation" className="mx-5 rounded-2xl bg-[#f7f3ea] p-6 text-[#113b3d] shadow-2xl lg:hidden">
            {[
              ['Things to do', '/things-to-do'],
              ['Events', '/events'],
              ['Places to go', '/places'],
              ['Plan your trip', '/#plan'],
              ['Our Tampa', '/#about'],
            ].map(([label, href]) => (
              <a key={label} onClick={() => setMenuOpen(false)} href={href} className="flex items-center justify-between border-b border-[#113b3d]/10 py-4 font-bold uppercase tracking-wider">
                {label}<Icon name="chevron" className="h-4 w-4" />
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section className="hero relative flex min-h-[620px] items-end overflow-hidden px-5 pb-12 pt-32 text-white sm:px-8 lg:px-12 lg:pb-16">
          <div className="absolute inset-0">
            <img src="/images/tampa-waterfront.png" alt="" className="h-full w-full object-cover object-center" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,42,44,.78)_0%,rgba(7,37,39,.32)_50%,rgba(4,27,30,.12)_100%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(5,32,34,.62)_0%,transparent_48%,rgba(3,24,26,.35)_100%)]" />
          </div>
          <div className="relative z-10 mx-auto w-full max-w-[1344px]">
            <p className="flex items-center gap-3 text-[10px] font-bold tracking-[.24em] text-[#ffcf63]"><span className="h-px w-8 bg-[#ffcf63]" />TOP 10 THINGS TO DO</p>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(3.2rem,7vw,6.1rem)] leading-[.9] tracking-[-.045em]">The best of<br /><span className="italic text-[#ffcf63]">Tampa Bay.</span></h1>
            <p className="mt-6 max-w-lg text-sm leading-6 text-white/75 sm:text-base">Coasters and coral reefs, cigar-city history and sunset strolls. Start your trip with the ten experiences locals love most.</p>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[11px] font-bold tracking-[.14em] text-white/75">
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
                <li key={attraction.title}><AttractionCard attraction={attraction} index={index} /></li>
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
                <li key={attraction.title}><AttractionCard attraction={attraction} index={index} /></li>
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

      <footer className="bg-[#082f31] px-5 py-7 text-white/60 sm:px-8">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-3 text-[10px] font-semibold tracking-[.12em] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 TAMPA BAY VISITOR BUREAU</p>
          <a href="/" className="transition hover:text-white">BACK TO HOME</a>
        </div>
      </footer>
    </div>
  )
}
