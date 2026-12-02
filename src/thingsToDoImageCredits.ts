// Photo credits for the Things to Do page.
//
// Every photo is hosted on Wikimedia Commons and used under the licence recorded here.
// `creator` and `license` come from the file's Commons page, which `sourceUrl` links to —
// that page is the authoritative record of the author and the licence terms.
// Keep this file and `src/ThingsToDoPage.tsx` in step: each attraction references an id below.

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`

const CC_BY_SA_4 = "https://creativecommons.org/licenses/by-sa/4.0/";
const CC_BY_SA_3 = "https://creativecommons.org/licenses/by-sa/3.0/";
const CC_BY_SA_2 = "https://creativecommons.org/licenses/by-sa/2.0/";
const CC_BY_3 = "https://creativecommons.org/licenses/by/3.0/";
const CC_BY_2_5 = "https://creativecommons.org/licenses/by/2.5/";
const CC0 = "https://creativecommons.org/publicdomain/zero/1.0/";
const PUBLIC_DOMAIN = "https://creativecommons.org/publicdomain/mark/1.0/";
const FREE_ART_LICENSE = "http://artlibre.org/licence/lal/en";

export type ThingsToDoImageCredit = {
  /** Image URL served from Wikimedia Commons. */
  src: string;
  alt: string;
  /** The file's name on Commons, for the credits list. */
  title: string;
  creator: string;
  sourceUrl: string;
  license: string;
  licenseUrl: string;
  /** True when the photo shows the venue itself rather than something illustrative. */
  isVenuePhoto: boolean;
};

export const thingsToDoImageCredits = {
  buschGardens: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Iron_Gwazi_%2811%29.jpg/960px-Iron_Gwazi_%2811%29.jpg",
    alt: "Iron Gwazi roller coaster at Busch Gardens Tampa Bay",
    title: "Iron Gwazi (11)",
    creator: "Adog",
    sourceUrl: commons("Iron_Gwazi_(11).jpg"),
    license: "CC BY-SA 4.0",
    licenseUrl: CC_BY_SA_4,
    isVenuePhoto: true,
  },
  riverwalk: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Tampa_Riverwalk%2C_Tampa%2C_Florida_April_2024_-_Shade.jpg/960px-Tampa_Riverwalk%2C_Tampa%2C_Florida_April_2024_-_Shade.jpg",
    alt: "Tampa Riverwalk along the downtown waterfront",
    title: "Tampa Riverwalk, Tampa, Florida April 2024 - Shade",
    creator: "Ken Lund",
    sourceUrl: commons("Tampa_Riverwalk,_Tampa,_Florida_April_2024_-_Shade.jpg"),
    license: "CC BY-SA 2.0",
    licenseUrl: CC_BY_SA_2,
    isVenuePhoto: true,
  },
  floridaAquarium: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Large_aquarium_in_the_%22Coral_Reef%22_habitat_in_the_Florida_Aquarium_in_Tampa%2C_Florida%2C_on_13_January_2025_%2801%29.jpg/960px-Large_aquarium_in_the_%22Coral_Reef%22_habitat_in_the_Florida_Aquarium_in_Tampa%2C_Florida%2C_on_13_January_2025_%2801%29.jpg",
    alt: "Visitors watch sharks and reef fish swim past the huge glass wall of the Coral Reef habitat inside The Florida Aquarium",
    title: "Large aquarium in the \"Coral Reef\" habitat in the Florida Aquarium in Tampa, Florida, on 13 January 2025 (01)",
    creator: "MatthewHoobin",
    sourceUrl: commons('Large_aquarium_in_the_%22Coral_Reef%22_habitat_in_the_Florida_Aquarium_in_Tampa,_Florida,_on_13_January_2025_(01).jpg'),
    license: "CC0",
    licenseUrl: CC0,
    isVenuePhoto: true,
  },
  yborCity: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Corner_of_E_7th_Ave_and_N_16th_St_in_downtown_Ybor_City%2C_Tampa%2C_Florida%2C_at_night_on_28_October_2023.jpg/960px-Corner_of_E_7th_Ave_and_N_16th_St_in_downtown_Ybor_City%2C_Tampa%2C_Florida%2C_at_night_on_28_October_2023.jpg",
    alt: "Crowds, neon signs and string lights on a busy night at the corner of 7th Avenue and 16th Street in Ybor City",
    title: "Corner of E 7th Ave and N 16th St in downtown Ybor City, Tampa, Florida, at night on 28 October 2023",
    creator: "MatthewHoobin",
    sourceUrl: commons("Corner_of_E_7th_Ave_and_N_16th_St_in_downtown_Ybor_City,_Tampa,_Florida,_at_night_on_28_October_2023.jpg"),
    license: "CC BY-SA 4.0",
    licenseUrl: CC_BY_SA_4,
    isVenuePhoto: true,
  },
  zooTampa: {
    src: "https://upload.wikimedia.org/wikipedia/commons/7/7f/Lowry_Park_Zoo_Sign_in_Tampa.jpg",
    alt: "Entrance sign at ZooTampa at Lowry Park",
    title: "Lowry Park Zoo Sign in Tampa",
    creator: "TampAGS, for AGS Media",
    sourceUrl: commons("Lowry_Park_Zoo_Sign_in_Tampa.jpg"),
    license: "CC BY-SA 3.0",
    licenseUrl: CC_BY_SA_3,
    isVenuePhoto: true,
  },
  historyCenter: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Tampa_Bay_History_Center.jpg/960px-Tampa_Bay_History_Center.jpg",
    alt: "The Tampa Bay History Center beside the Riverwalk",
    title: "Tampa Bay History Center",
    creator: "Christopher Hollis",
    sourceUrl: commons("Tampa_Bay_History_Center.jpg"),
    license: "Public domain",
    licenseUrl: PUBLIC_DOMAIN,
    isVenuePhoto: true,
  },
  plantMuseum: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Tampa_Bay_Hotel--7022-1.jpg/960px-Tampa_Bay_Hotel--7022-1.jpg",
    alt: "The silver minarets of the former Tampa Bay Hotel, now the Henry B. Plant Museum",
    title: "Tampa Bay Hotel--7022-1",
    creator: "Bbphotos",
    sourceUrl: commons("Tampa_Bay_Hotel--7022-1.jpg"),
    license: "CC BY-SA 4.0",
    licenseUrl: CC_BY_SA_4,
    isVenuePhoto: true,
  },
  bayshore: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Tampa_Bayshore_Blvd_looking_north01.jpg/960px-Tampa_Bayshore_Blvd_looking_north01.jpg",
    alt: "Bayshore Boulevard's waterfront balustrade looking north",
    title: "Tampa Bayshore Blvd looking north01",
    creator: "Ebyabe",
    sourceUrl: commons("Tampa_Bayshore_Blvd_looking_north01.jpg"),
    license: "CC BY 2.5",
    licenseUrl: CC_BY_2_5,
    isVenuePhoto: true,
  },
  museumOfArt: {
    src: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Tampa_Museum_of_Art.jpg",
    alt: "The Tampa Museum of Art building in Curtis Hixon Waterfront Park",
    title: "Tampa Museum of Art",
    creator: "Zeng8r",
    sourceUrl: commons("Tampa_Museum_of_Art.jpg"),
    license: "Free Art License",
    licenseUrl: FREE_ART_LICENSE,
    isVenuePhoto: true,
  },
  adventureIsland: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/US_Navy_100313-N-3271W-074_Chief_Master-at-Arms_Cris_Miller_swims_with_a_young_patron_at_Adventure_Island_waterpark.jpg/960px-US_Navy_100313-N-3271W-074_Chief_Master-at-Arms_Cris_Miller_swims_with_a_young_patron_at_Adventure_Island_waterpark.jpg",
    alt: "Swimmers in the water at Adventure Island water park in Tampa",
    title:
      "US Navy 100313-N-3271W-074 Chief Master-at-Arms Cris Miller swims with a young patron at Adventure Island waterpark",
    creator: "U.S. Navy photo by Senior Chief Mass Communication Specialist Gary Ward",
    sourceUrl: commons(
      "US_Navy_100313-N-3271W-074_Chief_Master-at-Arms_Cris_Miller_swims_with_a_young_patron_at_Adventure_Island_waterpark.jpg",
    ),
    license: "Public domain",
    licenseUrl: PUBLIC_DOMAIN,
    isVenuePhoto: true,
  },
  glazerMuseum: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/FL_Tampa_Glazer_Childrens_Museum01.jpg/960px-FL_Tampa_Glazer_Childrens_Museum01.jpg",
    alt: "The Glazer Children's Museum in downtown Tampa",
    title: "FL Tampa Glazer Childrens Museum01",
    creator: "Ebyabe",
    sourceUrl: commons("FL_Tampa_Glazer_Childrens_Museum01.jpg"),
    license: "CC BY-SA 4.0",
    licenseUrl: CC_BY_SA_4,
    isVenuePhoto: true,
  },
  clearwaterAquarium: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/View_of_Clearwater_Marine_Aquarium_-_panoramio_%281%29.jpg/960px-View_of_Clearwater_Marine_Aquarium_-_panoramio_%281%29.jpg",
    alt: "The waterfront buildings of the Clearwater Marine Aquarium",
    title: "View of Clearwater Marine Aquarium - panoramio (1)",
    creator: "qwesy qwesy",
    sourceUrl: commons("View_of_Clearwater_Marine_Aquarium_-_panoramio_(1).jpg"),
    license: "CC BY 3.0",
    licenseUrl: CC_BY_3,
    isVenuePhoto: true,
  },
  dinosaurWorld: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Dinosaur_World%2C_Plant_City_FL_2016_-_panoramio.jpg/960px-Dinosaur_World%2C_Plant_City_FL_2016_-_panoramio.jpg",
    alt: "Life-size dinosaur models among the trees at Dinosaur World in Plant City",
    title: "Dinosaur World, Plant City FL 2016 - panoramio",
    creator: "Jana Taylor",
    sourceUrl: commons("Dinosaur_World,_Plant_City_FL_2016_-_panoramio.jpg"),
    license: "CC BY-SA 3.0",
    licenseUrl: CC_BY_SA_3,
    isVenuePhoto: true,
  },
  pirateWaterTaxi: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Pirate_Water_Taxi.jpg/960px-Pirate_Water_Taxi.jpg",
    alt: "The yellow Pirate Water Taxi moored on the Hillsborough River in Tampa",
    title: "Pirate Water Taxi",
    creator: "Jackdude101",
    sourceUrl: commons("Pirate_Water_Taxi.jpg"),
    license: "CC BY-SA 4.0",
    licenseUrl: CC_BY_SA_4,
    isVenuePhoto: true,
  },
  hillsboroughRiver: {
    src: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Hillsboro_River.JPG",
    alt: "The Hillsborough River running through cypress woodland",
    title: "Hillsboro River",
    creator: "Mwanner",
    sourceUrl: commons("Hillsboro_River.JPG"),
    license: "CC BY-SA 3.0",
    licenseUrl: CC_BY_SA_3,
    isVenuePhoto: true,
  },
  weedonIsland: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Weedon_Island_preserve_-_panoramio.jpg/960px-Weedon_Island_preserve_-_panoramio.jpg",
    alt: "A boardwalk winding through the mangroves at Weedon Island Preserve",
    title: "Weedon Island preserve - panoramio",
    creator: "jesseasmith",
    sourceUrl: commons("Weedon_Island_preserve_-_panoramio.jpg"),
    license: "CC BY-SA 3.0",
    licenseUrl: CC_BY_SA_3,
    isVenuePhoto: true,
  },
  fortDeSoto: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/La_Plage_%5E1%2C_Fort_De_Soto_Park%2C_Tierra_Verde%2C_Floride._%5E1_beach_-_panoramio.jpg/960px-La_Plage_%5E1%2C_Fort_De_Soto_Park%2C_Tierra_Verde%2C_Floride._%5E1_beach_-_panoramio.jpg",
    alt: "The white sand beach at Fort De Soto Park",
    title: "La Plage ^1, Fort De Soto Park, Tierra Verde, Floride. ^1 beach - panoramio",
    creator: "Richard Mc Neil",
    sourceUrl: commons("La_Plage_^1,_Fort_De_Soto_Park,_Tierra_Verde,_Floride._^1_beach_-_panoramio.jpg"),
    license: "CC BY 3.0",
    licenseUrl: CC_BY_3,
    isVenuePhoto: true,
  },
} as const satisfies Record<string, ThingsToDoImageCredit>;

export type ThingsToDoImageCreditId = keyof typeof thingsToDoImageCredits;

/** Short attribution for the badge on a photo, e.g. "Adog · CC BY-SA 4.0". */
export const creditLabel = (credit: ThingsToDoImageCredit) => `${credit.creator} · ${credit.license}`;
