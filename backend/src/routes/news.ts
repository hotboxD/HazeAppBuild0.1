import { Hono } from "hono";

const newsRouter = new Hono();

type NewsArticle = {
  id: string;
  title: string;
  description: string;
  source: string;
  category: "Policy" | "Science" | "Industry" | "Culture";
  publishedAt: string;
  image: string;
  url: string;
  readTime: number;
};

const now = Date.now();
const hours = (h: number) => new Date(now - h * 60 * 60 * 1000).toISOString();
const days = (d: number) => new Date(now - d * 24 * 60 * 60 * 1000).toISOString();

const NEWS: NewsArticle[] = [
  {
    id: "n1",
    title: "DEA Proposes Rescheduling Cannabis to Schedule III",
    description:
      "In a landmark shift, the Drug Enforcement Administration has formally proposed moving cannabis from Schedule I to Schedule III under the Controlled Substances Act, citing decades of clinical evidence for medical applications and reduced abuse potential compared to other Schedule I substances.",
    source: "Marijuana Moment",
    category: "Policy",
    publishedAt: hours(2),
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800",
    url: "#",
    readTime: 4,
  },
  {
    id: "n2",
    title: "New Study Links Terpene Profiles to Distinct Therapeutic Effects",
    description:
      "Researchers at Johns Hopkins have published findings suggesting that terpene composition — not just THC percentage — is the primary driver of strain-specific effects. The study tracked 340 participants across 18 months and found myrcene-dominant strains consistently produced sedative outcomes regardless of cannabinoid levels.",
    source: "Cannabis Science Today",
    category: "Science",
    publishedAt: hours(6),
    image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800",
    url: "#",
    readTime: 6,
  },
  {
    id: "n3",
    title: "Legal Cannabis Sales Top $35 Billion Nationwide in 2025",
    description:
      "The legal cannabis industry posted record revenues last year, with California, Colorado, and Illinois leading state markets. Analysts credit increasing consumer education, premiumization of flower products, and the decline of illicit market competition as key growth drivers.",
    source: "MJBizDaily",
    category: "Industry",
    publishedAt: hours(10),
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800",
    url: "#",
    readTime: 3,
  },
  {
    id: "n4",
    title: "Craft Cannabis Farms Rise as Consumers Seek Terroir",
    description:
      "Small-batch cultivators are seeing a surge in demand as consumers increasingly care about origin, growing conditions, and genetic lineage. The 'craft cannabis' movement draws direct comparisons to natural wine and single-origin coffee — audiences who read tasting notes, seek harvests, and pay premiums for provenance.",
    source: "The Leaf",
    category: "Culture",
    publishedAt: hours(14),
    image: "https://images.unsplash.com/photo-1603909223429-69bb7101f420?w=800",
    url: "#",
    readTime: 5,
  },
  {
    id: "n5",
    title: "CBD's Potential in Treating Drug-Resistant Epilepsy Confirmed in Meta-Analysis",
    description:
      "A comprehensive meta-analysis of 27 clinical trials has confirmed that pharmaceutical-grade CBD significantly reduces seizure frequency in patients with Dravet syndrome and Lennox-Gastaut syndrome. The findings reinforce the case for expanded medical research access.",
    source: "The Lancet Neurology",
    category: "Science",
    publishedAt: days(1),
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800",
    url: "#",
    readTime: 7,
  },
  {
    id: "n6",
    title: "Three More States Place Adult-Use Cannabis on November Ballot",
    description:
      "Tennessee, Indiana, and Alabama voters will decide on adult-use legalization measures this November. Polling indicates majority support in Tennessee and Indiana, while Alabama faces a tighter race. If passed, this would bring the total number of fully legal states to 28.",
    source: "NORML",
    category: "Policy",
    publishedAt: days(1),
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800",
    url: "#",
    readTime: 4,
  },
  {
    id: "n7",
    title: "The Rise of High-CBD, Low-THC Varieties Among Wellness Consumers",
    description:
      "Dispensaries report a 40% year-over-year increase in sales of strains with CBD:THC ratios above 2:1. Brands like Harlequin and Charlotte's Web genetics are being crossed with modern cultivars, producing flower with complex terpene profiles but gentler psychoactive effects — appealing to anxious first-timers and daytime users.",
    source: "High Times",
    category: "Industry",
    publishedAt: days(2),
    image: "https://images.unsplash.com/photo-1612201142855-7873bc1661b5?w=800",
    url: "#",
    readTime: 5,
  },
  {
    id: "n8",
    title: "Cannabis Tourism Booms in Colorado, Generating $2B in Economic Activity",
    description:
      "New economic data shows cannabis tourism now accounts for a meaningful share of Colorado's total tourism revenue. 'Bud and Breakfast' experiences, guided grow tours, and pairing events have emerged as a hospitality niche drawing visitors from prohibition states and abroad.",
    source: "Denver Post",
    category: "Culture",
    publishedAt: days(3),
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    url: "#",
    readTime: 4,
  },
  {
    id: "n9",
    title: "Veterans Groups Push for Federal VA Access to Medical Cannabis",
    description:
      "A coalition of veterans organizations is lobbying Congress to allow VA doctors to recommend medical cannabis in states where it is legal. Advocates cite high rates of PTSD and chronic pain among veterans and survey data showing that many are already using cannabis with self-reported success.",
    source: "Military Times",
    category: "Policy",
    publishedAt: days(4),
    image: "https://images.unsplash.com/photo-1504615755583-2916b52192a3?w=800",
    url: "#",
    readTime: 5,
  },
  {
    id: "n10",
    title: "Entourage Effect Finally Gets Peer-Reviewed Evidence in New Trial",
    description:
      "The long-hypothesized entourage effect — the idea that whole-plant cannabis is more therapeutically effective than isolated cannabinoids — has received its strongest clinical evidence yet. A double-blind RCT found full-spectrum extracts outperformed THC isolate for pain management by a statistically significant margin.",
    source: "Journal of Pain Research",
    category: "Science",
    publishedAt: days(5),
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800",
    url: "#",
    readTime: 8,
  },
];

newsRouter.get("/", (c) => {
  const category = c.req.query("category");
  const filtered = category && category !== "All"
    ? NEWS.filter((a) => a.category === category)
    : NEWS;
  return c.json({ data: filtered });
});

newsRouter.get("/:id", (c) => {
  const id = c.req.param("id");
  const article = NEWS.find((a) => a.id === id);
  if (!article) return c.json({ error: { message: "Not found" } }, 404);
  return c.json({ data: article });
});

export { newsRouter };
