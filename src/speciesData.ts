export interface Stage {
  label: string;
  imageUrl: string;
}

export interface Classification {
  kingdom: string;
  phylum: string;
  class: string;
  order: string;
  family: string;
}

export interface Species {
  name: string;
  scientificName: string;
  description: string;
  region: string;
  status: 'Least Concern' | 'Vulnerable' | 'Endangered' | 'Critically Endangered' | 'Extinct';
  type: 'Animal' | 'Plant';
  heroImage: string;
  lifespan: string;
  classification: Classification;
  habitatDescription: string;
  habitatTags: string[];
  storyTitle: string;
  storyContent: string;
  funFacts: string[];
  lifeCycle?: Stage[];
}

export const MONARCH_BUTTERFLY: Species = {
  name: 'Monarch Butterfly',
  scientificName: 'Danaus plexippus',
  type: 'Animal',
  status: 'Endangered',
  region: 'North America',
  description: 'The Monarch butterfly is one of the most recognizable and studied butterflies on the planet. Its orange wings are laced with black lines and bordered with white dots.',
  heroImage: 'https://picsum.photos/seed/monarch/1200/600',
  lifespan: '6-8 Months (Migration generation)',
  classification: {
    kingdom: 'Animalia',
    phylum: 'Arthropoda',
    class: 'Insecta',
    order: 'Lepidoptera',
    family: 'Nymphalidae'
  },
  habitatDescription: 'Monarchs are found across North America, from southern Canada down to Mexico. They thrive in open fields, meadows, and along roadsides—wherever milkweed, their essential host plant, grows in abundance.',
  habitatTags: ['Milkweed Plains', 'Forest Edges', 'Meadows'],
  storyTitle: 'The Great Migration',
  storyContent: 'The Monarch is famous for its massive southward migration from late summer until autumn. It is the only butterfly known to make a two-way migration as birds do. Multiple generations complete the return to the US and Canada.',
  funFacts: [
    'Monarchs can fly at speeds between 5 to 12 miles per hour.',
    'They are poisonous to predators due to chemicals found in milkweed.',
    'The pattern on their wings is like a human fingerprint—no two are exactly alike.',
    'They use a combination of magnetic pull and the sun for navigation.'
  ],
  lifeCycle: [
    { label: 'Stage 1: Egg', imageUrl: 'https://picsum.photos/seed/monarch_egg/400/400' },
    { label: 'Stage 2: Larva', imageUrl: 'https://picsum.photos/seed/monarch_larva/400/400' },
    { label: 'Stage 3: Pupa', imageUrl: 'https://picsum.photos/seed/monarch_pupa/400/400' },
    { label: 'Stage 4: Adult', imageUrl: 'https://picsum.photos/seed/monarch_adult/400/400' }
  ]
};

export const SPECIES_OF_THE_DAY: Species = {
  ...MONARCH_BUTTERFLY,
  name: 'Sumatran Tiger',
  scientificName: 'Panthera tigris sondaica',
  description: 'A dedicated tiger subspecies that inhabits the Indonesian island of Sumatra. Only 400 remain in the wild due to habitat loss and poaching.',
  status: 'Critically Endangered',
  region: 'Indo-Malayan',
  heroImage: 'https://picsum.photos/seed/tiger/1200/600',
  lifespan: '15-20 years',
  classification: {
    kingdom: 'Animalia',
    phylum: 'Chordata',
    class: 'Mammalia',
    order: 'Carnivora',
    family: 'Felidae'
  }
};

export const INITIAL_ARCHIVE: Species[] = [
  MONARCH_BUTTERFLY,
  SPECIES_OF_THE_DAY,
  {
    ...MONARCH_BUTTERFLY,
    name: 'Giant Sequoia',
    scientificName: 'Sequoiadendron giganteum',
    description: 'The world\'s largest single trees by volume, these ancient giants can live for over 3,000 years in the Sierra Nevada mountains.',
    region: 'North America',
    status: 'Endangered',
    type: 'Plant',
    heroImage: 'https://picsum.photos/seed/sequoia/1200/600',
  },
  {
    ...MONARCH_BUTTERFLY,
    name: 'Axolotl',
    scientificName: 'Ambystoma mexicanum',
    description: 'A unique salamander that retains its larval features throughout life. Known for its incredible regenerative abilities.',
    region: 'South America',
    status: 'Critically Endangered',
    type: 'Animal',
    heroImage: 'https://picsum.photos/seed/axolotl/1200/600',
  },
  {
    ...MONARCH_BUTTERFLY,
    name: 'African Elephant',
    scientificName: 'Loxodonta africana',
    description: 'The largest land animal on Earth, possessing high intelligence, complex social structures, and iconic tusks.',
    region: 'Africa',
    status: 'Vulnerable',
    type: 'Animal',
    heroImage: 'https://picsum.photos/seed/elephant/1200/600',
  },
  {
    ...MONARCH_BUTTERFLY,
    name: 'Snow Leopard',
    scientificName: 'Panthera uncia',
    description: 'The "ghost of the mountains" is uniquely adapted to thrive in harsh, freezing, high-altitude environments in Central and South Asia.',
    region: 'Asia',
    status: 'Vulnerable',
    type: 'Animal',
    heroImage: 'https://picsum.photos/seed/snowleopard/1200/600',
  },
  {
    ...MONARCH_BUTTERFLY,
    name: 'Galapagos Tortoise',
    scientificName: 'Chelonoidis niger',
    description: 'Giant tortoises endemic to the Galapagos Islands capable of living over 100 years, playing a key ecological role in seed dispersal.',
    region: 'South America',
    status: 'Vulnerable',
    type: 'Animal',
    heroImage: 'https://picsum.photos/seed/tortoise/1200/600',
  },
  {
    ...MONARCH_BUTTERFLY,
    name: 'Kangaroo',
    scientificName: 'Macropus',
    description: 'A large marsupial naturally endemic to Australia, known for powerful hind legs and a pouch to carry their young.',
    region: 'Oceania',
    status: 'Least Concern',
    type: 'Animal',
    heroImage: 'https://picsum.photos/seed/kangaroo/1200/600',
  }
];

