import themeParkData from "./resources/themeParks.json";

export const themeParkTypes = ["Theme park", "Water park"] as const;
export type ThemeParkType = (typeof themeParkTypes)[number];

export type ThemePark = {
  name: string;
  city: string;
  type: ThemeParkType;
  address: string;
  description: string;
  url: string;
  image: string;
  imageAlt: string;
  imageSource: string;
  imageCredit: string;
  imageLicense: string;
  licenseUrl: string;
};

const themeParkTypeSet = new Set<string>(themeParkTypes);

function isThemePark(value: unknown): value is ThemePark {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const record = value as Record<string, unknown>;

  return (
    typeof record.name === "string" &&
    typeof record.city === "string" &&
    typeof record.type === "string" &&
    themeParkTypeSet.has(record.type) &&
    typeof record.address === "string" &&
    typeof record.description === "string" &&
    typeof record.url === "string" &&
    typeof record.image === "string" &&
    typeof record.imageAlt === "string" &&
    typeof record.imageSource === "string" &&
    typeof record.imageCredit === "string" &&
    typeof record.imageLicense === "string" &&
    typeof record.licenseUrl === "string"
  );
}

export const themeParks: ThemePark[] = themeParkData.map((park, index) => {
  if (!isThemePark(park)) {
    throw new Error(`Invalid theme park data at index ${index} in resources/themeParks.json.`);
  }

  return park;
});
