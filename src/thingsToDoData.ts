// The Things to Do listings: the top ten and the family adventures further around the bay.
//
// They live beside the page rather than inside it so the search index can read them too.

import { type ThingsToDoImageCreditId } from "./thingsToDoImageCredits";

export type Attraction = {
  title: string
  category: string
  description: string
  highlight: string
  address: string
  url: string
  /** Photo for this attraction, from src/thingsToDoImageCredits.ts. Without one the card shows a gradient panel. */
  imageCredit?: ThingsToDoImageCreditId
}


export const attractions: Attraction[] = [
  {
    title: 'Busch Gardens Tampa Bay',
    category: 'THRILLS',
    description: 'Record-setting roller coasters share the park with African-themed animal habitats, live shows, and seasonal festivals.',
    highlight: 'Ride Iron Gwazi, one of the tallest hybrid coasters in North America.',
    address: '10165 N McKinley Dr, Tampa, FL 33612',
    url: 'https://buschgardens.com/tampa/',
    imageCredit: 'buschGardens',
  },
  {
    title: 'Tampa Riverwalk',
    category: 'ON THE WATER',
    description: 'A 2.6-mile waterfront path along the Hillsborough River linking parks, museums, restaurants, and downtown hotels.',
    highlight: 'Rent a bike or hop on the Pirate Water Taxi between stops.',
    address: 'Tampa Riverwalk, Tampa, FL 33602',
    url: 'https://thetampariverwalk.com/',
    imageCredit: 'riverwalk',
  },
  {
    title: 'The Florida Aquarium',
    category: 'WILD ENCOUNTERS',
    description: 'Walk through a coral reef, meet sea turtles and penguins, and splash in the outdoor water play zone.',
    highlight: 'Look for the glass-domed lobby on the Channelside waterfront.',
    address: '701 Channelside Dr, Tampa, FL 33602',
    url: 'https://www.flaquarium.org/',
    imageCredit: 'floridaAquarium',
  },
  {
    title: 'Ybor City',
    category: 'LOCAL FLAVOR',
    description: 'Tampa’s historic cigar district, with brick streets, hand-rolled cigars, Cuban sandwiches, and lively nightlife.',
    highlight: 'Dine at the Columbia Restaurant, open since 1905.',
    address: 'E 7th Ave, Ybor City, Tampa, FL 33605',
    url: 'https://ybor.org/',
    imageCredit: 'yborCity',
  },
  {
    title: 'ZooTampa at Lowry Park',
    category: 'FAMILY FUN',
    description: 'A lush zoo with Florida wildlife, African savanna animals, and a critical care center for injured manatees.',
    highlight: 'Watch manatees up close at the David A. Straz Jr. Manatee Critical Care Center.',
    address: '1101 W Sligh Ave, Tampa, FL 33604',
    url: 'https://zootampa.org/',
    imageCredit: 'zooTampa',
  },
  {
    title: 'Tampa Bay History Center',
    category: 'CULTURE',
    description: 'Twelve thousand years of Florida history, from native peoples and Spanish explorers to cigar makers and pirates.',
    highlight: 'Don’t miss the Treasure Seekers pirate exhibit.',
    address: '801 Water St, Tampa, FL 33602',
    url: 'https://tampabayhistorycenter.org/',
    imageCredit: 'historyCenter',
  },
  {
    title: 'Henry B. Plant Museum',
    category: 'CULTURE',
    description: 'Tour the lavish 1891 Tampa Bay Hotel, crowned by silver minarets on the University of Tampa campus.',
    highlight: 'Visit in December for the Victorian Christmas Stroll.',
    address: '401 W Kennedy Blvd, Tampa, FL 33606',
    url: 'https://www.plantmuseum.com/',
    imageCredit: 'plantMuseum',
  },
  {
    title: 'Bayshore Boulevard',
    category: 'OUTDOORS',
    description: 'One of the longest continuous sidewalks in the world, tracing Hillsborough Bay past historic South Tampa homes.',
    highlight: 'Go at sunset for a walk, run, or bike ride with bay views.',
    address: 'Bayshore Blvd, Tampa, FL 33606',
    url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Bayshore Blvd, Tampa, FL 33606')}`,
    imageCredit: 'bayshore',
  },
  {
    title: 'Tampa Museum of Art',
    category: 'ARTS',
    description: 'Modern and contemporary art alongside Greek and Roman antiquities, set in Curtis Hixon Waterfront Park.',
    highlight: 'After dark, the building’s facade glows with an LED light installation.',
    address: '120 W Gasparilla Plaza, Tampa, FL 33602',
    url: 'https://tampamuseum.org/',
    imageCredit: 'museumOfArt',
  },
  {
    title: 'Armature Works',
    category: 'FOOD & DRINK',
    description: 'A restored 1910 streetcar warehouse turned food hall, with local restaurants, rooftop bars, and riverfront lawns.',
    highlight: 'Grab a bite at Heights Public Market and picnic by the river.',
    address: '1910 N Ola Ave, Tampa, FL 33602',
    url: 'https://armatureworks.com/',
  },
]

export const familyAdventures: Attraction[] = [
  {
    title: 'Adventure Island',
    category: 'WATER PARK',
    description: 'Tampa’s water park, with towering slides, a wave pool, a lazy river, and splash zones for little ones.',
    highlight: 'Open seasonally. Check the calendar before you go.',
    address: '10001 N McKinley Dr, Tampa, FL 33612',
    url: 'https://adventureisland.com/',
    imageCredit: 'adventureIsland',
  },
  {
    title: 'Glazer Children’s Museum',
    category: 'LITTLE EXPLORERS',
    description: 'Hands-on play spaces where kids can captain a ship, fight fires, and run their own tiny town.',
    highlight: 'Pair it with a picnic in Curtis Hixon Waterfront Park next door.',
    address: '110 W Gasparilla Plaza, Tampa, FL 33602',
    url: 'https://glazermuseum.org/',
    imageCredit: 'glazerMuseum',
  },
  {
    title: 'Clearwater Marine Aquarium',
    category: 'WILD ENCOUNTERS',
    description: 'A working marine rescue center caring for dolphins, sea turtles, otters, and other rescued sea life.',
    highlight: 'Add a boat trip from the aquarium to spot wild dolphins in the bay.',
    address: '249 Windward Passage, Clearwater, FL 33767',
    url: 'https://www.cmaquarium.org/',
    imageCredit: 'clearwaterAquarium',
  },
  {
    title: 'Dinosaur World',
    category: 'FAMILY FUN',
    description: 'Wander a shady trail lined with life-size dinosaur models, then dig for fossils and explore the museum.',
    highlight: 'Kids love the fossil dig and the dino-themed playground.',
    address: '5145 Harvey Tew Rd, Plant City, FL 33565',
    url: 'https://dinosaurworld.com/florida/',
    imageCredit: 'dinosaurWorld',
  },
  {
    title: 'Pirate Water Taxi',
    category: 'ON THE WATER',
    description: 'Hop aboard a pirate-themed boat that cruises the Hillsborough River between stops along the Riverwalk.',
    highlight: 'Buy a day pass and use it to hop between museums, parks, and restaurants.',
    address: 'Tampa Riverwalk, Tampa, FL 33602',
    url: 'https://piratewatertaxi.com/',
    imageCredit: 'pirateWaterTaxi',
  },
  {
    title: 'Hillsborough River State Park',
    category: 'ADVENTURE',
    description: 'Paddle a canoe or kayak, hike shaded trails, and see rare Class II rapids, all a short drive from downtown.',
    highlight: 'Rent a canoe at the park and look out for turtles and alligators.',
    address: '15402 US-301 N, Thonotosassa, FL 33592',
    url: 'https://www.floridastateparks.org/parks-and-trails/hillsborough-river-state-park',
    imageCredit: 'hillsboroughRiver',
  },
  {
    title: 'Weedon Island Preserve',
    category: 'ADVENTURE',
    description: 'Kayak through mangrove tunnels on a marked paddling trail, or walk the boardwalks and observation tower.',
    highlight: 'Go early for calm water and the best chance to see wading birds.',
    address: '1800 Weedon Dr NE, St. Petersburg, FL 33702',
    url: 'https://weedonislandpreserve.org/',
    imageCredit: 'weedonIsland',
  },
  {
    title: 'Fort De Soto Park',
    category: 'BEACHES',
    description: 'White-sand beaches, a historic fort to explore, bike paths, fishing piers, and kayak trails.',
    highlight: 'Bring the dog: the park has its own dog beach.',
    address: '3500 Pinellas Bayway S, Tierra Verde, FL 33715',
    url: 'https://www.pinellascounty.org/park/05_ft_desoto.htm',
    imageCredit: 'fortDeSoto',
  },
  {
    title: 'TreeUmph! Adventure Course',
    category: 'THRILLS',
    description: 'Zip lines, rope bridges, and treetop obstacle courses for climbers of all ages and skill levels.',
    highlight: 'Younger kids can try the lower junior courses.',
    address: '21805 FL-70, Bradenton, FL 34202',
    url: 'https://treeumph.com/',
  },
]
