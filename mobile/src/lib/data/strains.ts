export type StrainType = 'Indica' | 'Sativa' | 'Hybrid';

export type Strain = {
  id: string;
  name: string;
  type: StrainType;
  thc: number;
  cbd: number;
  effects: string[];
  flavors: string[];
  terpenes: string[];
  lineage: string[];
  description: string;
  image: string;
  rating: number;
  reviewCount: number;
  featured?: boolean;
};

export const STRAINS: Strain[] = [
  {
    id: 'blue-dream',
    name: 'Blue Dream',
    type: 'Hybrid',
    thc: 18,
    cbd: 0.2,
    effects: ['Euphoric', 'Creative', 'Relaxed', 'Uplifted'],
    flavors: ['Berry', 'Sweet', 'Herbal'],
    terpenes: ['Myrcene', 'Pinene', 'Caryophyllene'],
    lineage: ['Blueberry', 'Haze'],
    description:
      'A Californian staple that balances full-body relaxation with gentle cerebral invigoration. The sweet berry aroma gives way to a dreamy, functional high beloved by novices and veterans alike.',
    image: 'https://images.unsplash.com/photo-1603909223429-69bb7101f420?w=800',
    rating: 4.3,
    reviewCount: 2847,
    featured: true,
  },
  {
    id: 'og-kush',
    name: 'OG Kush',
    type: 'Hybrid',
    thc: 23,
    cbd: 0.1,
    effects: ['Relaxed', 'Happy', 'Euphoric', 'Sleepy'],
    flavors: ['Earthy', 'Pine', 'Woody'],
    terpenes: ['Myrcene', 'Limonene', 'Caryophyllene'],
    lineage: ['Chemdawg', 'Hindu Kush'],
    description:
      'The cornerstone of West Coast cannabis. Heavy, earthy, and unmistakably pungent — a strain that built an empire on its deep couch-lock and stress-dissolving warmth.',
    image: 'https://images.unsplash.com/photo-1536623975707-c4b3b2af565d?w=800',
    rating: 4.5,
    reviewCount: 3921,
    featured: true,
  },
  {
    id: 'sour-diesel',
    name: 'Sour Diesel',
    type: 'Sativa',
    thc: 20,
    cbd: 0.2,
    effects: ['Energetic', 'Uplifted', 'Creative', 'Happy'],
    flavors: ['Diesel', 'Pungent', 'Citrus'],
    terpenes: ['Caryophyllene', 'Limonene', 'Myrcene'],
    lineage: ['Chemdawg', 'Super Skunk'],
    description:
      'A fast-acting, dreamy sativa with a pungent fuel-forward aroma. An East Coast legend prescribed for productivity, creative flow, and long walks that go somewhere.',
    image: 'https://images.unsplash.com/photo-1585516289956-43c90f5be13f?w=800',
    rating: 4.4,
    reviewCount: 3102,
  },
  {
    id: 'gelato',
    name: 'Gelato',
    type: 'Hybrid',
    thc: 21,
    cbd: 0.1,
    effects: ['Euphoric', 'Relaxed', 'Creative', 'Happy'],
    flavors: ['Sweet', 'Citrus', 'Dessert'],
    terpenes: ['Caryophyllene', 'Limonene', 'Humulene'],
    lineage: ['Sunset Sherbet', 'Thin Mint GSC'],
    description:
      'A dessert strain for grown-ups. Cool cerebral euphoria layered over a warm body buzz, with a flavor profile that tastes like it was engineered in a laboratory of sweetness.',
    image: 'https://images.unsplash.com/photo-1616684085024-dc90bd4c6f25?w=800',
    rating: 4.6,
    reviewCount: 2311,
    featured: true,
  },
  {
    id: 'northern-lights',
    name: 'Northern Lights',
    type: 'Indica',
    thc: 18,
    cbd: 0.1,
    effects: ['Sleepy', 'Relaxed', 'Happy', 'Euphoric'],
    flavors: ['Sweet', 'Pine', 'Earthy'],
    terpenes: ['Myrcene', 'Caryophyllene', 'Pinene'],
    lineage: ['Afghani', 'Thai'],
    description:
      'A classic indica that has been sending people to bed since the 1980s. Glittering crystal buds, a soft pine sweetness, and a profoundly sedating comedown.',
    image: 'https://images.unsplash.com/photo-1625736345822-9bae3f59f2c8?w=800',
    rating: 4.5,
    reviewCount: 2654,
  },
  {
    id: 'wedding-cake',
    name: 'Wedding Cake',
    type: 'Hybrid',
    thc: 24,
    cbd: 0.1,
    effects: ['Relaxed', 'Happy', 'Euphoric', 'Hungry'],
    flavors: ['Vanilla', 'Sweet', 'Pepper'],
    terpenes: ['Limonene', 'Caryophyllene', 'Myrcene'],
    lineage: ['Triangle Kush', 'Animal Mints'],
    description:
      'Rich, tangy, and doughy — like bakery air condensed into resin. Begins with a euphoric headrush and settles into a deep, body-heavy stillness.',
    image: 'https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=800',
    rating: 4.5,
    reviewCount: 1987,
  },
  {
    id: 'granddaddy-purple',
    name: 'Granddaddy Purple',
    type: 'Indica',
    thc: 17,
    cbd: 0.1,
    effects: ['Sleepy', 'Relaxed', 'Happy', 'Hungry'],
    flavors: ['Grape', 'Berry', 'Sweet'],
    terpenes: ['Myrcene', 'Pinene', 'Caryophyllene'],
    lineage: ['Purple Urkle', 'Big Bud'],
    description:
      "The quintessential purple. Grape-soda nose, deep violet leaves, and a heavy 'I'll text you tomorrow' kind of stone.",
    image: 'https://images.unsplash.com/photo-1571166052181-bdb4eec90f6e?w=800',
    rating: 4.4,
    reviewCount: 2174,
  },
  {
    id: 'runtz',
    name: 'Runtz',
    type: 'Hybrid',
    thc: 25,
    cbd: 0.1,
    effects: ['Euphoric', 'Relaxed', 'Happy', 'Uplifted'],
    flavors: ['Candy', 'Fruit', 'Sweet'],
    terpenes: ['Caryophyllene', 'Limonene', 'Linalool'],
    lineage: ['Zkittlez', 'Gelato'],
    description:
      'Candy-coated loud. A modern cult favorite with a sugary tropical nose, instant giggles, and a remarkably balanced body-to-head ratio.',
    image: 'https://images.unsplash.com/photo-1620715828706-b5a71ac35b6c?w=800',
    rating: 4.7,
    reviewCount: 1843,
    featured: true,
  },
  {
    id: 'jack-herer',
    name: 'Jack Herer',
    type: 'Sativa',
    thc: 19,
    cbd: 0.1,
    effects: ['Energetic', 'Creative', 'Focused', 'Uplifted'],
    flavors: ['Pine', 'Earthy', 'Spicy'],
    terpenes: ['Terpinolene', 'Pinene', 'Caryophyllene'],
    lineage: ['Haze', 'Northern Lights', 'Shiva Skunk'],
    description:
      "A legendary workday sativa named after the activist and author of 'The Emperor Wears No Clothes.' Piney, clear-headed, and reliably motivating.",
    image: 'https://images.unsplash.com/photo-1542336391-ae2936d8efe4?w=800',
    rating: 4.3,
    reviewCount: 2011,
  },
  {
    id: 'zkittlez',
    name: 'Zkittlez',
    type: 'Indica',
    thc: 18,
    cbd: 0.2,
    effects: ['Relaxed', 'Happy', 'Euphoric', 'Uplifted'],
    flavors: ['Fruit', 'Tropical', 'Sweet'],
    terpenes: ['Caryophyllene', 'Humulene', 'Linalool'],
    lineage: ['Grape Ape', 'Grapefruit'],
    description:
      "Tastes exactly like its namesake. A low-key indica that eases anxiety without knocking you out — a daytime indica, if such a thing exists.",
    image: 'https://images.unsplash.com/photo-1611425143170-3f4f97c9cdbe?w=800',
    rating: 4.4,
    reviewCount: 1652,
  },
  {
    id: 'pineapple-express',
    name: 'Pineapple Express',
    type: 'Hybrid',
    thc: 19,
    cbd: 0.1,
    effects: ['Happy', 'Uplifted', 'Energetic', 'Creative'],
    flavors: ['Pineapple', 'Tropical', 'Sweet'],
    terpenes: ['Myrcene', 'Caryophyllene', 'Pinene'],
    lineage: ['Trainwreck', 'Hawaiian'],
    description:
      'Hollywood made it famous, but it was a tropical workhorse long before the movie. Bright, fruity, and social.',
    image: 'https://images.unsplash.com/photo-1603566234384-644b5b565ced?w=800',
    rating: 4.2,
    reviewCount: 1988,
  },
  {
    id: 'ice-cream-cake',
    name: 'Ice Cream Cake',
    type: 'Indica',
    thc: 23,
    cbd: 0.1,
    effects: ['Sleepy', 'Relaxed', 'Hungry', 'Happy'],
    flavors: ['Vanilla', 'Sweet', 'Creamy'],
    terpenes: ['Limonene', 'Caryophyllene', 'Linalool'],
    lineage: ['Wedding Cake', 'Gelato #33'],
    description:
      "Dessert strain with a dangerous lean toward the couch. Creamy on the inhale, nighttime on the exhale.",
    image: 'https://images.unsplash.com/photo-1598439210625-5067c578f3f6?w=800',
    rating: 4.5,
    reviewCount: 1427,
  },
  {
    id: 'green-crack',
    name: 'Green Crack',
    type: 'Sativa',
    thc: 17,
    cbd: 0.1,
    effects: ['Energetic', 'Focused', 'Happy', 'Uplifted'],
    flavors: ['Citrus', 'Mango', 'Sweet'],
    terpenes: ['Myrcene', 'Caryophyllene', 'Pinene'],
    lineage: ['Skunk #1'],
    description:
      "Also known as Green Cush. Sharp, tangy, and unapologetically stimulating — a strain for list-making and deep-cleaning Saturday mornings.",
    image: 'https://images.unsplash.com/photo-1598439210625-5067c578f3f6?w=800',
    rating: 4.3,
    reviewCount: 1762,
  },
  {
    id: 'gg4',
    name: 'GG4',
    type: 'Hybrid',
    thc: 25,
    cbd: 0.1,
    effects: ['Relaxed', 'Euphoric', 'Happy', 'Sleepy'],
    flavors: ['Pine', 'Earthy', 'Diesel'],
    terpenes: ['Caryophyllene', 'Limonene', 'Myrcene'],
    lineage: ['Chem Sis', 'Sour Dubb', 'Chocolate Diesel'],
    description:
      "Formerly Gorilla Glue #4. Sticky, resin-soaked, and heavy-hitting — champion of multiple Cannabis Cups and many a couch.",
    image: 'https://images.unsplash.com/photo-1536623975707-c4b3b2af565d?w=800',
    rating: 4.6,
    reviewCount: 2439,
  },
  {
    id: 'purple-haze',
    name: 'Purple Haze',
    type: 'Sativa',
    thc: 17,
    cbd: 0.1,
    effects: ['Creative', 'Euphoric', 'Happy', 'Uplifted'],
    flavors: ['Berry', 'Earthy', 'Sweet'],
    terpenes: ['Terpinolene', 'Myrcene', 'Pinene'],
    lineage: ['Purple Thai', 'Haze'],
    description:
      "Immortalized by Hendrix. A dreamy, psychedelic-leaning sativa with violet undertones and a distinctly retro headspace.",
    image: 'https://images.unsplash.com/photo-1612201142855-7873bc1661b5?w=800',
    rating: 4.2,
    reviewCount: 1543,
  },
  {
    id: 'white-widow',
    name: 'White Widow',
    type: 'Hybrid',
    thc: 19,
    cbd: 0.2,
    effects: ['Euphoric', 'Happy', 'Uplifted', 'Creative'],
    flavors: ['Earthy', 'Woody', 'Pungent'],
    terpenes: ['Myrcene', 'Pinene', 'Caryophyllene'],
    lineage: ['Brazilian Sativa', 'South Indian Indica'],
    description:
      "An Amsterdam coffeeshop icon since the '90s. Crystal-frosted buds, a clear, chatty high, and a reputation that has somehow never faded.",
    image: 'https://images.unsplash.com/photo-1603909223429-69bb7101f420?w=800',
    rating: 4.3,
    reviewCount: 2102,
  },
  {
    id: 'do-si-dos',
    name: 'Do-Si-Dos',
    type: 'Indica',
    thc: 22,
    cbd: 0.1,
    effects: ['Relaxed', 'Sleepy', 'Happy', 'Euphoric'],
    flavors: ['Sweet', 'Earthy', 'Pungent'],
    terpenes: ['Limonene', 'Caryophyllene', 'Linalool'],
    lineage: ['OGKB', 'Face Off OG'],
    description:
      "Deep, cookie-sweet, and heavy on the limbs. A modern-classic indica for when the plan is to do absolutely nothing.",
    image: 'https://images.unsplash.com/photo-1625736345822-9bae3f59f2c8?w=800',
    rating: 4.5,
    reviewCount: 1321,
  },
  {
    id: 'mac-1',
    name: 'MAC 1',
    type: 'Hybrid',
    thc: 20,
    cbd: 0.1,
    effects: ['Euphoric', 'Creative', 'Uplifted', 'Relaxed'],
    flavors: ['Citrus', 'Sour', 'Diesel'],
    terpenes: ['Limonene', 'Caryophyllene', 'Myrcene'],
    lineage: ['Alien Cookies', 'Colombian', 'Starfighter'],
    description:
      "Miracle Alien Cookies — a connoisseur's strain. Balanced, bright, and loud; the kind of flower people nose-close and say 'whoa'.",
    image: 'https://images.unsplash.com/photo-1620715828706-b5a71ac35b6c?w=800',
    rating: 4.7,
    reviewCount: 1156,
  },
];

export const TYPE_COLORS: Record<StrainType, { bg: string; text: string; border: string }> = {
  Indica: { bg: 'rgba(154, 113, 184, 0.15)', text: '#C9A9E8', border: 'rgba(154, 113, 184, 0.4)' },
  Sativa: { bg: 'rgba(212, 165, 116, 0.15)', text: '#E8C89A', border: 'rgba(212, 165, 116, 0.4)' },
  Hybrid: { bg: 'rgba(154, 180, 123, 0.15)', text: '#BED2A4', border: 'rgba(154, 180, 123, 0.4)' },
};

export const getStrainById = (id: string) => STRAINS.find((s) => s.id === id);

export const getFeaturedStrains = () => STRAINS.filter((s) => s.featured);

export const getStrainsByType = (type: StrainType) => STRAINS.filter((s) => s.type === type);
