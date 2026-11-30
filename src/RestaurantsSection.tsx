import { useState } from "react";
import { restaurantImageCredits, type RestaurantImageCreditId } from "./restaurantImageCredits";
import { foodCategories, neighborhoodAreas, restaurants, type Restaurant } from "./restaurantData";

type IconName = "arrow" | "chevron" | "pin" | "search";

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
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

function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const image = restaurantImageCredits[restaurant.imageCredits[activeImageIndex]];

  function changeImage(direction: number) {
    setActiveImageIndex((currentIndex) => {
      return (
        (currentIndex + direction + restaurant.imageCredits.length) % restaurant.imageCredits.length
      );
    });
  }

  return (
    <article className="flex min-h-[460px] flex-col overflow-hidden rounded-[1.25rem] border border-[#113b3d]/12 bg-white transition hover:-translate-y-1 hover:border-[#e55e3d]/45 hover:shadow-[0_18px_40px_rgba(17,59,61,.09)]">
      <div
        className="relative h-52 shrink-0 overflow-hidden bg-[#d8dfd9]"
        role="group"
        aria-label={`${restaurant.name} photos`}
        aria-roledescription="carousel"
      >
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-[#082f31]/85 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.12em] text-white">
          {image.isVenuePhoto ? "Venue photo" : "Representative image"}
        </span>
        <button
          type="button"
          onClick={() => changeImage(-1)}
          aria-label={`Previous image for ${restaurant.name}`}
          className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#113b3d] shadow transition hover:bg-white"
        >
          <Icon name="chevron" className="h-5 w-5 rotate-180" />
        </button>
        <button
          type="button"
          onClick={() => changeImage(1)}
          aria-label={`Next image for ${restaurant.name}`}
          className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#113b3d] shadow transition hover:bg-white"
        >
          <Icon name="chevron" className="h-5 w-5" />
        </button>
        <span
          className="absolute bottom-3 right-3 rounded-full bg-[#082f31]/85 px-3 py-1.5 text-[10px] font-bold text-white"
          aria-live="polite"
          aria-atomic="true"
        >
          {activeImageIndex + 1} / {restaurant.imageCredits.length}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-[#e55e3d]/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.13em] text-[#bd482f]">
            {restaurant.foodCategories.join(" · ")}
          </span>
          <span className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[.08em] text-[#31595a]">
            <Icon name="pin" className="h-3.5 w-3.5 text-[#e55e3d]" />
            {restaurant.area}
          </span>
        </div>
        <h3 className="mt-6 font-display text-2xl leading-tight">{restaurant.name}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-[#31595a]">{restaurant.description}</p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.address)}`}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${restaurant.name} on Google Maps`}
          className="mt-3 flex items-start gap-2 text-xs leading-5 text-[#31595a] hover:text-[#e55e3d]"
        >
          <Icon name="pin" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e55e3d]" />
          {restaurant.address}
        </a>
        <a
          href={restaurant.url}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-[10px] font-bold tracking-[.14em] text-[#e55e3d] hover:text-[#bd482f]"
        >
          LEARN MORE <Icon name="arrow" className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}

export default function RestaurantsSection() {
  const [query, setQuery] = useState("");
  const [selectedFoodCategory, setSelectedFoodCategory] = useState("all");
  const [selectedNeighborhood, setSelectedNeighborhood] = useState("all");
  const imageCreditIds = Array.from(
    new Set(restaurants.flatMap((restaurant) => restaurant.imageCredits)),
  );
  const searchTerm = query.trim().toLowerCase();
  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesQuery =
      !searchTerm ||
      `${restaurant.name} ${restaurant.neighborhood} ${restaurant.area} ${restaurant.cuisine} ${restaurant.address} ${restaurant.foodCategories.join(" ")} ${restaurant.description}`
        .toLowerCase()
        .includes(searchTerm);
    const matchesFoodCategory =
      selectedFoodCategory === "all" ||
      restaurant.foodCategories.some((category) => category === selectedFoodCategory);
    const matchesNeighborhood =
      selectedNeighborhood === "all" || restaurant.area === selectedNeighborhood;

    return matchesQuery && matchesFoodCategory && matchesNeighborhood;
  });

  return (
    <section id="restaurants">
      <div className="mx-auto max-w-[1144px]">
        <h2 className="mt-1 max-w-2xl font-display text-5xl leading-[.95] tracking-[-.03em] sm:text-6xl">
          A table for
          <span className="italic text-[#e55e3d]"> every appetite.</span>{" "}
          <p className="eyebrow">TAMPA BAY DINING</p>
        </h2>
        <div className="mt-5 grid gap-4 lg:grid-cols-[1.4fr_1fr_1fr]">
          <label className="block">
            <span className="mb-2 block text-[10px] font-bold tracking-[.15em] text-[#31595a]">
              SEARCH
            </span>
            <span className="flex h-14 items-center gap-3 rounded-xl border border-[#113b3d]/15 bg-white px-4 focus-within:border-[#e55e3d]">
              <Icon name="search" className="h-5 w-5 shrink-0 text-[#e55e3d]" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Restaurant, cuisine, or area"
                className="w-full bg-transparent text-sm outline-none placeholder:text-[#31595a]/55"
              />
            </span>
          </label>
          <label className="block">
            <span className="mb-2 block text-[10px] font-bold tracking-[.15em] text-[#31595a]">
              FOOD CATEGORY
            </span>
            <select
              value={selectedFoodCategory}
              onChange={(event) => setSelectedFoodCategory(event.target.value)}
              className="h-14 w-full rounded-xl border border-[#113b3d]/15 bg-white px-4 text-sm outline-none transition focus:border-[#e55e3d]"
            >
              <option value="all">All categories</option>
              {foodCategories.map((foodCategory) => (
                <option key={foodCategory} value={foodCategory}>
                  {foodCategory}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-[10px] font-bold tracking-[.15em] text-[#31595a]">
              NEIGHBORHOOD AREA
            </span>
            <select
              value={selectedNeighborhood}
              onChange={(event) => setSelectedNeighborhood(event.target.value)}
              className="h-14 w-full rounded-xl border border-[#113b3d]/15 bg-white px-4 text-sm outline-none transition focus:border-[#e55e3d]"
            >
              <option value="all">All areas</option>
              {neighborhoodAreas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-4 flex items-center justify-between border-b border-[#113b3d]/15 pb-4">
          <p
            className="text-[11px] font-bold tracking-[.13em] text-[#31595a]"
            aria-live="polite"
          >
            {filteredRestaurants.length}{" "}
            {filteredRestaurants.length === 1 ? "RESTAURANT" : "RESTAURANTS"}
          </p>
        </div>

        {filteredRestaurants.length > 0 ? (
          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.name} restaurant={restaurant} />
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-2xl border border-[#113b3d]/12 bg-white p-8 text-center">
            <h3 className="font-display text-2xl">No restaurants found</h3>
            <p className="mt-2 text-sm text-[#31595a]">
              Try another search or clear the selected filters.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setSelectedFoodCategory("all");
                setSelectedNeighborhood("all");
              }}
              className="mt-5 rounded-full bg-[#113b3d] px-5 py-3 text-[10px] font-bold tracking-[.12em] text-white transition hover:bg-[#e55e3d]"
            >
              CLEAR FILTERS
            </button>
          </div>
        )}

        <div className="mt-16 border-t border-[#113b3d]/15 pt-8">
          <h3 className="font-display text-2xl">Image credits</h3>
          <p className="mt-2 max-w-3xl text-xs leading-5 text-[#31595a]">
            Only Columbia Restaurant's facade photo depicts a listed venue; all other images are
            representative. Images are resized and cropped for the card layout. Please follow each
            license when reusing an image. CC BY-SA assets remain under their listed share-alike
            license.
          </p>
          <ul className="mt-5 grid gap-3 text-xs leading-5 text-[#31595a] sm:grid-cols-2">
            {imageCreditIds.map((imageCreditId: RestaurantImageCreditId) => {
              const credit = restaurantImageCredits[imageCreditId];

              return (
                <li key={imageCreditId}>
                  <a
                    href={credit.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-[#e55e3d]/50 underline-offset-2 hover:text-[#e55e3d]"
                  >
                    “{credit.title}”
                  </a>{" "}
                  by{" "}
                  <a
                    href={credit.creatorUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-[#e55e3d]/50 underline-offset-2 hover:text-[#e55e3d]"
                  >
                    {credit.creator}
                  </a>
                  {" · "}
                  <a
                    href={credit.licenseUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-[#e55e3d]/50 underline-offset-2 hover:text-[#e55e3d]"
                  >
                    {credit.license}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
