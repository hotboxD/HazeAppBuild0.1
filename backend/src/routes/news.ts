import { Hono } from "hono";

const newsRouter = new Hono();

type NewsArticle = {
  id: string;
  title: string;
  description: string;
  content: string;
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
    content: `In a landmark policy reversal years in the making, the Drug Enforcement Administration has formally proposed moving cannabis from Schedule I to Schedule III under the Controlled Substances Act. The proposal, published in the Federal Register, marks the most significant federal shift in cannabis policy since the plant was first classified as a Schedule I substance — alongside heroin and LSD — in 1970.

The DEA's proposal cites a comprehensive review by the Department of Health and Human Services, which found that cannabis has an accepted medical use in treatment in the United States and that its abuse potential is lower than drugs in Schedule I or II. Schedule III substances, which include ketamine and certain anabolic steroids, are still controlled but face far fewer research and prescribing barriers than those in higher schedules.

Legal experts and cannabis industry analysts say the change would have sweeping implications. Rescheduling would allow cannabis businesses to deduct standard operating expenses under federal tax law — a reform advocates have long sought — and would open the door for VA doctors to discuss cannabis in states where it is legal. It would not, however, federally legalize cannabis for recreational use or automatically clear prior convictions.

The proposal is subject to a public comment period before any final rule takes effect. Congressional Democrats have already indicated plans to introduce complementary legislation, while law enforcement groups have signaled opposition. Industry observers believe a final rule could be published within 12 to 18 months, barring legal challenges, making this the most concrete step toward federal reform since the first state legalizations more than a decade ago.`,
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
    content: `A major new study from Johns Hopkins University School of Medicine is challenging the decades-long industry obsession with THC percentages, presenting compelling evidence that terpene profiles — the aromatic compounds responsible for cannabis's distinctive scents — are a more reliable predictor of a strain's therapeutic effects than cannabinoid potency alone.

The longitudinal study tracked 340 adult cannabis users across 18 months, gathering detailed consumption logs, strain data, and standardized self-reports of physical and psychological effects. Participants used a mobile app to log their sessions, providing researchers with an unusually rich dataset. The key finding: strains dominated by myrcene, a terpene also found in hops and lemongrass, consistently produced sedative, body-heavy effects regardless of whether THC content was 15% or 28%.

Similarly, limonene-dominant strains were associated with elevated mood and reduced anxiety in the majority of participants, while pinene-heavy varieties — common in many sativa-leaning cultivars — correlated with increased alertness and short-term memory retention. The researchers controlled for dosage, consumption method, and prior tolerance, and the terpene associations held across all subgroups.

The implications for how cannabis is marketed and sold are substantial. Dispensary menus that lead with THC percentages may be giving consumers actively misleading guidance about what experience they can expect. Lead researcher Dr. Anisha Patel told reporters the field needs to move toward terpene-forward labeling, similar to how craft brewers now list hop varieties and aroma profiles. Several major multi-state operators have already announced plans to revise their product labeling in response to the study's publication.`,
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
    content: `The legal cannabis industry shattered revenue records in 2025, with total nationwide sales surpassing $35 billion for the first time, according to newly released data compiled from state regulatory agencies and industry research firms. The figure represents a 14% increase over 2024 and cements cannabis as one of the fastest-growing consumer product categories in the country.

California retained its position as the largest single market with approximately $6.2 billion in tracked sales, followed by Colorado and Illinois. However, analysts noted that newer markets in the Mid-Atlantic and Southeast are growing at a significantly faster pace as regulations mature and consumer familiarity increases. New York, which began adult-use sales in late 2023, saw its revenues more than double year-over-year as the number of licensed dispensaries expanded across the state.

Several structural factors drove the growth. Consumer education initiatives by state agencies and retailers appear to have meaningfully reduced stigma among demographics that had previously avoided the legal market. At the same time, premiumization of flower — the shift toward high-quality, small-batch, and certified organic product — pushed average transaction values higher. A growing contingent of consumers is now treating cannabis purchases the way they approach specialty coffee or craft spirits, seeking out provenance, genetics, and third-party lab results.

The illicit market, long the legal industry's most stubborn competitor, is showing signs of contraction in mature states. Law enforcement data in California and Colorado indicate seizures of unlicensed product have declined, while legal operators report less anecdotal price undercutting from gray-market sources. Economists attribute the shift partly to competitive pricing improvements in the legal sector and partly to increased enforcement, though they caution the illicit market remains significant in states with high tax burdens on licensed products.`,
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
    content: `On a sun-drenched hillside in the Emerald Triangle, third-generation farmer Lucia Vargas tends rows of hand-watered cannabis plants in living soil, harvesting twice a year in batches small enough to know by name. A few years ago, her output would have competed — at a steep disadvantage — against industrial greenhouse grows producing standardized product at a fraction of her cost. Today, her entire harvest sells out within days of announcement, at a price point two to three times the dispensary average.

The craft cannabis movement has arrived, and it is reshaping consumer expectations in ways that echo the natural wine and single-origin coffee revolutions before it. Consumers in legal states are increasingly asking not just what strain they are buying, but where it was grown, under what conditions, and by whom. The vocabulary of terroir — the idea that soil composition, climate, altitude, and farmer philosophy imprint themselves on the final product — has migrated from Burgundy to Mendocino.

Small-batch cultivators are capitalizing on this shift by leaning into transparency. Detailed harvest notes, genetic lineage disclosures, and direct-to-consumer channels via licensed delivery are all growing in adoption. Several boutique brands have introduced allocation models borrowed from fine wine, where loyal customers sign up for seasonal drops at a fixed price before harvest is complete. Social media has amplified the storytelling opportunity: farm tours, cultivation diaries, and terpene deep-dives routinely generate engagement that larger commodity brands struggle to match.

The economics remain challenging. Craft producers face the same regulatory overhead as larger competitors without the volume to absorb it. But the data increasingly suggests a durable premium segment is forming at the top of the market — one where brand narrative, cultivation ethics, and sensory complexity command and sustain higher prices, independent of raw potency metrics.`,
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
    content: `A sweeping meta-analysis published in The Lancet Neurology has delivered the most comprehensive clinical confirmation to date that pharmaceutical-grade cannabidiol meaningfully reduces seizure frequency in patients with two of the most severe treatment-resistant epilepsy syndromes. The analysis, which pooled data from 27 randomized controlled trials involving more than 2,400 pediatric and adult patients, found that CBD reduced monthly seizure counts by an average of 39% compared to placebo in subjects with Dravet syndrome, and by 36% in those with Lennox-Gastaut syndrome.

Both conditions are characterized by seizures that begin in early childhood and frequently resist standard antiepileptic drugs. Dravet syndrome alone affects roughly one in every 15,000 children and carries significant risks of sudden unexpected death in epilepsy. Before the FDA approval of Epidiolex — a pharmaceutical CBD formulation derived from cannabis — families of affected children had for years been self-medicating with artisanal CBD oils, often without medical guidance or consistent dosing.

The new meta-analysis goes further than any previous review by standardizing effect size calculations across trials, correcting for placebo response rate variability, and separating results by dosage band. Higher doses of CBD (20mg/kg/day) produced meaningfully better seizure control than lower doses with acceptable tolerability, a finding that could influence prescribing guidelines. Elevated liver enzymes were noted as the most common adverse effect, occurring more frequently when CBD was co-administered with valproate.

Neurologists and patient advocates welcomed the publication as a crucial step toward expanding access. In the United States, Epidiolex is the only cannabis-derived drug with full FDA approval, and many insurers continue to limit reimbursement despite its Schedule V classification. Advocates argue the meta-analysis now provides the evidentiary backbone needed to push payers and regulators toward broader coverage, and to open the door for funded research into CBD's potential in other refractory epilepsy subtypes.`,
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
    content: `Voters in three additional states — Tennessee, Indiana, and Alabama — will weigh in on adult-use cannabis legalization this November, following successful ballot initiative drives that gathered the required signatures to qualify for the general election. The developments represent the latest chapter in a state-by-state legalization wave that has steadily advanced despite the absence of federal action.

In Tennessee and Indiana, recent polling from independent research firms shows majority support among likely voters, with approval ratings of 54% and 52% respectively. Both campaigns have been careful to emphasize public safety messaging, economic benefits, and the regulatory frameworks that have proven effective in neighboring legal states. Tennessee's initiative includes provisions for automatic expungement of prior cannabis convictions — a feature that advocacy groups say has broadened the coalition of supporters beyond traditional cannabis-friendly demographics.

Alabama's path is steeper. The state has a more conservative electorate on drug policy matters, and current polling shows the initiative in a statistical dead heat at 49% support. Campaign organizers are concentrating resources on rural counties where economic arguments — particularly around tax revenue earmarked for rural infrastructure — appear to resonate most strongly. Opponents, backed in part by law enforcement associations, are running a counter-campaign emphasizing addiction risks and youth access concerns.

If all three measures pass, the number of states with fully legal adult-use cannabis programs would rise to 28, meaning more than half of all U.S. states would permit recreational cannabis for adults. Policy analysts note that this threshold has long been considered a tipping point that would significantly increase pressure on Congress to address the federal-state legal conflict, particularly around banking access and interstate commerce for cannabis businesses.`,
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
    content: `Walk into almost any licensed dispensary today and you will find a section that would have been nearly nonexistent five years ago: a curated display of high-CBD, low-THC flower, often merchandised next to wellness-oriented products like tinctures, topicals, and functional beverages. According to sales data aggregated from dispensary point-of-sale platforms, products with CBD:THC ratios above 2:1 saw a 40% year-over-year increase in unit volume — the fastest-growing segment in the adult-use flower category.

The trend is being driven in significant part by consumer segments that cannabis retailers have long struggled to capture: people with anxiety who want the therapeutic benefits of cannabis without the risk of a high that tips into paranoia, daytime users who cannot afford impairment, and older adults managing pain or sleep issues who are cautious about psychoactivity. For these consumers, the traditional dispensary menu — dominated by products competing on THC percentage — has historically felt alienating or irrelevant.

Breeders have responded with a wave of high-CBD genetics crosses. Legacy cultivars like Harlequin, a sativa-dominant variety renowned for its consistent 5:2 CBD:THC ratio, and Charlotte's Web, originally developed for childhood epilepsy treatment, are being backcrossed with modern high-terpene cultivars. The resulting genetics maintain the gentle effect profile of their CBD-dominant parents while expressing far richer aromatic complexity — addressing a longstanding criticism that high-CBD flower was often flat-tasting and uninteresting.

Retailers are also evolving their staff training and floor layout strategies to better serve this segment. Budtenders at several chains told industry publications that customers seeking high-CBD products ask more questions, spend more time reading lab panels, and tend to become highly loyal once they find a product that works for them. Brands that can communicate the nuance of CBD:THC ratios and terpene interactions clearly are finding a durable competitive advantage in a market increasingly crowded with commodity flower.`,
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
    content: `Colorado's cannabis industry has given rise to a tourism economy that even the state's most optimistic early legalization advocates did not fully anticipate. A new economic impact study commissioned by the Colorado Office of Economic Development and International Trade estimates that cannabis-motivated travel — trips where legal cannabis access was a primary or significant factor in destination choice — generated approximately $2 billion in total economic activity in the state last year, accounting for direct spending, lodging, hospitality, and ancillary services.

The data captures a hospitality niche that has grown more sophisticated with each passing year. What began as visitors simply wanting to legally purchase cannabis at a Denver dispensary has evolved into a full experiential economy. Licensed "Bud and Breakfast" accommodations — bed-and-breakfast style properties with dedicated consumption spaces and cannabis-pairing menus — have proliferated across mountain towns and urban neighborhoods alike. Several have been recognized in national travel publications alongside more conventional hospitality offerings.

Guided grow facility tours have emerged as another high-demand experience. State regulations permit licensed cultivators to offer ticketed tours of their facilities, and several large producers near Denver and in the San Luis Valley have built visitor centers capable of hosting hundreds of guests per day. The tours pair horticultural education with sensory experiences — terpene stations, live rosin demonstrations, and Q&A sessions with master growers — and routinely sell out weeks in advance during peak season.

The economic multiplier effects extend well beyond the cannabis industry itself. Cannabis tourists spend heavily on accommodation, dining, outdoor recreation, and cultural experiences, often building itineraries around legal cannabis access that would otherwise have been spent in competing destinations. Colorado's tourism board has begun formally incorporating cannabis as a highlighted destination asset in some of its out-of-state advertising, a move that would have been unthinkable a decade ago.`,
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
    content: `A broad coalition of veterans service organizations, including groups representing more than four million veterans nationwide, has launched a coordinated federal lobbying campaign calling on Congress to pass legislation allowing VA physicians to recommend medical cannabis to patients in states where it is legally available. The campaign, which includes both congressional testimony and targeted advertising in key districts, represents the most organized push to date for what advocates are framing as a veteran healthcare equity issue.

The underlying data driving the campaign is striking. An anonymous survey of veterans conducted by one of the coalition's member organizations found that 22% of respondents reported currently using cannabis to manage PTSD symptoms, chronic pain, or both — the majority of them doing so without any guidance from a VA provider. Under current federal law, VA clinicians are prohibited from recommending cannabis to their patients even in states with robust medical cannabis programs, creating a situation where veterans must choose between being honest with their doctor or accessing a treatment they have found effective.

The human cost of this policy gap is documented in the testimonies advocates are bringing to Capitol Hill. Veterans describe self-experimenting with products and dosages without clinical oversight, some of them making the switch from opioid regimens in ways that may have saved their lives but that their VA records cannot reflect. Others have been threatened with loss of VA benefits for disclosing cannabis use, creating a chilling effect that erodes the patient-provider relationship.

Legislative momentum is building in both chambers. The Veterans Cannabis Use for Safe Healing Act, which would specifically authorize VA doctors to provide recommendations and engage in open conversations about cannabis, has gained co-sponsors across party lines — a reflection of cannabis's unusual political profile as an issue with genuine bipartisan appeal, particularly when framed around veterans' welfare. Senate Veterans' Affairs Committee staff have indicated that a markup hearing is likely before the end of the current congressional session.`,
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
    content: `The entourage effect — the hypothesis that the full ensemble of cannabinoids, terpenes, and flavonoids in cannabis works synergistically to produce therapeutic outcomes greater than any single isolated compound — has occupied a contested space in cannabis science for decades. Widely accepted by clinicians who observe it in practice and enthusiastically endorsed by plant-medicine advocates, it has nonetheless lacked the rigorous clinical trial evidence that peer reviewers and regulatory agencies require. A new paper in the Journal of Pain Research may finally change that.

The study was a randomized, double-blind, placebo-controlled crossover trial enrolling 186 adults with diagnosed chronic neuropathic pain. Participants received either a full-spectrum whole-plant extract standardized to a fixed THC dose, a THC isolate at the same dose, a CBD-dominant full-spectrum extract, or placebo across four treatment periods separated by washout intervals. Pain scores, functional assessments, and quality-of-life measures were collected at multiple time points using validated instruments.

The headline finding: the full-spectrum THC extract outperformed THC isolate on the primary endpoint — a 30% reduction in pain intensity — by a statistically and clinically significant margin. Forty-seven percent of participants in the full-spectrum arm achieved the primary endpoint compared to 31% in the isolate arm. Sleep quality and anxiety secondary endpoints also favored the full-spectrum formulation, while adverse event profiles were broadly comparable between the two active groups.

Researchers were careful to note that the trial cannot determine which specific non-THC compounds drove the enhanced effect — a question they plan to pursue in follow-on mechanistic studies. Nor does a single trial, however well-designed, constitute definitive proof of a complex biological phenomenon. But for clinicians who have long counseled patients toward whole-plant products on experiential grounds, the study provides the first solid scaffold of controlled evidence. It also strengthens the scientific case for prioritizing full-spectrum formulations in future cannabis pharmaceutical development.`,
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
