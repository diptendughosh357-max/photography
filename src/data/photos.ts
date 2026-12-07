import manifest from './image-manifest.json'
import type { GenreSlug } from './genres'

export interface DemoSource {
  kind: 'AI-generated' | 'Pexels'
  credit?: string
  sourceUrl?: string
}

export interface Photo {
  id: string
  src: string
  thumbnail: string
  genre: GenreSlug
  relatedGenres?: GenreSlug[]
  alt: string
  title: string
  caption?: string
  location?: string
  date?: string
  device?: string
  width: number
  height: number
  aspectRatio: string
  displayOrder: number
  featured: boolean
  featuredOrder?: number
  demo: DemoSource
}

type PhotoSeed = Omit<
  Photo,
  'src' | 'thumbnail' | 'width' | 'height' | 'aspectRatio' | 'demo'
>

const seeds: PhotoSeed[] = [
  { id: 'portrait-01', genre: 'portrait', title: 'Looking Beyond', alt: 'Bearded man looking upward in a softly lit close portrait', caption: 'An upward gaze held in soft, directional light.', displayOrder: 1, featured: false },
  { id: 'portrait-02', genre: 'portrait', title: 'Window Thought', alt: 'Woman in a cream sweater gazing through a bright window', caption: 'A quiet expression shaped by window light.', displayOrder: 2, featured: true, featuredOrder: 2 },
  { id: 'portrait-03', genre: 'portrait', title: 'Edge of Light', alt: 'Young man with curly hair lit by hard side light against a wall', caption: 'A study of contrast, contour and stillness.', displayOrder: 3, featured: false },
  { id: 'portrait-04', genre: 'portrait', title: 'In Profile', alt: 'Older man with silver hair and beard shown in side profile', caption: 'Character carried in profile and natural texture.', displayOrder: 4, featured: false },

  { id: 'fashion-01', genre: 'fashion', title: 'Against the Wall', alt: 'Man dressed in black resting one hand on a wall', caption: 'Dark tailoring set against an architectural surface.', displayOrder: 1, featured: false },
  { id: 'fashion-02', genre: 'fashion', title: 'Concrete Tailoring', alt: 'Model in a sculptural black suit standing beside a concrete wall', caption: 'A precise silhouette in dialogue with concrete.', displayOrder: 2, featured: false },
  { id: 'fashion-03', genre: 'fashion', title: 'Ivory in Motion', alt: 'Model in a flowing ivory dress with fabric sweeping through the air', caption: 'Movement extended through layers of ivory fabric.', displayOrder: 3, featured: true, featuredOrder: 3 },
  { id: 'fashion-04', genre: 'fashion', title: 'Long Shadow', alt: 'Model in dark sunglasses and a long coat standing in warm evening light', caption: 'Street style reduced to posture, light and shadow.', displayOrder: 4, featured: false },

  { id: 'product-01', genre: 'product', title: 'Time on Stone', alt: 'Luxury wristwatch arranged on a rough rocky surface with sand', caption: 'A precise object set against an elemental surface.', displayOrder: 1, featured: false },
  { id: 'product-02', genre: 'product', title: 'Amber Glass', alt: 'Unbranded amber perfume bottle standing on dark stone', caption: 'Warm glass and rough stone balanced in a single beam.', displayOrder: 2, featured: false },
  { id: 'product-03', genre: 'product', title: 'Sculpted Step', alt: 'Cream sculptural sneaker isolated in a warm studio spotlight', caption: 'Form and texture isolated in a pool of light.', displayOrder: 3, featured: false },
  { id: 'product-04', genre: 'product', title: 'Vessel & Void', alt: 'Minimal cream ceramic bottle and bowl casting long shadows', caption: 'Simple vessels arranged around negative space.', displayOrder: 4, featured: false },

  { id: 'event-wedding-01', genre: 'event-wedding', title: 'First Dance', alt: 'Newlyweds dancing together in a black and white photograph', caption: 'A shared movement at the centre of a celebration.', displayOrder: 1, featured: false },
  { id: 'event-wedding-02', genre: 'event-wedding', title: 'Between Two', alt: 'Newlywed couple sitting close together in warm evening light', caption: 'A calm exchange away from the noise of the day.', displayOrder: 2, featured: false },
  { id: 'event-wedding-03', genre: 'event-wedding', title: 'The Promise', alt: 'Close view of hands placing a wedding ring on a finger', caption: 'A small gesture carrying the weight of the occasion.', displayOrder: 3, featured: false },
  { id: 'event-wedding-04', genre: 'event-wedding', title: 'Under the Lights', alt: 'Joyful wedding guests dancing beneath warm string lights', caption: 'Movement, laughter and warm light after dusk.', displayOrder: 4, featured: false },

  { id: 'travel-01', genre: 'travel', title: 'River Passage', alt: 'Scenic boat on the Yamuna River in Mathura, India', caption: 'A boat held within the quiet expanse of the river.', location: 'Mathura, India', displayOrder: 1, featured: false },
  { id: 'travel-02', genre: 'travel', title: 'First Light, Still Water', alt: 'Weathered wooden boats on a wide river beside temples at sunrise', caption: 'Wooden boats and temple silhouettes in the first light.', displayOrder: 2, featured: true, featuredOrder: 1 },
  { id: 'travel-03', genre: 'travel', title: 'Around the Bend', alt: 'Mountain road curving through mist beneath snow-covered peaks', caption: 'The road disappears into weather and elevation.', displayOrder: 3, featured: false },
  { id: 'travel-04', genre: 'travel', title: 'Through the Old Lane', alt: 'Lone walker in a narrow ornate sandstone alley', caption: 'Scale and solitude within a carved sandstone passage.', displayOrder: 4, featured: false },

  { id: 'food-01', genre: 'food', title: 'The Plated Hour', alt: 'Chicken dish plated and served in a restaurant', caption: 'A restaurant plate composed in warm, restrained light.', displayOrder: 1, featured: false },
  { id: 'food-02', genre: 'food', title: 'A Table of Colour', alt: 'Overhead arrangement of Indian vegetarian dishes, rice and bread', caption: 'Colour and texture gathered across a shared table.', displayOrder: 2, featured: false },
  { id: 'food-03', genre: 'food', title: 'Daily Bread', alt: 'Rustic loaf of bread torn open on dark linen', caption: 'Crust, crumb and the tactile simplicity of bread.', displayOrder: 3, featured: false },
  { id: 'food-04', genre: 'food', title: 'Garden on a Plate', alt: 'Roasted carrots and herbs carefully arranged on a ceramic plate', caption: 'A precise arrangement grounded by natural colour.', displayOrder: 4, featured: false },

  { id: 'architecture-01', genre: 'architecture', title: 'Mass & Shadow', alt: 'Brutalist concrete volumes casting deep geometric shadows', caption: 'Concrete masses held together by stairs and shadow.', displayOrder: 1, featured: false },
  { id: 'architecture-02', genre: 'architecture', title: 'Ornate Ascending', alt: 'Historic ornate stone facade with curved balconies viewed from below', caption: 'Historic detail read through an upward perspective.', displayOrder: 2, featured: false },
  { id: 'architecture-03', genre: 'architecture', title: 'White Curve', alt: 'Minimal white architectural curves opening towards the sky', caption: 'A continuous curve framing air and open sky.', displayOrder: 3, featured: false },
  { id: 'architecture-04', genre: 'architecture', title: 'Glass Vertical', alt: 'Glass and steel towers converging against a cloudy sky', caption: 'Reflective verticals converging above the street.', displayOrder: 4, featured: false },

  { id: 'landscape-01', genre: 'landscape', title: 'Layers of Dawn', alt: 'Layered mountain ridges rising through mist at sunrise', caption: 'Distant ridges separated by mist and first light.', displayOrder: 1, featured: true, featuredOrder: 5 },
  { id: 'landscape-02', genre: 'landscape', title: 'Restless Coast', alt: 'Waves breaking around dark rocks along a dramatic coastline', caption: 'Water, rock and weather in constant negotiation.', displayOrder: 2, featured: false },
  { id: 'landscape-03', genre: 'landscape', title: 'Before the Rain', alt: 'River valley under heavy monsoon clouds and dark mountains', caption: 'A wide valley held beneath approaching weather.', displayOrder: 3, featured: false },
  { id: 'landscape-04', genre: 'landscape', title: 'Last Light Field', alt: 'Golden grasses beneath a vast dark sky and a narrow band of sunlight', caption: 'A narrow horizon of light above wind-shaped grasses.', displayOrder: 4, featured: false },

  { id: 'documentary-01', genre: 'documentary', title: 'Mending the Net', alt: 'Fishermen repairing nets beside wooden boats', caption: 'Coastal labour observed through practised hands.', displayOrder: 1, featured: false },
  { id: 'documentary-02', genre: 'documentary', title: 'Market Morning', alt: 'Vegetable vendor arranging produce at a market stall', caption: 'The everyday choreography of a neighbourhood market.', displayOrder: 2, featured: false },
  { id: 'documentary-03', genre: 'documentary', title: 'Made by Hand', alt: 'Craftsperson carving wood at a workshop bench', caption: 'Tools, patience and skill concentrated in two hands.', displayOrder: 3, featured: false },
  { id: 'documentary-04', genre: 'documentary', title: 'The Wait', alt: 'Passengers sitting on a railway platform as a train approaches', caption: 'A familiar interval between departure and arrival.', displayOrder: 4, featured: false },

  { id: 'street-01', genre: 'street', title: 'Rain Crossing', alt: 'Person with an umbrella crossing wet pavement reflecting city lights', caption: 'A solitary crossing held in rain and reflected light.', displayOrder: 1, featured: true, featuredOrder: 4 },
  { id: 'street-02', genre: 'street', title: 'Passing Geometry', alt: 'Pedestrians and long shadows crossing sunlit geometric pavement', caption: 'Strangers briefly aligned with their own long shadows.', displayOrder: 2, featured: false },
  { id: 'street-03', genre: 'street', title: 'City in a Lane', alt: 'Crowded narrow old-city lane framed by weathered buildings', caption: 'A dense lane carrying the rhythm of the city.', displayOrder: 3, featured: false },
  { id: 'street-04', genre: 'street', title: 'Next Departure', alt: 'Silhouetted commuter waiting beside a tram in warm backlight', caption: 'A still figure beside the promise of movement.', displayOrder: 4, featured: false },

  { id: 'nature-wildlife-01', genre: 'nature-wildlife', title: 'Open Wing', alt: 'Bird of prey flying with wings spread against a grey sky', caption: 'A wingspan measured against an open sky.', displayOrder: 1, featured: false },
  { id: 'nature-wildlife-02', genre: 'nature-wildlife', title: 'Forest Encounter', alt: 'Antlered deer standing at the edge of a misty forest', caption: 'A brief stillness at the forest edge.', displayOrder: 2, featured: false },
  { id: 'nature-wildlife-03', genre: 'nature-wildlife', title: 'Through the Grass', alt: 'Tiger looking forward while moving through tall grass', caption: 'A direct gaze framed by tall, sunlit grasses.', displayOrder: 3, featured: false },
  { id: 'nature-wildlife-04', genre: 'nature-wildlife', title: 'After the Rain', alt: 'Small green tree frog resting on a wet leaf with water droplets', caption: 'A small presence on a rain-covered leaf.', displayOrder: 4, featured: false },

  { id: 'conceptual-01', genre: 'conceptual', title: 'Fractured Self', alt: 'Person facing their reflection across fragments of a broken mirror', caption: 'Identity divided across a field of reflections.', displayOrder: 1, featured: false },
  { id: 'conceptual-02', genre: 'conceptual', title: 'Held in Air', alt: 'Translucent white fabric with a red centre suspended in darkness', caption: 'An imagined form suspended between fabric and smoke.', displayOrder: 2, featured: false },
  { id: 'conceptual-03', genre: 'conceptual', title: 'The Red Chair', alt: 'Solitary red chair standing in an empty room with a flooded floor', caption: 'One saturated object within an otherwise silent room.', displayOrder: 3, featured: true, featuredOrder: 6 },
  { id: 'conceptual-04', genre: 'conceptual', title: 'Rooted Within', alt: 'Double exposure of a human profile and bare tree branches', caption: 'A human outline inhabited by branches and open sky.', displayOrder: 4, featured: false },

  { id: 'macro-01', genre: 'macro', title: 'Small Worlds', alt: 'Round dew droplets resting along the edge of a green leaf', caption: 'Droplets becoming tiny lenses along a leaf.', displayOrder: 1, featured: true, featuredOrder: 7 },
  { id: 'macro-02', genre: 'macro', title: 'Iridescent Map', alt: 'Detailed iridescent veins and cells of an insect wing', caption: 'An intricate wing read as a map of colour and veins.', displayOrder: 2, featured: false },
  { id: 'macro-03', genre: 'macro', title: 'Flower Refraction', alt: 'Pink flower refracted inside a single hanging water droplet', caption: 'A complete flower inverted inside one drop.', displayOrder: 3, featured: false },
  { id: 'macro-04', genre: 'macro', title: 'Frost Script', alt: 'Delicate branching frost crystals forming on a dark stem', caption: 'Crystals writing delicate patterns across a stem.', displayOrder: 4, featured: false },

  { id: 'night-01', genre: 'night', title: 'City Current', alt: 'Long exposure traffic trails curving through a city skyline at night', caption: 'Traffic rendered as a current through the sleeping city.', displayOrder: 1, featured: true, featuredOrder: 8 },
  { id: 'night-02', genre: 'night', title: 'Above the Peaks', alt: 'Milky Way stretching across the sky above dark mountain peaks', caption: 'A field of stars above the sharp silence of mountains.', displayOrder: 2, featured: false },
  { id: 'night-03', genre: 'night', title: 'One Warm Lantern', alt: 'Rain-wet narrow alley illuminated by one warm lantern at night', caption: 'Warm light finding a path across rain-dark stone.', displayOrder: 3, featured: false },
  { id: 'night-04', genre: 'night', title: 'Moon over Rooftops', alt: 'Full moon and blue clouds above quiet moonlit rooftops', caption: 'Moonlight settling over a village after dark.', displayOrder: 4, featured: false },
]

const stockSources: Record<string, DemoSource> = {
  'portrait-01': { kind: 'Pexels', credit: 'Furkan Salihoğlu', sourceUrl: 'https://www.pexels.com/photo/bearded-man-looking-up-14189656/' },
  'fashion-01': { kind: 'Pexels', credit: 'Gaspar Zaldo', sourceUrl: 'https://www.pexels.com/photo/man-wearing-all-black-resting-his-hand-on-a-wall-23531761/' },
  'product-01': { kind: 'Pexels', credit: 'Sankhadeep Chatterjee', sourceUrl: 'https://www.pexels.com/photo/luxury-watch-on-rocky-surface-with-sand-38990554/' },
  'event-wedding-01': { kind: 'Pexels', credit: 'Mihai', sourceUrl: 'https://www.pexels.com/photo/newlyweds-dancing-in-black-and-white-11516390/' },
  'travel-01': { kind: 'Pexels', credit: 'Roman Saienko', sourceUrl: 'https://www.pexels.com/photo/scenic-boat-on-yamuna-river-in-mathura-india-29676703/' },
  'food-01': { kind: 'Pexels', credit: 'Change C.C', sourceUrl: 'https://www.pexels.com/photo/chicken-served-in-a-restaurant-24186393/' },
}

const dimensions = manifest as Record<string, { width: number; height: number }>

// All photography lives here. Replace a seed and its two WebP files to update every view.
export const photos: Photo[] = seeds.map((seed) => {
  const size = dimensions[seed.id]
  if (!size) throw new Error(`Missing image dimensions for ${seed.id}`)
  return {
    ...seed,
    src: `/images/photos/${seed.id}.webp`,
    thumbnail: `/images/thumbs/${seed.id}.webp`,
    width: size.width,
    height: size.height,
    aspectRatio: `${size.width} / ${size.height}`,
    demo: stockSources[seed.id] ?? { kind: 'AI-generated' },
  }
})

export const getPhoto = (id: string) => photos.find((photo) => photo.id === id)

export const getPhotosForGenre = (genre: GenreSlug) =>
  photos
    .filter((photo) => photo.genre === genre || photo.relatedGenres?.includes(genre))
    .sort((a, b) => a.displayOrder - b.displayOrder)

export const featuredPhotos = photos
  .filter((photo) => photo.featured)
  .sort((a, b) => (a.featuredOrder ?? 0) - (b.featuredOrder ?? 0))
