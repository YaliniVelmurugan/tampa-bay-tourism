// The hotel listings behind /places/hospitality.
//
// Records live in src/resources/hotels.json and are validated here at module load, the same way
// restaurants, theme parks and nature places are. Listings carry only facts that rarely change —
// no prices, star ratings or amenity lists — and send visitors to each hotel's own site to book.

import hotelData from "./resources/hotels.json";
import { neighborhoodAreas, type NeighborhoodArea } from "./restaurantData";

export const stayTypes = ["Hotel", "Resort", "Boutique hotel", "Historic hotel"] as const;
export type StayType = (typeof stayTypes)[number];

export type Hotel = {
  name: string;
  type: StayType;
  area: NeighborhoodArea;
  /** The short local name shown on the card, e.g. "Ybor City" or "Clearwater Beach". */
  neighborhood: string;
  address: string;
  description: string;
  /** The hotel's own website, never a booking aggregator. */
  url: string;
  /** All six image fields are empty when no freely licensed photo of the hotel exists. */
  image: string;
  imageAlt: string;
  /** The photo's own page, which is the authoritative record of its author and licence. */
  imageSource: string;
  imageCredit: string;
  imageLicense: string;
  licenseUrl: string;
  /** True when the photo shows a similar hotel rather than this one; the card says so. */
  illustrative?: boolean;
};

const stayTypeSet = new Set<string>(stayTypes);
const neighborhoodAreaSet = new Set<string>(neighborhoodAreas);
const imageFields = ["image", "imageAlt", "imageSource", "imageCredit", "imageLicense", "licenseUrl"] as const;

function isHotel(value: unknown): value is Hotel {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const record = value as Record<string, unknown>;
  const imageValues = imageFields.map((field) => record[field]);
  const imagesAreStrings = imageValues.every((field) => typeof field === "string");
  // A photo is shown with its full credit or not at all: either every image field is set or none is.
  const imageIsComplete =
    imageValues.every((field) => field !== "") || imageValues.every((field) => field === "");

  return (
    typeof record.name === "string" &&
    typeof record.type === "string" &&
    stayTypeSet.has(record.type) &&
    typeof record.area === "string" &&
    neighborhoodAreaSet.has(record.area) &&
    typeof record.neighborhood === "string" &&
    typeof record.address === "string" &&
    typeof record.description === "string" &&
    typeof record.url === "string" &&
    imagesAreStrings &&
    imageIsComplete &&
    (record.illustrative === undefined ||
      (typeof record.illustrative === "boolean" && (!record.illustrative || record.image !== "")))
  );
}

export const hotels: Hotel[] = hotelData.map((hotel, index) => {
  if (!isHotel(hotel)) {
    throw new Error(`Invalid hotel data at index ${index} in resources/hotels.json.`);
  }

  return hotel;
});

/** The areas that at least one hotel is in, in the site's usual area order — the Area filter's options. */
export const hotelAreas: NeighborhoodArea[] = neighborhoodAreas.filter((area) =>
  hotels.some((hotel) => hotel.area === area),
);
