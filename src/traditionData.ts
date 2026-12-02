// The festivals, traditions and seasons behind /festivals.
//
// Records live in src/resources/traditions.json and src/resources/seasons.json and are validated
// here at module load, the same way the other listings are. Every record names an official source.
// Only facts that rarely change go in: dates that move each year are described ("early February")
// or marked as confirmed for one named year, and the visitor is sent to the organiser's own site.

import traditionData from "./resources/traditions.json";
import seasonData from "./resources/seasons.json";
import imageCreditData from "./resources/traditionImageCredits.json";

export const seasonNames = ["Winter", "Spring", "Summer", "Fall"] as const;
export type SeasonName = (typeof seasonNames)[number];

/** A tradition can belong to one or more seasons, or to the whole year. */
export const traditionSeasons = [...seasonNames, "Year-round"] as const;
export type TraditionSeason = (typeof traditionSeasons)[number];

export const traditionKinds = ["Festival", "Tradition", "Local flavour", "Seasonal wildlife"] as const;
export type TraditionKind = (typeof traditionKinds)[number];

export type Tradition = {
  name: string;
  kind: TraditionKind;
  seasons: TraditionSeason[];
  /** When it happens, in words — a month, a weekend, or one confirmed date range. */
  when: string;
  address: string;
  description: string;
  /** The organiser's or operator's own site, or an official page about it. */
  url: string;
  /** An id in traditionImageCredits.json, or "" when there is no free photo (the card shows a gradient panel). */
  imageCredit: string;
};

/** One photograph, with the details the credits page and the card's badge need. */
export type TraditionImageCredit = {
  src: string;
  alt: string;
  title: string;
  creator: string;
  sourceUrl: string;
  license: string;
  licenseUrl: string;
  /** True when the photo is an example of the subject (a dish, say) rather than the event itself. */
  illustrative?: boolean;
};

export type SeasonGuide = {
  season: SeasonName;
  months: string;
  headline: string;
  summary: string;
  sourceLabel: string;
  sourceUrl: string;
};

const seasonSet = new Set<string>(traditionSeasons);
const kindSet = new Set<string>(traditionKinds);
const seasonNameSet = new Set<string>(seasonNames);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

function isTradition(value: unknown): value is Tradition {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.name === "string" &&
    typeof value.kind === "string" &&
    kindSet.has(value.kind) &&
    Array.isArray(value.seasons) &&
    value.seasons.length > 0 &&
    value.seasons.every((season) => typeof season === "string" && seasonSet.has(season)) &&
    typeof value.when === "string" &&
    typeof value.address === "string" &&
    typeof value.description === "string" &&
    typeof value.url === "string" &&
    value.url.startsWith("https://") &&
    typeof value.imageCredit === "string"
  );
}

function isImageCredit(value: unknown): value is TraditionImageCredit {
  if (!isRecord(value)) {
    return false;
  }

  return ["src", "alt", "title", "creator", "sourceUrl", "license", "licenseUrl"].every(
    (field) => typeof value[field] === "string" && value[field] !== "",
  ) && (value.illustrative === undefined || typeof value.illustrative === "boolean");
}

function isSeasonGuide(value: unknown): value is SeasonGuide {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.season === "string" &&
    seasonNameSet.has(value.season) &&
    typeof value.months === "string" &&
    typeof value.headline === "string" &&
    typeof value.summary === "string" &&
    typeof value.sourceLabel === "string" &&
    typeof value.sourceUrl === "string" &&
    value.sourceUrl.startsWith("https://")
  );
}

export const traditionImageCredits: Record<string, TraditionImageCredit> = {};
for (const [id, credit] of Object.entries(imageCreditData)) {
  if (!isImageCredit(credit)) {
    throw new Error(`Invalid image credit "${id}" in resources/traditionImageCredits.json.`);
  }
  traditionImageCredits[id] = credit;
}

export const traditions: Tradition[] = traditionData.map((tradition, index) => {
  if (!isTradition(tradition)) {
    throw new Error(`Invalid tradition data at index ${index} in resources/traditions.json.`);
  }

  if (tradition.imageCredit && !traditionImageCredits[tradition.imageCredit]) {
    throw new Error(`Unknown imageCredit "${tradition.imageCredit}" at index ${index} in resources/traditions.json.`);
  }

  return tradition;
});

export const seasonGuides: SeasonGuide[] = seasonData.map((guide, index) => {
  if (!isSeasonGuide(guide)) {
    throw new Error(`Invalid season data at index ${index} in resources/seasons.json.`);
  }

  return guide;
});

/** Whether a tradition belongs in a season's list: its own seasons, or the whole year. */
export const happensIn = (tradition: Tradition, season: TraditionSeason) =>
  tradition.seasons.includes(season) || tradition.seasons.includes("Year-round");
