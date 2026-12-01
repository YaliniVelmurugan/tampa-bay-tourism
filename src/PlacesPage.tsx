import { useEffect, useState } from "react";
import NatureSection from "./NatureSection";
import RestaurantsSection from "./RestaurantsSection";
import ThemeParksSection from "./ThemeParksSection";

type IconName = "arrow" | "chevron" | "menu" | "pin" | "search" | "wave" | "x";

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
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
    wave: (
      <>
        <path d="M3 9c3-3 6 3 9 0s6 3 9 0M3 15c3-3 6 3 9 0s6 3 9 0" />
      </>
    ),
    x: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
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

const categories = [
  {
    name: "Restaurants",
    image: "/images/restaurants/columbia-ybor-city.jpg",
    imageAlt: "Historic Columbia Restaurant in Ybor City",
    credit: "LittleT889 · CC BY 4.0",
  },
  {
    name: "Theme parks",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Iron_Gwazi_%2811%29.jpg/960px-Iron_Gwazi_%2811%29.jpg",
    imageAlt: "Iron Gwazi roller coaster at Busch Gardens Tampa Bay",
    credit: "Adog · CC BY-SA 4.0",
  },
  {
    name: "Nature",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Silver_Springs_State_Park_1.jpg/960px-Silver_Springs_State_Park_1.jpg",
    imageAlt: "View in Silver Springs State Park",
    credit: "P. Hughes · CC BY-SA 4.0",
  },
  {
    name: "Shopping",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/7th_Avenue_in_Ybor_City%2C_Tampa%2C_Florida%2C_on_16_January_2025.jpg/960px-7th_Avenue_in_Ybor_City%2C_Tampa%2C_Florida%2C_on_16_January_2025.jpg",
    imageAlt: "Storefronts along 7th Avenue in Ybor City",
    credit: "MatthewHoobin · CC0",
  },
  {
    name: "Entertainment",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Tampa_Riverwalk%2C_Tampa%2C_Florida_April_2024_-_Shade.jpg/960px-Tampa_Riverwalk%2C_Tampa%2C_Florida_April_2024_-_Shade.jpg",
    imageAlt: "Tampa Riverwalk along the downtown waterfront",
    credit: "Ken Lund · CC BY-SA 2.0",
  },
  {
    name: "Hospitality",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/c/cb/Don_CeSar_Hotel-_St._Petersburg_Beach%2C_Florida_%288410317737%29.jpg",
    imageAlt: "Historic Don CeSar Hotel in St. Pete Beach",
    credit: "Florida Memory · Public domain",
  },
  {
    name: "Family fun",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/0a/Florida_aquarium_exterior.jpg",
    imageAlt: "Florida Aquarium exterior in Tampa",
    credit: "Zeng8r · CC BY-SA 3.0",
  },
];

export default function PlacesPage({
  selectedCategory,
}: {
  selectedCategory: string | null;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [selectedCategory]);

  useEffect(() => {
    if (window.location.hash === "#categories") {
      document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f3ea] text-[#113b3d]">
      <header
        className={
          selectedCategory ? "relative z-30 bg-[#082f31]" : "absolute inset-x-0 top-0 z-30"
        }
      >
        <div className="mx-auto flex h-24 max-w-[1440px] items-center justify-between px-5 text-white sm:px-8 lg:px-12">
          <a href="/" className="group flex items-center gap-3" aria-label="Tampa Bay home">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-white/50 bg-white/10 backdrop-blur">
              <Icon name="wave" className="h-6 w-6" />
            </span>
            <span className="leading-none">
              <strong className="block font-display text-[1.35rem] font-normal tracking-wide">
                TAMPA BAY
              </strong>
              <span className="mt-1 block text-[9px] font-bold tracking-[.34em] text-white/75">
                FLORIDA
              </span>
            </span>
          </a>
          <nav className="hidden items-center gap-4 text-[10px] font-bold tracking-[.13em] lg:flex xl:gap-8 xl:text-[12px]">
            <a className="nav-link" href="/#discover">
              THINGS TO DO
            </a>
            <a className="nav-link" href="/events">
              EVENTS
            </a>
            <a className="nav-link text-[#ffcf63]" href="/places" aria-current="page">
              PLACES TO GO
            </a>
            <a className="nav-link" href="/#plan">
              PLAN YOUR TRIP
            </a>
            <a className="nav-link" href="/#about">
              OUR TAMPA
            </a>
          </nav>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-black/10 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <Icon name={menuOpen ? "x" : "menu"} />
          </button>
        </div>
        {menuOpen && (
          <nav
            id="mobile-navigation"
            className="mx-5 rounded-2xl bg-[#f7f3ea] p-6 text-[#113b3d] shadow-2xl lg:hidden"
          >
            {[
              ["Things to do", "/#discover"],
              ["Events", "/events"],
              ["Places to go", "/places"],
              ["Plan your trip", "/#plan"],
              ["Our Tampa", "/#about"],
            ].map(([label, href]) => (
              <a
                key={label}
                onClick={() => setMenuOpen(false)}
                href={href}
                className="flex items-center justify-between border-b border-[#113b3d]/10 py-4 font-bold uppercase tracking-wider"
              >
                {label}
                <Icon name="chevron" className="h-4 w-4" />
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        {selectedCategory === null && (
          <>
            <section className="hero relative flex min-h-[420px] items-end overflow-hidden px-5 pb-8 pt-[6.5rem] text-white sm:px-8 lg:min-h-[460px] lg:px-12 lg:pb-10">
              <div className="absolute inset-0">
                <img src="/images/tampa-waterfront.png" alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,42,44,.78)_0%,rgba(7,37,39,.32)_55%,rgba(4,27,30,.12)_100%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(5,32,34,.68)_0%,transparent_60%,rgba(3,24,26,.35)_100%)]" />
              </div>
              <div className="relative z-10 mx-auto w-full max-w-[1344px]">
                <p className="mb-5 flex items-center gap-3 text-[11px] font-bold tracking-[.24em] text-[#ffd876]">
                  <span className="h-px w-10 bg-[#ffd876]" />
                  DISCOVER TAMPA BAY
                </p>
                <h1 className="max-w-3xl font-display text-[clamp(2.6rem,5vw,4.25rem)] leading-[.85] tracking-[-.04em]">
                  Places to
                  <br />
                  <span className="italic text-[#ffcf63]">go.</span>
                </h1>
                <p className="mt-4 max-w-lg text-sm leading-6 text-white/85 sm:text-base">
                  Find a little inspiration for your next Tampa Bay adventure.
                </p>
                <a
                  href="#categories"
                  className="mt-6 inline-flex items-center gap-3 rounded-xl bg-[#e55e3d] px-6 py-4 text-xs font-bold tracking-[.15em] text-white transition hover:bg-[#c84b2d]"
                >
                  BROWSE CATEGORIES <Icon name="chevron" className="h-4 w-4" />
                </a>
              </div>
            </section>

            <section
              id="categories"
            >
              <div className="mx-auto max-w-[1144px]">
                <div className="max-w-3xl">
                  <p className="eyebrow">FIND YOUR TAMPA</p>
                  <h2 className="mt-5 font-display text-5xl leading-[.95] tracking-[-.03em] sm:text-6xl">
                    What are you
                    <span className="italic text-[#e55e3d]"> in the mood for?</span>
                  </h2>
                </div>

                <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {categories.map((category) => {
                    const cardClassName =
                      "group overflow-hidden rounded-[1.35rem] border border-[#113b3d]/12 bg-white/65 text-left transition duration-300 hover:-translate-y-1 hover:border-[#e55e3d]/50 hover:shadow-[0_18px_40px_rgba(17,59,61,.09)]";
                    const cardContent = (
                      <>
                        <div className="relative h-40 overflow-hidden bg-[#d8dfd9]">
                          <img
                            src={category.image}
                            alt={category.imageAlt}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                          <span className="absolute bottom-2 left-2 rounded-full bg-[#082f31]/85 px-2.5 py-1 text-[9px] font-medium text-white">
                            Photo: {category.credit}
                          </span>
                        </div>
                        <h3 className="px-6 py-5 font-display text-3xl tracking-[-.02em] transition group-hover:text-[#e55e3d]">
                          {category.name}
                        </h3>
                      </>
                    );

                    return (
                      <a
                        key={category.name}
                        href={`/places/${category.name.toLowerCase().replace(/\s+/g, "-")}`}
                        className={`${cardClassName} ${
                          selectedCategory === category.name
                            ? "border-[#e55e3d] bg-white shadow-[0_18px_40px_rgba(17,59,61,.09)]"
                            : ""
                        }`}
                      >
                        {cardContent}
                      </a>
                    );
                  })}
                </div>
              </div>
            </section>
          </>
        )}

        {selectedCategory && (
          <nav
            id="category-details"
            aria-label="Breadcrumb"
            className="mx-auto flex w-full max-w-[3144px] items-center gap-2 px-5 pt-3 text-sm sm:px-18 lg:px-12"
          >
            <a
              href="/places#categories"
              className="text-[#31595a] underline decoration-[#e55e3d]/50 underline-offset-4 hover:text-[#e55e3d]"
            >
              Places to go
            </a>
            <Icon name="chevron" className="h-4 w-4 rotate-180 text-[#31595a]" />
            <span aria-current="page" className="font-semibold text-[#113b3d]">
              {selectedCategory}
            </span>
          </nav>
        )}

        {selectedCategory === "Nature" && (
          <NatureSection selected={selectedCategory === "Nature"} />
        )}

        {selectedCategory === "Restaurants" && (
          <RestaurantsSection />
        )}

        {selectedCategory === "Theme parks" && <ThemeParksSection />}

        {selectedCategory &&
          selectedCategory !== "Nature" &&
          selectedCategory !== "Restaurants" &&
          selectedCategory !== "Theme parks" && (
            <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
              <div className="mx-auto max-w-[3144px] rounded-2xl border border-[#113b3d]/12 bg-white p-8 text-center">
                <h2 className="font-display text-3xl">{selectedCategory}</h2>
                <p className="mt-3 text-sm leading-6 text-[#31595a]">
                  We’re adding Tampa Bay recommendations for this category. Check back soon.
                </p>
              </div>
            </section>
          )}
      </main>

      <footer className="bg-[#082f31] px-5 py-8 text-white sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[3144px] flex-col gap-5 text-[10px] font-semibold tracking-[.12em] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <a href="/" className="font-display text-lg tracking-normal text-white">
            TAMPA BAY · FLORIDA
          </a>
          <p>© 2025 TAMPA BAY VISITOR BUREAU</p>
          <div className="flex gap-6">
            <a href="/#about">CONTACT</a>
            <a href="/#about">ACCESSIBILITY</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
