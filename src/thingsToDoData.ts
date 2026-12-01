// The Things to Do listings: the top ten and the family adventures further around the bay.
//
// The records are data, in src/resources/, and every one of them is validated here at module load,
// the same way restaurants and theme parks are. They live beside the page rather than inside it so
// the search index can read them too.

import attractionData from "./resources/thingsToDo.json";
import familyAdventureData from "./resources/familyAdventures.json";
import { thingsToDoImageCredits, type ThingsToDoImageCreditId } from "./thingsToDoImageCredits";

export type Attraction = {
  title: string;
  category: string;
  description: string;
  highlight: string;
  address: string;
  url: string;
  /** Photo for this attraction, from src/thingsToDoImageCredits.ts. Without one the card shows a gradient panel. */
  imageCredit?: ThingsToDoImageCreditId;
};

function isImageCreditId(value: unknown): value is ThingsToDoImageCreditId {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(thingsToDoImageCredits, value);
}

function isAttraction(value: unknown): value is Attraction {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const record = value as Record<string, unknown>;

  return (
    typeof record.title === "string" &&
    typeof record.category === "string" &&
    typeof record.description === "string" &&
    typeof record.highlight === "string" &&
    typeof record.address === "string" &&
    typeof record.url === "string" &&
    (record.imageCredit === undefined || isImageCreditId(record.imageCredit))
  );
}

function toAttractions(data: unknown[], file: string): Attraction[] {
  return data.map((attraction, index) => {
    if (!isAttraction(attraction)) {
      throw new Error(`Invalid attraction data at index ${index} in resources/${file}.`);
    }

    return attraction;
  });
}

/** The top ten on /things-to-do. */
export const attractions: Attraction[] = toAttractions(attractionData, "thingsToDo.json");

/** "Family fun & adventures", further around the bay. */
export const familyAdventures: Attraction[] = toAttractions(familyAdventureData, "familyAdventures.json");
