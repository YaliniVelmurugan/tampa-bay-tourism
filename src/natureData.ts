// The nature listings behind /places/nature.
//
// Records live in src/resources/nature.json and are validated here at module load, the same way
// restaurants and theme parks are.

import natureData from "./resources/nature.json";

export type NaturePlace = {
  name: string;
  address: string;
  description: string;
  image: string;
  imageAlt: string;
  /** The photo's own page, which is the authoritative record of its author and licence. */
  imageSource: string;
  imageCredit: string;
  imageLicense: string;
  licenseUrl: string;
};

function isNaturePlace(value: unknown): value is NaturePlace {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const record = value as Record<string, unknown>;

  return (
    typeof record.name === "string" &&
    typeof record.address === "string" &&
    typeof record.description === "string" &&
    typeof record.image === "string" &&
    typeof record.imageAlt === "string" &&
    typeof record.imageSource === "string" &&
    typeof record.imageCredit === "string" &&
    typeof record.imageLicense === "string" &&
    typeof record.licenseUrl === "string"
  );
}

export const naturePlaces: NaturePlace[] = natureData.map((place, index) => {
  if (!isNaturePlace(place)) {
    throw new Error(`Invalid nature place data at index ${index} in resources/nature.json.`);
  }

  return place;
});
