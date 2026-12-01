// The category grid on /places.
//
// Records live in src/resources/placeCategories.json and are validated here at module load. `name`
// is what the grid shows and what /places/<slug> is matched against, so a new category needs a slug
// in `placeCategories` in src/App.tsx as well as a record here.

import placeCategoryData from "./resources/placeCategories.json";

export type PlaceCategory = {
  name: string;
  image: string;
  imageAlt: string;
  /** Creator and licence, as one line, e.g. "Adog · CC BY-SA 4.0". */
  credit: string;
};

function isPlaceCategory(value: unknown): value is PlaceCategory {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const record = value as Record<string, unknown>;

  return (
    typeof record.name === "string" &&
    typeof record.image === "string" &&
    typeof record.imageAlt === "string" &&
    typeof record.credit === "string"
  );
}

export const placeCategories: PlaceCategory[] = placeCategoryData.map((category, index) => {
  if (!isPlaceCategory(category)) {
    throw new Error(`Invalid place category data at index ${index} in resources/placeCategories.json.`);
  }

  return category;
});

/**
 * The categories that have a listings section. The rest (Shopping, Entertainment, Family fun) stay out
 * of the /places grid and the home page's "Places to go" block until they have real listings; add a name
 * here when its section is built.
 */
const listedCategoryNames: ReadonlySet<string> = new Set(["Restaurants", "Theme parks", "Nature", "Hospitality"]);

export const listedPlaceCategories: PlaceCategory[] = placeCategories.filter((category) =>
  listedCategoryNames.has(category.name),
);

/** The /places/<slug> address for a category name. */
export const placeCategorySlug = (name: string) => name.toLowerCase().replace(/\s+/g, "-");
