export type Review = {
  id: string;
  userId: string;
  strainId: string;
  rating: number;
  text: string;
  createdAt: number;
  likes: number;
  comments: number;
};

const now = Date.now();
const hours = (h: number) => now - h * 60 * 60 * 1000;
const days = (d: number) => now - d * 24 * 60 * 60 * 1000;

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    userId: 'u1',
    strainId: 'runtz',
    rating: 5,
    text: "Candy for the face. This batch had the nose of a gumball machine and the kick of a proper hybrid. Evening couch-glue for sure.",
    createdAt: hours(2),
    likes: 247,
    comments: 18,
  },
  {
    id: 'r2',
    userId: 'u2',
    strainId: 'sour-diesel',
    rating: 4.5,
    text: "Still the benchmark. Cracked three emails before I finished the bowl. Fuel-forward and weirdly clarifying.",
    createdAt: hours(4),
    likes: 193,
    comments: 11,
  },
  {
    id: 'r3',
    userId: 'u3',
    strainId: 'granddaddy-purple',
    rating: 4,
    text: 'Bedtime in a jar. The grape is unmistakable but there was a spicy note I haven\'t noticed before — cultivar drift maybe.',
    createdAt: hours(7),
    likes: 156,
    comments: 9,
  },
  {
    id: 'r4',
    userId: 'u4',
    strainId: 'mac-1',
    rating: 5,
    text: "Loudest bag I've opened this year. The sour-orange pop on inhale is unreal. Worth the tier-one price.",
    createdAt: hours(12),
    likes: 412,
    comments: 34,
  },
  {
    id: 'r5',
    userId: 'u5',
    strainId: 'blue-dream',
    rating: 4,
    text: 'Reliable as ever. First strain that ever clicked for me — coming back to it after a year is like re-reading an old journal.',
    createdAt: days(1),
    likes: 89,
    comments: 6,
  },
  {
    id: 'r6',
    userId: 'u6',
    strainId: 'jack-herer',
    rating: 4.5,
    text: 'Wrote 1,200 words on this. Piney, clear, zero paranoia. The workday sativa.',
    createdAt: days(1),
    likes: 201,
    comments: 14,
  },
  {
    id: 'r7',
    userId: 'u1',
    strainId: 'wedding-cake',
    rating: 4,
    text: 'Dessert heavy. Sat down to watch one episode and watched four. Not mad at it.',
    createdAt: days(2),
    likes: 134,
    comments: 7,
  },
  {
    id: 'r8',
    userId: 'u2',
    strainId: 'gelato',
    rating: 5,
    text: 'A masterclass. Creamy citrus on the exhale, euphoric without the edge. The hybrid people judge other hybrids against.',
    createdAt: days(3),
    likes: 289,
    comments: 21,
  },
  {
    id: 'r9',
    userId: 'u3',
    strainId: 'northern-lights',
    rating: 4.5,
    text: "A hug from a blanket you didn't know you owned. Slept 9 hours. Woke up a new woman.",
    createdAt: days(4),
    likes: 178,
    comments: 12,
  },
  {
    id: 'r10',
    userId: 'u4',
    strainId: 'gg4',
    rating: 5,
    text: 'Resin for days. Grinder was glued shut by the end. Heavy hit, warm landing, a classic for a reason.',
    createdAt: days(5),
    likes: 342,
    comments: 28,
  },
  {
    id: 'r11',
    userId: 'u5',
    strainId: 'zkittlez',
    rating: 4,
    text: 'Daytime indica that actually exists. Bright fruit nose, soft landing.',
    createdAt: days(6),
    likes: 72,
    comments: 4,
  },
  {
    id: 'r12',
    userId: 'u6',
    strainId: 'og-kush',
    rating: 5,
    text: "Tastes like the blueprint. Every kush owes this flower a royalty check.",
    createdAt: days(7),
    likes: 401,
    comments: 31,
  },
];

export const getReviewsForStrain = (strainId: string) =>
  MOCK_REVIEWS.filter((r) => r.strainId === strainId).sort((a, b) => b.createdAt - a.createdAt);

export const getReviewsByUser = (userId: string) =>
  MOCK_REVIEWS.filter((r) => r.userId === userId).sort((a, b) => b.createdAt - a.createdAt);
