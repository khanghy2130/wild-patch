export type AnimalPatch = {
  name: string;
  size: 'SMALL' | 'MEDIUM' | 'BIG';
  shape: 'T' | 'O' | 'I' | 'S' | 'L';
  habitat: 'PLAIN' | 'FOREST' | 'WATER';
  skill: 'REGION' | 'ADJ_P' | 'ADJ_F' | 'ADJ_W';
};

export type Item = {
  name: string;
  habitat: AnimalPatch['habitat'];
  target: AnimalPatch['shape'] | AnimalPatch['size'];
};

export const ANIMAL_PATCHES: AnimalPatch[] = [
  // Plain small
  {
    name: 'Meerkat',
    size: 'SMALL',
    shape: 'I',
    habitat: 'PLAIN',
    skill: 'REGION',
  },

  {
    name: 'Armadillo',
    size: 'SMALL',
    shape: 'O',
    habitat: 'PLAIN',
    skill: 'REGION',
  },

  {
    name: 'Flamingo',
    size: 'SMALL',
    shape: 'T',
    habitat: 'PLAIN',
    skill: 'ADJ_W',
  },

  {
    name: 'Gecko',
    size: 'SMALL',
    shape: 'L',
    habitat: 'PLAIN',
    skill: 'ADJ_F',
  },

  {
    name: 'Hedgehog',
    size: 'SMALL',
    shape: 'S',
    habitat: 'PLAIN',
    skill: 'ADJ_F',
  },

  // Plain medium
  {
    name: 'Zebra',
    size: 'MEDIUM',
    shape: 'S',
    habitat: 'PLAIN',
    skill: 'REGION',
  },

  {
    name: 'Llama',
    size: 'MEDIUM',
    shape: 'L',
    habitat: 'PLAIN',
    skill: 'ADJ_W',
  },

  {
    name: 'Eagle',
    size: 'MEDIUM',
    shape: 'T',
    habitat: 'PLAIN',
    skill: 'REGION',
  },

  {
    name: 'Ostrich',
    size: 'MEDIUM',
    shape: 'I',
    habitat: 'PLAIN',
    skill: 'ADJ_W',
  },

  {
    name: 'Kangaroo',
    size: 'MEDIUM',
    shape: 'O',
    habitat: 'PLAIN',
    skill: 'ADJ_F',
  },

  // Plain big
  {
    name: 'Bison',
    size: 'BIG',
    shape: 'L',
    habitat: 'PLAIN',
    skill: 'REGION',
  },

  {
    name: 'Giraffe',
    size: 'BIG',
    shape: 'I',
    habitat: 'PLAIN',
    skill: 'ADJ_F',
  },

  {
    name: 'Elephant',
    size: 'BIG',
    shape: 'S',
    habitat: 'PLAIN',
    skill: 'ADJ_W',
  },

  {
    name: 'Rhino',
    size: 'BIG',
    shape: 'T',
    habitat: 'PLAIN',
    skill: 'ADJ_F',
  },

  {
    name: 'Hippo',
    size: 'BIG',
    shape: 'O',
    habitat: 'PLAIN',
    skill: 'ADJ_W',
  },

  // Forest small
  {
    name: 'Owl',
    size: 'SMALL',
    shape: 'T',
    habitat: 'FOREST',
    skill: 'REGION',
  },

  {
    name: 'Monkey',
    size: 'SMALL',
    shape: 'L',
    habitat: 'FOREST',
    skill: 'REGION',
  },

  {
    name: 'Fox',
    size: 'SMALL',
    shape: 'S',
    habitat: 'FOREST',
    skill: 'ADJ_P',
  },

  {
    name: 'Raccoon',
    size: 'SMALL',
    shape: 'I',
    habitat: 'FOREST',
    skill: 'ADJ_P',
  },

  {
    name: 'Rabbit',
    size: 'SMALL',
    shape: 'O',
    habitat: 'FOREST',
    skill: 'ADJ_W',
  },

  // Forest medium
  {
    name: 'Wolf',
    size: 'MEDIUM',
    shape: 'T',
    habitat: 'FOREST',
    skill: 'ADJ_P',
  },

  {
    name: 'Deer',
    size: 'MEDIUM',
    shape: 'L',
    habitat: 'FOREST',
    skill: 'ADJ_W',
  },

  {
    name: 'Boar',
    size: 'MEDIUM',
    shape: 'O',
    habitat: 'FOREST',
    skill: 'ADJ_P',
  },

  {
    name: 'Panda',
    size: 'MEDIUM',
    shape: 'I',
    habitat: 'FOREST',
    skill: 'REGION',
  },

  {
    name: 'Python',
    size: 'MEDIUM',
    shape: 'S',
    habitat: 'FOREST',
    skill: 'ADJ_W',
  },

  // Forest big
  {
    name: 'Tiger',
    size: 'BIG',
    shape: 'O',
    habitat: 'FOREST',
    skill: 'REGION',
  },

  {
    name: 'Bear',
    size: 'BIG',
    shape: 'T',
    habitat: 'FOREST',
    skill: 'ADJ_W',
  },

  {
    name: 'Gorilla',
    size: 'BIG',
    shape: 'S',
    habitat: 'FOREST',
    skill: 'REGION',
  },

  {
    name: 'Crocodile',
    size: 'BIG',
    shape: 'I',
    habitat: 'FOREST',
    skill: 'ADJ_W',
  },

  {
    name: 'Moose',
    size: 'BIG',
    shape: 'L',
    habitat: 'FOREST',
    skill: 'ADJ_P',
  },

  // Water small
  {
    name: 'Turtle',
    size: 'SMALL',
    shape: 'O',
    habitat: 'WATER',
    skill: 'ADJ_P',
  },

  {
    name: 'Seahorse',
    size: 'SMALL',
    shape: 'S',
    habitat: 'WATER',
    skill: 'REGION',
  },

  {
    name: 'Starfish',
    size: 'SMALL',
    shape: 'T',
    habitat: 'WATER',
    skill: 'ADJ_P',
  },

  {
    name: 'Jellyfish',
    size: 'SMALL',
    shape: 'I',
    habitat: 'WATER',
    skill: 'ADJ_F',
  },

  {
    name: 'Crab',
    size: 'SMALL',
    shape: 'L',
    habitat: 'WATER',
    skill: 'ADJ_F',
  },

  // Water medium
  {
    name: 'Dolphin',
    size: 'MEDIUM',
    shape: 'L',
    habitat: 'WATER',
    skill: 'REGION',
  },

  {
    name: 'Swordfish',
    size: 'MEDIUM',
    shape: 'I',
    habitat: 'WATER',
    skill: 'ADJ_P',
  },

  {
    name: 'Hammerhead Shark',
    size: 'MEDIUM',
    shape: 'T',
    habitat: 'WATER',
    skill: 'ADJ_F',
  },

  {
    name: 'Manta Ray',
    size: 'MEDIUM',
    shape: 'O',
    habitat: 'WATER',
    skill: 'REGION',
  },

  {
    name: 'Octopus',
    size: 'MEDIUM',
    shape: 'S',
    habitat: 'WATER',
    skill: 'ADJ_P',
  },

  // Water big
  {
    name: 'Orca',
    size: 'BIG',
    shape: 'O',
    habitat: 'WATER',
    skill: 'ADJ_F',
  },

  {
    name: 'Blue Whale',
    size: 'BIG',
    shape: 'I',
    habitat: 'WATER',
    skill: 'REGION',
  },

  {
    name: 'Whale Shark',
    size: 'BIG',
    shape: 'T',
    habitat: 'WATER',
    skill: 'REGION',
  },

  {
    name: 'Sperm Whale',
    size: 'BIG',
    shape: 'S',
    habitat: 'WATER',
    skill: 'ADJ_F',
  },

  {
    name: 'Colossal Squid',
    size: 'BIG',
    shape: 'L',
    habitat: 'WATER',
    skill: 'ADJ_P',
  },
];

export const ITEMS: Item[] = [
  // plain
  {
    name: 'Lavender',
    habitat: 'PLAIN',
    target: 'SMALL',
  },
  {
    name: 'Dandelion',
    habitat: 'PLAIN',
    target: 'MEDIUM',
  },
  {
    name: 'Jasmine',
    habitat: 'PLAIN',
    target: 'BIG',
  },
  {
    name: 'Daisy',
    habitat: 'PLAIN',
    target: 'T',
  },
  {
    name: 'Rose',
    habitat: 'PLAIN',
    target: 'O',
  },
  {
    name: 'Sunflower',
    habitat: 'PLAIN',
    target: 'I',
  },
  {
    name: 'Bluebell',
    habitat: 'PLAIN',
    target: 'S',
  },
  {
    name: 'Dahlia',
    habitat: 'PLAIN',
    target: 'L',
  },

  // forest
  {
    name: 'Grape',
    habitat: 'FOREST',
    target: 'SMALL',
  },
  {
    name: 'Watermelon',
    habitat: 'FOREST',
    target: 'BIG',
  },
  {
    name: 'Apple',
    habitat: 'FOREST',
    target: 'MEDIUM',
  },
  {
    name: 'Strawberry',
    habitat: 'FOREST',
    target: 'T',
  },
  {
    name: 'Banana',
    habitat: 'FOREST',
    target: 'O',
  },
  {
    name: 'Coconut',
    habitat: 'FOREST',
    target: 'I',
  },
  {
    name: 'Mango',
    habitat: 'FOREST',
    target: 'S',
  },
  {
    name: 'Pineapple',
    habitat: 'FOREST',
    target: 'L',
  },

  // water
  {
    name: 'Garlic',
    habitat: 'WATER',
    target: 'SMALL',
  },
  {
    name: 'Corn',
    habitat: 'WATER',
    target: 'MEDIUM',
  },
  {
    name: 'Eggplant',
    habitat: 'WATER',
    target: 'BIG',
  },
  {
    name: 'Broccoli',
    habitat: 'WATER',
    target: 'T',
  },
  {
    name: 'Mushroom',
    habitat: 'WATER',
    target: 'O',
  },
  {
    name: 'Potato',
    habitat: 'WATER',
    target: 'I',
  },
  {
    name: 'Turnip',
    habitat: 'WATER',
    target: 'S',
  },
  {
    name: 'Lettuce',
    habitat: 'WATER',
    target: 'L',
  },
];
