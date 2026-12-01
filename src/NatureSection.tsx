export const naturePlaces = [
  {
    name: "Silver Springs",
    address: "5656 E Silver Springs Blvd, Silver Springs",
    description: "Explore the springs and surrounding natural areas at Silver Springs.",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Silver_Springs_State_Park_1.jpg/960px-Silver_Springs_State_Park_1.jpg",
    imageAlt: "View in Silver Springs State Park, Florida",
    imageSource: "https://commons.wikimedia.org/wiki/File:Silver_Springs_State_Park_1.jpg",
    imageCredit: "P. Hughes",
    imageLicense: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    name: "Lettuce Lake Park",
    address: "6920 E Fletcher Ave, Tampa, FL 33637",
    description: "Enjoy a nature escape with trails and wetlands in Tampa.",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Lettuce_lake_%283468910079%29.jpg/960px-Lettuce_lake_%283468910079%29.jpg",
    imageAlt: "Lettuce Lake near Tampa, Florida",
    imageSource: "https://commons.wikimedia.org/wiki/File:Lettuce_lake_(3468910079).jpg",
    imageCredit: "Marcus Quigmire",
    imageLicense: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
  },
  {
    name: "Boca Ciega Millennium Park",
    address: "12410 74th Ave, Seminole, FL 33772",
    description: "Discover a Pinellas County park with natural areas and walking paths.",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Boardwalk_At_Boca_Ciega_Millenium_Park.jpg/960px-Boardwalk_At_Boca_Ciega_Millenium_Park.jpg",
    imageAlt: "Boardwalk at Boca Ciega Millennium Park with Boca Ciega Bay in the background",
    imageSource:
      "https://commons.wikimedia.org/wiki/File:Boardwalk_At_Boca_Ciega_Millenium_Park.jpg",
    imageCredit: "Charlie A. Smith",
    imageLicense: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
  {
    name: "Lithia Springs",
    address: "3932 Lithia Springs Rd, Lithia, FL 33547",
    description: "Visit the spring and outdoor recreation areas in Lithia.",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/The_swimming_area_at_Lithia_Springs_Park%2C_Florida_January_4%2C_2015.jpg/960px-The_swimming_area_at_Lithia_Springs_Park%2C_Florida_January_4%2C_2015.jpg",
    imageAlt: "Swimming area at Lithia Springs Park, Florida",
    imageSource:
      "https://commons.wikimedia.org/wiki/File:The_swimming_area_at_Lithia_Springs_Park,_Florida_January_4,_2015.jpg",
    imageCredit: "JaconaFrere",
    imageLicense: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    name: "Sarasota Beach",
    address: "Siesta Key, FL",
    description: "Spend a day by the water on Siesta Key.",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/2017_Sarasota_Folks_Enjoying_Sunset_at_Siesta_Beach_on_Siesta_Key_01_FRD_9716.jpg/960px-2017_Sarasota_Folks_Enjoying_Sunset_at_Siesta_Beach_on_Siesta_Key_01_FRD_9716.jpg",
    imageAlt: "Sunset at Siesta Beach on Siesta Key",
    imageSource:
      "https://commons.wikimedia.org/wiki/File:2017_Sarasota_Folks_Enjoying_Sunset_at_Siesta_Beach_on_Siesta_Key_01_FRD_9716.jpg",
    imageCredit: "Fred Hsu",
    imageLicense: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
];

function NatureCard({ place }: { place: (typeof naturePlaces)[number] }) {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.address)}`;

  return (
    <article className="flex min-h-[460px] flex-col overflow-hidden rounded-[1.25rem] border border-[#113b3d]/12 bg-white transition hover:-translate-y-1 hover:border-[#e55e3d]/45 hover:shadow-[0_18px_40px_rgba(17,59,61,.09)]">
      <div className="relative h-52 shrink-0 overflow-hidden bg-[#d8dfd9]">
        <img
          src={place.image}
          alt={place.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-[#082f31]/85 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.12em] text-white">
          Representative image
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[.08em] text-[#31595a]">
          <svg
            className="h-3.5 w-3.5 text-[#e55e3d]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          NATURE & OUTDOORS
        </span>
        <h3 className="mt-5 font-display text-2xl leading-tight">{place.name}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-[#31595a]">{place.description}</p>
        <p className="mt-3 text-[10px] leading-4 text-[#31595a]">
          Photo:{" "}
          <a
            href={place.imageSource}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2 hover:text-[#e55e3d]"
          >
            {place.imageCredit}
          </a>
          {" · "}
          <a
            href={place.licenseUrl}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2 hover:text-[#e55e3d]"
          >
            {place.imageLicense}
          </a>
        </p>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${place.name} on Google Maps`}
          className="mt-4 flex items-start gap-2 text-xs leading-5 text-[#31595a] hover:text-[#e55e3d]"
        >
          <svg
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e55e3d]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          {place.address}
        </a>
      </div>
    </article>
  );
}

export default function NatureSection({ selected }: { selected: boolean }) {
  return (
    <section
      id="nature"
      className={`bg-white/45 px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28 ${
        selected ? "pt-4 lg:pt-5" : "py-20 lg:py-28"
      }`}
    >
      <div className="mx-auto max-w-[1144px]">
        <p className="eyebrow">NATURE & OUTDOORS</p>
        <h1 className="mt-1 max-w-2xl font-display text-5xl leading-[.95] tracking-[-.03em] sm:text-6xl">
          Find your
          <br />
          <span className="italic text-[#e55e3d]">outdoor escape.</span>
        </h1>
        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {naturePlaces.map((place) => (
            <NatureCard key={place.name} place={place} />
          ))}
        </div>
      </div>
    </section>
  );
}
