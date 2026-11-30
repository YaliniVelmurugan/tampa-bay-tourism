import { useState } from "react";
import { themeParks, themeParkTypes } from "./themeParkData";

type IconName = "arrow" | "pin" | "search";

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
  };

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export default function ThemeParksSection() {
  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const searchTerm = query.trim().toLowerCase();
  const filteredParks = themeParks.filter((park) => {
    const matchesQuery =
      !searchTerm ||
      `${park.name} ${park.city} ${park.type} ${park.address} ${park.description}`
        .toLowerCase()
        .includes(searchTerm);
    const matchesType = selectedType === "all" || park.type === selectedType;

    return matchesQuery && matchesType;
  });

  return (
    <section
      id="theme-parks"
      className="bg-white/45 px-5 pb-20 pt-4 sm:px-8 lg:px-12 lg:pb-28 lg:pt-5"
    >
      <div className="mx-auto max-w-[1144px]">
        <p className="eyebrow">THRILLS & ADVENTURES</p>
        <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[.95] tracking-[-.03em] sm:text-6xl">
          Find your
          <br />
          <span className="italic text-[#e55e3d]">next big adventure.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-sm leading-6 text-[#31595a]">
          Explore ten popular theme and water parks in Tampa Bay and the greater Central Florida
          area. Orlando and Winter Haven parks are farther day trips from Tampa.
        </p>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <label className="block">
            <span className="mb-2 block text-[10px] font-bold tracking-[.15em] text-[#31595a]">
              SEARCH PARKS
            </span>
            <span className="flex h-14 items-center gap-3 rounded-xl border border-[#113b3d]/15 bg-white px-4 focus-within:border-[#e55e3d]">
              <Icon name="search" className="h-5 w-5 shrink-0 text-[#e55e3d]" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Park name, city, or attraction"
                className="w-full bg-transparent text-sm outline-none placeholder:text-[#31595a]/55"
              />
            </span>
          </label>
          <label className="block">
            <span className="mb-2 block text-[10px] font-bold tracking-[.15em] text-[#31595a]">
              PARK TYPE
            </span>
            <select
              value={selectedType}
              onChange={(event) => setSelectedType(event.target.value)}
              className="h-14 w-full rounded-xl border border-[#113b3d]/15 bg-white px-4 text-sm outline-none transition focus:border-[#e55e3d]"
            >
              <option value="all">All park types</option>
              {themeParkTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-5 flex items-center justify-between border-b border-[#113b3d]/15 pb-4">
          <p
            className="text-[11px] font-bold tracking-[.13em] text-[#31595a]"
            aria-live="polite"
          >
            {filteredParks.length} {filteredParks.length === 1 ? "PARK" : "PARKS"}
          </p>
        </div>

        {filteredParks.length > 0 ? (
          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredParks.map((park) => (
              <article
                key={park.name}
                className="group flex flex-col overflow-hidden rounded-[1.35rem] border border-[#113b3d]/12 bg-white/65 transition duration-300 hover:-translate-y-1 hover:border-[#e55e3d]/50 hover:shadow-[0_18px_40px_rgba(17,59,61,.09)]"
              >
                <div className="relative h-40 shrink-0 overflow-hidden bg-[#d8dfd9]">
                  <img
                    src={park.image}
                    alt={park.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2 left-2 rounded-full bg-[#082f31]/85 px-2.5 py-1 text-[9px] font-medium text-white">
                    Photo: {park.imageCredit} · {park.imageLicense}
                  </span>
                </div>
                <h2 className="px-6 pt-5 font-display text-3xl tracking-[-.02em] transition group-hover:text-[#e55e3d]">
                  {park.name}
                </h2>
                <div className="flex flex-1 flex-col px-6 pb-6">
                  <p className="mt-2 text-[10px] font-semibold uppercase tracking-[.1em] text-[#31595a]">
                    {park.type} · {park.city}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-6 text-[#31595a]">
                    {park.description}
                  </p>
                  <p className="mt-4 text-[10px] leading-4 text-[#31595a]">
                    Photo:{" "}
                    <a
                      href={park.imageSource}
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-2 hover:text-[#e55e3d]"
                    >
                      {park.imageCredit}
                    </a>
                    {" · "}
                    <a
                      href={park.licenseUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-2 hover:text-[#e55e3d]"
                    >
                      {park.imageLicense}
                    </a>
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(park.address)}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${park.name} on Google Maps`}
                    className="mt-4 flex items-start gap-2 text-xs leading-5 text-[#31595a] hover:text-[#e55e3d]"
                  >
                    <Icon name="pin" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e55e3d]" />
                    {park.address}
                  </a>
                  <a
                    href={park.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold tracking-[.14em] text-[#e55e3d] hover:text-[#bd482f]"
                  >
                    VISIT PARK WEBSITE <Icon name="arrow" className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-2xl border border-[#113b3d]/12 bg-white p-8 text-center">
            <h2 className="font-display text-2xl">No parks found</h2>
            <p className="mt-2 text-sm text-[#31595a]">Try another search or park type.</p>
            <button
              onClick={() => {
                setQuery("");
                setSelectedType("all");
              }}
              className="mt-5 rounded-full bg-[#113b3d] px-5 py-3 text-[10px] font-bold tracking-[.12em] text-white transition hover:bg-[#e55e3d]"
            >
              CLEAR FILTERS
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
