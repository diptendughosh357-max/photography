export type GenreSlug =
  | 'portrait'
  | 'fashion'
  | 'product'
  | 'event-wedding'
  | 'travel'
  | 'food'
  | 'architecture'
  | 'landscape'
  | 'documentary'
  | 'street'
  | 'nature-wildlife'
  | 'conceptual'
  | 'macro'
  | 'night'

export interface Genre {
  slug: GenreSlug
  title: string
  description: string
  coverId: string
  order: number
}

export const genres: Genre[] = [
  {
    slug: 'portrait',
    title: 'Portrait',
    description: 'Expression, character and the quiet exchange between a person and the camera.',
    coverId: 'portrait-02',
    order: 1,
  },
  {
    slug: 'fashion',
    title: 'Fashion',
    description: 'Silhouette, movement and styling shaped through an editorial point of view.',
    coverId: 'fashion-02',
    order: 2,
  },
  {
    slug: 'product',
    title: 'Product',
    description: 'Material, form and detail brought into focus through deliberate light.',
    coverId: 'product-02',
    order: 3,
  },
  {
    slug: 'event-wedding',
    title: 'Event & Wedding',
    description: 'Unrepeatable gestures, shared celebrations and the atmosphere around them.',
    coverId: 'event-wedding-02',
    order: 4,
  },
  {
    slug: 'travel',
    title: 'Travel',
    description: 'A sense of place found in journeys, thresholds and scenes along the way.',
    coverId: 'travel-02',
    order: 5,
  },
  {
    slug: 'food',
    title: 'Food',
    description: 'Texture, colour and craft composed to make every dish feel tangible.',
    coverId: 'food-02',
    order: 6,
  },
  {
    slug: 'architecture',
    title: 'Architecture',
    description: 'Built spaces considered through geometry, scale, rhythm and shadow.',
    coverId: 'architecture-01',
    order: 7,
  },
  {
    slug: 'landscape',
    title: 'Landscape',
    description: 'Open spaces and changing light, observed with patience and a wide perspective.',
    coverId: 'landscape-01',
    order: 8,
  },
  {
    slug: 'documentary',
    title: 'Documentary',
    description: 'People, work and everyday realities approached as stories worth noticing.',
    coverId: 'documentary-01',
    order: 9,
  },
  {
    slug: 'street',
    title: 'Street',
    description: 'Brief alignments of people, light and movement in public spaces.',
    coverId: 'street-01',
    order: 10,
  },
  {
    slug: 'nature-wildlife',
    title: 'Nature & Wildlife',
    description: 'Living subjects and natural habitats observed with attention and restraint.',
    coverId: 'nature-wildlife-03',
    order: 11,
  },
  {
    slug: 'conceptual',
    title: 'Conceptual',
    description: 'Ideas and inner narratives translated into symbolic visual compositions.',
    coverId: 'conceptual-03',
    order: 12,
  },
  {
    slug: 'macro',
    title: 'Macro',
    description: 'Minute structures and intricate details revealed at an intimate scale.',
    coverId: 'macro-01',
    order: 13,
  },
  {
    slug: 'night',
    title: 'Night',
    description: 'Low light, deep shadows and illuminated scenes after the day recedes.',
    coverId: 'night-02',
    order: 14,
  },
]

export const getGenre = (slug: string | undefined) =>
  genres.find((genre) => genre.slug === slug)

export const getGenreTitle = (slug: GenreSlug) =>
  genres.find((genre) => genre.slug === slug)?.title ?? slug
