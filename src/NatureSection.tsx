import { naturePlaces } from "./natureData";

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
