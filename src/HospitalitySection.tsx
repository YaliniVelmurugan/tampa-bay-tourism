import { useState } from "react";
import { hotelAreas, hotels, stayTypes, type Hotel } from "./hotelData";

type IconName = "arrow" | "bed" | "pin" | "search";

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    bed: (
      <>
        <path d="M3 18V6M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6" />
        <circle cx="7" cy="10.5" r="1.8" />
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

/** The hotel's photo, or a branded panel when there is no free photo or it fails to load. */
function HotelImage({ hotel }: { hotel: Hotel }) {
  const [failed, setFailed] = useState(false);

  if (!hotel.image || failed) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 grid place-items-center bg-[linear-gradient(135deg,#0d3d3e_0%,#1f6b68_55%,#e55e3d_130%)] px-6 text-white/70"
      >
        <div className="text-center">
          <Icon name="bed" className="mx-auto h-10 w-10" />
          <p className="mt-3 font-display text-2xl text-white">{hotel.name}</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <img
        src={hotel.image}
        alt={hotel.imageAlt}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
      {hotel.illustrative && (
        <span className="absolute left-2 top-2 rounded-full bg-[#ffcf63] px-2.5 py-1 text-[9px] font-bold tracking-[.08em] text-[#113b3d]">
          ILLUSTRATIVE PHOTO · NOT THIS HOTEL
        </span>
      )}
      <span className="absolute bottom-2 left-2 rounded-full bg-[#082f31]/85 px-2.5 py-1 text-[9px] font-medium text-white">
        Photo: {hotel.imageCredit} · {hotel.imageLicense}
      </span>
    </>
  );
}

function HotelCard({ hotel }: { hotel: Hotel }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-[1.35rem] border border-[#113b3d]/12 bg-white/65 transition duration-300 hover:-translate-y-1 hover:border-[#e55e3d]/50 hover:shadow-[0_18px_40px_rgba(17,59,61,.09)]">
      <div className="relative h-40 shrink-0 overflow-hidden bg-[#d8dfd9]">
        <HotelImage hotel={hotel} />
      </div>
      <h2 className="px-6 pt-5 font-display text-3xl tracking-[-.02em] transition group-hover:text-[#e55e3d]">
        {hotel.name}
      </h2>
      <div className="flex flex-1 flex-col px-6 pb-6">
        <p className="mt-2 text-[10px] font-semibold uppercase tracking-[.1em] text-[#31595a]">
          {hotel.type} · {hotel.neighborhood}
        </p>
        <p className="mt-3 flex-1 text-sm leading-6 text-[#31595a]">{hotel.description}</p>
        {hotel.image && (
          <p className="mt-4 text-[10px] leading-4 text-[#31595a]">
            Photo:{" "}
            <a
              href={hotel.imageSource}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 hover:text-[#e55e3d]"
            >
              {hotel.imageCredit}
            </a>
            {" · "}
            <a
              href={hotel.licenseUrl}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 hover:text-[#e55e3d]"
            >
              {hotel.imageLicense}
            </a>
          </p>
        )}
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hotel.address)}`}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${hotel.name} on Google Maps: ${hotel.address}`}
          className="mt-4 flex items-start gap-2 text-xs leading-5 text-[#31595a] hover:text-[#e55e3d]"
        >
          <Icon name="pin" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e55e3d]" />
          {hotel.address}
        </a>
        <a
          href={hotel.url}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold tracking-[.14em] text-[#e55e3d] hover:text-[#bd482f]"
        >
          VISIT HOTEL WEBSITE <Icon name="arrow" className="h-4 w-4" />
          <span className="sr-only">for {hotel.name} (opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
}

export default function HospitalitySection() {
  const [query, setQuery] = useState("");
  const [selectedArea, setSelectedArea] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const searchTerm = query.trim().toLowerCase();
  const filteredHotels = hotels.filter((hotel) => {
    const matchesQuery =
      !searchTerm ||
      `${hotel.name} ${hotel.neighborhood} ${hotel.area} ${hotel.type} ${hotel.address} ${hotel.description}`
        .toLowerCase()
        .includes(searchTerm);
    const matchesArea = selectedArea === "all" || hotel.area === selectedArea;
    const matchesType = selectedType === "all" || hotel.type === selectedType;

    return matchesQuery && matchesArea && matchesType;
  });

  function clearFilters() {
    setQuery("");
    setSelectedArea("all");
    setSelectedType("all");
  }

  return (
    <section id="hospitality" className="bg-white/45 px-5 pb-20 pt-4 sm:px-8 lg:px-12 lg:pb-28 lg:pt-5">
      <div className="mx-auto max-w-[1144px]">
        <p className="eyebrow">WHERE TO STAY</p>
        <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[.95] tracking-[-.03em] sm:text-6xl">
          Find your
          <br />
          <span className="italic text-[#e55e3d]">home base.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-sm leading-6 text-[#31595a]">
          From downtown Tampa towers to historic resorts on the Gulf, pick the part of the
          bay you want to wake up in. Rates and availability change daily, so each listing links to the
          hotel’s own website to book.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <label className="block md:col-span-2 lg:col-span-1">
            <span className="mb-2 block text-[10px] font-bold tracking-[.15em] text-[#31595a]">
              SEARCH STAYS
            </span>
            <span className="flex h-14 items-center gap-3 rounded-xl border border-[#113b3d]/15 bg-white px-4 focus-within:border-[#e55e3d]">
              <Icon name="search" className="h-5 w-5 shrink-0 text-[#e55e3d]" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Hotel name, neighbourhood, or beach"
                className="w-full bg-transparent text-sm outline-none placeholder:text-[#31595a]/55"
              />
            </span>
          </label>
          <label className="block">
            <span className="mb-2 block text-[10px] font-bold tracking-[.15em] text-[#31595a]">
              AREA
            </span>
            <select
              value={selectedArea}
              onChange={(event) => setSelectedArea(event.target.value)}
              className="h-14 w-full rounded-xl border border-[#113b3d]/15 bg-white px-4 text-sm outline-none transition focus:border-[#e55e3d]"
            >
              <option value="all">All areas</option>
              {hotelAreas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-[10px] font-bold tracking-[.15em] text-[#31595a]">
              STAY TYPE
            </span>
            <select
              value={selectedType}
              onChange={(event) => setSelectedType(event.target.value)}
              className="h-14 w-full rounded-xl border border-[#113b3d]/15 bg-white px-4 text-sm outline-none transition focus:border-[#e55e3d]"
            >
              <option value="all">All stay types</option>
              {stayTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-5 flex items-center justify-between border-b border-[#113b3d]/15 pb-4">
          <p className="text-[11px] font-bold tracking-[.13em] text-[#31595a]" aria-live="polite">
            {filteredHotels.length} {filteredHotels.length === 1 ? "STAY" : "STAYS"}
          </p>
        </div>

        {filteredHotels.length > 0 ? (
          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredHotels.map((hotel) => (
              <HotelCard key={hotel.name} hotel={hotel} />
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-2xl border border-[#113b3d]/12 bg-white p-8 text-center">
            <h2 className="font-display text-2xl">No stays found</h2>
            <p className="mt-2 text-sm text-[#31595a]">Try another search, area or stay type.</p>
            <button
              type="button"
              onClick={clearFilters}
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
