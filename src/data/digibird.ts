import { mediaUrl } from "@/lib/media";

export interface NavItem {
  label: string;
  href: string;
}

export interface ProjectGalleryFrame {
  image: string;
  video?: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  categories?: string[];
  featuredOnHome?: boolean;
  tags: string[];
  image: string;
  video?: string;
  year: string;
  clientType: string;
  summary: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  metrics: { label: string; value: string }[];
  galleryCaption: string;
  gallery: ProjectGalleryFrame[];
}

export interface FieldVideoItem {
  label: string;
  src: string;
  poster: string;
}

export interface FieldItem {
  index: string;
  name: string;
  description: string;
  slug: string;
  sampleClients: string;
  focus: string;
  previewImage: string;
  previewVideo?: string;
  videos: FieldVideoItem[];
  featuredProjectSlug: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  image: string;
  video?: string;
  clientLabel?: string;
  loopCaption: string;
  timeline: string;
  overview: string;
}

export interface ImpactStat {
  value: number;
  suffix: string;
  label: string;
}

export interface RuleItem {
  index: string;
  title: string;
  description: string;
}

export const SITE_META = {
  brand: "digibird.in",
  domain: "digibird.in",
  tagline: "/ Social Media, Shoots & Design Agency",
  email: "marketing@digibird.in",
  phones: ["+91 94087 27957", "+91 83201 33277"],
  copyright: "© 2026 Digibird.in. All rights reserved.",
  location: "Ahmedabad & Mumbai · Serving brands across India",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Agency", href: "/agency" },
];

export const CLIENT_MARQUEE_LOGOS = [
  { name: "STOGUS COFFEE", style: "wide" as const },
  { name: "SPYRAN MASALA", style: "wide" as const },
  { name: "RAAMAH GROUP", style: "sharp" as const },
  { name: "ANMOL CONSTRUCTION", style: "sharp" as const },
  { name: "BASALT PARADISE", style: "wide" as const },
  { name: "PARTH INSTITUTE", style: "wide" as const },
];

const RAW_FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "stogus-coffee",
    slug: "stogus-coffee",
    title: "STOGUS COFFEE",
    category: "F&B",
    categories: ["F&B", "PERSONAL BRANDING"],
    tags: ["REELS", "SHOOTS", "BRANDING"],
    image: "/posters/stogus-coffee.jpg",
    video: "/videos/stogus-coffee.mp4",
    year: "2026",
    clientType: "Specialty Coffee & Cafe Culture",
    summary:
      "Sensory pour films, espresso ritual storytelling, and cohesive social identity built to capture the craft behind every cup at Stogus Coffee.",
    challenge:
      "Cafe feeds quickly blend into interchangeable latte clips. Stogus Coffee needed slow-shutter texture, deliberate pour framing, and a disciplined visual voice that stood out effortlessly.",
    approach:
      "We filmed macro extraction sequences, chilled glass pours, and barista stories inside natural window light, editing vertical reels paced around tactile audio and minimalist title frames.",
    deliverables: [
      "Signature pour & beverage reel series",
      "Founder & barista personal branding films",
      "Monthly social content & launch shoots",
    ],
    metrics: [
      { label: "CAFE REELS", value: "30+" },
      { label: "AVG. WATCH TIME", value: "86%" },
      { label: "MONTHLY REACH", value: "640K+" },
    ],
    galleryCaption: "Pour craft reels & cafe visual storytelling",
    gallery: [
      {
        image: "/posters/stogus-coffee.jpg",
        video: "/videos/stogus-coffee.mp4",
        caption: "01 / Signature iced pour-over campaign reel",
      },
      {
        image: "/posters/stogus-founder.jpg",
        video: "/videos/stogus-founder.mp4",
        caption: "02 / Espresso calibration & founder craft reel",
      },
      {
        image: "/posters/stogus-lvp.jpg",
        video: "/videos/stogus-lvp.mp4",
        caption: "03 / Anita Dongre × Stogus pop-up brew showcase reel",
      },
      {
        image: "/posters/stogus-pour-04.jpg",
        video: "/videos/stogus-pour-04.mp4",
        caption: "04 / Barista craft & seasonal cafe beverage reel",
      },
    ],
  },
  {
    id: "spyran-masala",
    slug: "spyran-masala",
    title: "SPYRAN MASALA",
    category: "FMCG",
    tags: ["PACKAGING", "SHOOTS", "REELS"],
    image: "/posters/spyran-reel-16.jpg",
    video: "/videos/spyran-masala.mp4",
    year: "2026",
    clientType: "Heritage Spices & Packaged Goods",
    summary:
      "Elevating a heritage spice and tea portfolio with warm narrative commercials, culinary tabletop shoots, and retail-ready packaging visuals.",
    challenge:
      "Indian spice and packaged pantry shelves are loud and visually fragmented. Spyran Masala wanted to honour household purity since 1924 while commanding attention on modern social feeds.",
    approach:
      "We paired warm domestic storytelling reels with tactile spice photography on dark stone, crafting an approachable yet refined brand language across campaigns.",
    deliverables: [
      "Narrative FMCG product & tea films",
      "Culinary tabletop & spice macro photography",
      "Festive & everyday retail reel campaigns",
    ],
    metrics: [
      { label: "CAMPAIGN REELS", value: "24+" },
      { label: "ENGAGEMENT LIFT", value: "3.2x" },
      { label: "RETAIL REACH", value: "1.1M+" },
    ],
    galleryCaption: "FMCG campaign films & heritage spice visual direction",
    gallery: [
      {
        image: "/posters/spyran-masala.jpg",
        video: "/videos/spyran-masala.mp4",
        caption: "01 / Golden-hour chai narrative & kitchen ritual reel",
      },
      {
        image: "/posters/spyran-reel-15.jpg",
        video: "/videos/spyran-reel-15.mp4",
        caption: "02 / Heritage spice campaign storytelling reel",
      },
      {
        image: "/posters/spyran-reel-17.jpg",
        video: "/videos/spyran-reel-17.mp4",
        caption: "03 / Kitchen sauté craft & culinary spice ritual reel",
      },
    ],
  },
  {
    id: "raamah-group",
    slug: "raamah-group",
    title: "RAAMAH GROUP",
    category: "REAL ESTATE",
    categories: ["REAL ESTATE", "CONSTRUCTION & ENGINEERING"],
    tags: ["STRATEGY", "REELS", "SHOOTS"],
    image: "/posters/raamah-group.jpg",
    video: "/videos/raamah-group.mp4",
    year: "2026",
    clientType: "Residential & Commercial Developments",
    summary:
      "Site-to-skyline architectural reels, elevation storytelling, and investor-focused project films crafted under one unmistakable visual identity.",
    challenge:
      "Buyers distrust generic 3D renders. Raamah Group needed on-site engineering credibility combined with clean modern motion graphics that show real progress.",
    approach:
      "We shot directly across active slabs and commercial facades during crisp daylight, marrying field updates with architectural wireframe sequences and concise founder explainers.",
    deliverables: [
      "On-site structural & milestone reel series",
      "Architectural blueprint transition titles",
      "Social calendar & project launch campaigns",
    ],
    metrics: [
      { label: "SITE REELS", value: "38+" },
      { label: "QUALIFIED LEADS", value: "420+" },
      { label: "ORGANIC REACH", value: "1.4M+" },
    ],
    galleryCaption: "Real estate site storytelling & elevation series",
    gallery: [
      {
        image: "/posters/raamah-group.jpg",
        video: "/videos/raamah-group.mp4",
        caption: "01 / High-rise slab walkthrough & skyline framing reel",
      },
      {
        image: "/posters/raamah-construction.jpg",
        video: "/videos/raamah-construction.mp4",
        caption: "02 / Architectural structural linework & facade reel",
      },
      {
        image: "/posters/raamah-reel-13.jpg",
        video: "/videos/raamah-reel-13.mp4",
        caption: "03 / Residential walkthrough & project spotlight reel",
      },
    ],
  },
  {
    id: "basalt-paradise",
    slug: "basalt-paradise",
    title: "BASALT PARADISE",
    category: "HOSPITALITY",
    tags: ["SHOOTS", "REELS", "SOCIAL"],
    image: "/posters/basalt-paradise.jpg",
    video: "/videos/basalt-paradise.mp4",
    year: "2026",
    clientType: "Experiential Resort & Spa",
    summary:
      "Evening atmosphere films, resort lifestyle vignettes, and seasonal booking creatives captured to turn weekend escapes into sensory memories.",
    challenge:
      "Hospitality marketing relies on emotional warmth before a guest ever checks in. Basalt Paradise needed reels that carried the stillness of twilight bonfires and serene grounds.",
    approach:
      "Shot across dusk firepits, palm walkways, and open-air spaces, each short reel builds sensory anticipation and leads cleanly into direct reservations.",
    deliverables: [
      "Twilight atmosphere & hospitality reels",
      "Seasonal getaway campaign creative",
      "Reservation-driven social storytelling",
    ],
    metrics: [
      { label: "BOOKING INQUIRIES", value: "+190%" },
      { label: "HOSPITALITY FILMS", value: "28+" },
      { label: "SAVES & SHARES", value: "4.1x" },
    ],
    galleryCaption: "Boutique resort storytelling & seasonal campaigns",
    gallery: [
      {
        image: "/posters/basalt-paradise.jpg",
        video: "/videos/basalt-paradise.mp4",
        caption: "01 / Dusk bonfire mood study & winter retreat reel",
      },
      {
        image: "/posters/basalt-getaway.jpg",
        video: "/videos/basalt-getaway.mp4",
        caption: "02 / Aerial basalt courtyard & poolside getaway reel",
      },
    ],
  },
  {
    id: "anmol-construction",
    slug: "anmol-construction",
    title: "ANMOL CONSTRUCTION",
    category: "CONSTRUCTION & ENGINEERING",
    categories: ["CONSTRUCTION & ENGINEERING", "REAL ESTATE"],
    tags: ["SHOOTS", "REELS", "STRATEGY"],
    image: "/posters/anmol-residences.jpg",
    video: "/videos/anmol-construction.mp4",
    year: "2026",
    clientType: "Engineering & Residential Builders",
    summary:
      "Engineering-first visual storytelling highlighting concrete craft, on-site safety culture, and residential trust for Anmol Construction.",
    challenge:
      "Most construction content stops at dusty site photos. Anmol Construction wanted human stories from real project engineers combined with tactile raw-material cinematography.",
    approach:
      "We filmed site engineers reading blueprints in natural morning light alongside close-range machinery textures, positioning structural integrity as an approachable promise.",
    deliverables: [
      "On-site structural engineering reels",
      "Blueprint & site-leader video features",
      "Brand end-slate animation & social kit",
    ],
    metrics: [
      { label: "ENGINEERING REELS", value: "26+" },
      { label: "COMPLETION RATE", value: "82%" },
      { label: "CAMPAIGN VIEWS", value: "890K+" },
    ],
    galleryCaption: "Engineering transparency & residential build films",
    gallery: [
      {
        image: "/posters/anmol-construction.jpg",
        video: "/videos/anmol-construction.mp4",
        caption: "01 / Raw concrete machinery texture & site reel",
      },
      {
        image: "/posters/anmol-residences.jpg",
        video: "/videos/anmol-residences.mp4",
        caption: "02 / Project engineer site review & walkthrough reel",
      },
    ],
  },
  {
    id: "dlore",
    slug: "dlore",
    title: "D'LORE",
    category: "FASHION & LIFESTYLE",
    categories: ["FASHION & LIFESTYLE", "EVENTS", "PERSONAL BRANDING"],
    tags: ["SHOOTS", "REELS", "DESIGN"],
    image: "/posters/dlore-fashion.jpg",
    video: "/videos/dlore-fashion.mp4",
    year: "2026",
    clientType: "Contemporary Apparel & Studio Label",
    summary:
      "Monochrome studio behind-the-scenes films, collection teasers, and minimal typography built to mirror the poise of D'lore.",
    challenge:
      "Standing out in fashion demands restraint rather than visual clutter. D'lore needed campaign motion that let silhouette, studio light, and craft breathe.",
    approach:
      "We framed monochrome production plates and tight silhouette cuts synced to crisp editorial rhythm, finishing with an unmistakable calligraphic end lockup.",
    deliverables: [
      "Monochrome lookbook & campaign reels",
      "Studio behind-the-scenes storytelling",
      "Editorial feed direction & end-slate system",
    ],
    metrics: [
      { label: "CAMPAIGN REELS", value: "20+" },
      { label: "SHARE RATE", value: "3.6x" },
      { label: "COLLECTION DROPS", value: "6" },
    ],
    galleryCaption: "Studio campaign reels & fashion motion direction",
    gallery: [
      {
        image: "/posters/dlore-fashion.jpg",
        video: "/videos/dlore-fashion.mp4",
        caption: "01 / Studio lookbook direction & monochrome lighting reel",
      },
      {
        image: "/posters/dlore-launch-event.jpg",
        video: "/videos/dlore-launch-event.mp4",
        caption: "02 / D'lore grand launch red-carpet event reel",
      },
      {
        image: "/posters/fashion-bts.jpg",
        video: "/videos/fashion-bts.mp4",
        caption: "03 / Behind-the-scenes production choreography reel",
      },
      {
        image: "/posters/dlore-personal.jpg",
        video: "/videos/dlore-personal.mp4",
        caption: "04 / Founder & studio label personal branding reel",
      },
    ],
  },
  {
    id: "vnf-navratri",
    slug: "vnf-navratri",
    title: "VNF",
    category: "EVENTS",
    tags: ["REELS", "SHOOTS", "PR"],
    image: "/posters/credai-navratri.jpg",
    video: "/videos/credai-navratri.mp4",
    year: "2026",
    clientType: "Vadodara Navratri Festival",
    summary:
      "High-energy cultural festival films, crowd choreography captures, and same-day vertical highlights built for Vadodara Navratri Festival.",
    challenge:
      "Capturing nine nights of scale, lighting, and traditional devotion in real time without losing sharpness or festive pacing across feeds.",
    approach:
      "Our on-ground crew delivered rapid-turnaround reels each night mixing sweeping crowd elevation shots with rhythmic cuts synced to live garba beats.",
    deliverables: [
      "Daily same-night festival highlight reels",
      "Drone & crowd energy social storytelling",
      "Sponsor & partner brand visibility edits",
    ],
    metrics: [
      { label: "FESTIVAL REELS", value: "35+" },
      { label: "NIGHTS COVERED", value: "9" },
      { label: "CAMPAIGN REACH", value: "2.4M+" },
    ],
    galleryCaption: "Vadodara Navratri Festival celebration films & night edits",
    gallery: [
      {
        image: "/posters/credai-navratri.jpg",
        video: "/videos/credai-navratri.mp4",
        caption: "01 / Main arena garba celebration & stage highlight reel",
      },
    ],
  },
  {
    id: "vadodara-marathon",
    slug: "vadodara-marathon",
    title: "VADODARA MARATHON",
    category: "EVENTS",
    tags: ["SHOOTS", "SOCIAL", "BRANDING"],
    image: "/posters/mg-vadodara-marathon.jpg",
    video: "/videos/mg-vadodara-marathon.mp4",
    year: "2026",
    clientType: "City Endurance Event & Expo",
    summary:
      "Pre-race kit expo storytelling, dawn runner portraits, and city-wide momentum campaigns for MG Vadodara Marathon.",
    challenge:
      "Keeping runner excitement rising from kit pickup through race morning across tens of thousands of participants and civic partners.",
    approach:
      "We built crisp vertical recaps tracking kit expo buzz, volunteer readiness, and race-day energy with clean motion titles.",
    deliverables: [
      "Kit expo & pre-race hype reel series",
      "Civic community & sponsor coverage",
      "Real-time social feed & story engine",
    ],
    metrics: [
      { label: "EVENT REELS", value: "22+" },
      { label: "RUNNER VIEWS", value: "1.6M+" },
      { label: "SAME-DAY EDITS", value: "100%" },
    ],
    galleryCaption: "MG Vadodara Marathon expo & race-week storytelling",
    gallery: [
      {
        image: "/posters/mg-vadodara-marathon.jpg",
        video: "/videos/mg-vadodara-marathon.mp4",
        caption: "01 / Kit expo walkthrough & marathon momentum reel",
      },
    ],
  },
  {
    id: "fairfield-by-marriott",
    slug: "fairfield-by-marriott",
    title: "FAIRFIELD BY MARRIOTT",
    category: "HOSPITALITY",
    tags: ["SHOOTS", "SOCIAL", "STRATEGY"],
    image: "/posters/fairfield-marriott.jpg",
    video: "/videos/fairfield-marriott.mp4",
    year: "2026",
    clientType: "Global Business & Lifestyle Hotel",
    summary:
      "Refined hospitality vignettes, Sunday brunch showcases, and architectural exterior films crafted for Fairfield by Marriott Vadodara.",
    challenge:
      "Translating global Marriott hospitality standards into warm, locally resonant dining and staycation reels for city guests.",
    approach:
      "Clean daylight architectural pan shots paired with appetite-forward culinary sequences and understated typographic pacing.",
    deliverables: [
      "Culinary brunch & dining campaign reels",
      "Architectural facade & suite showcase films",
      "Monthly hospitality content calendar",
    ],
    metrics: [
      { label: "DINING COVERS", value: "+140%" },
      { label: "BRAND REELS", value: "30+" },
      { label: "ENGAGEMENT LIFT", value: "2.9x" },
    ],
    galleryCaption: "Marriott hospitality, dining & architectural vignettes",
    gallery: [
      {
        image: "/posters/fairfield-marriott.jpg",
        video: "/videos/fairfield-marriott.mp4",
        caption: "01 / Signature hospitality stay & culinary experience reel",
      },
      {
        image: "/posters/fairfield-exterior.jpg",
        video: "/videos/fairfield-exterior.mp4",
        caption: "02 / Property exterior elevation & arrival showcase reel",
      },
    ],
  },
  {
    id: "lakshmi-vilas-palace",
    slug: "lakshmi-vilas-palace",
    title: "LVP",
    category: "HOSPITALITY",
    tags: ["SHOOTS", "REELS", "PR"],
    image: "/posters/laxmi-vilas-palace.jpg",
    video: "/videos/laxmi-vilas-palace.mp4",
    year: "2026",
    clientType: "Royal Heritage Landmark & Events",
    summary:
      "Royal architectural storytelling, heritage celebration coverage, and revered festive processions filmed at Lakshmi Vilas Palace (LVP).",
    challenge:
      "Honouring the grandeur of Vadodara's iconic royal palace with poise, restraint, and cinema-grade lighting across public and private events.",
    approach:
      "We framed sweeping chandelier halls, durbar craftsmanship, and festive rituals with slow-tempo motion and respectful sound design.",
    deliverables: [
      "Royal heritage festival & visarjan films",
      "Palace architecture & event highlight reels",
      "Editorial digital storytelling & curation",
    ],
    metrics: [
      { label: "HERITAGE REELS", value: "25+" },
      { label: "ORGANIC REACH", value: "3.1M+" },
      { label: "SAVE RATE", value: "4.5x" },
    ],
    galleryCaption: "Lakshmi Vilas Palace heritage festivals & royal visuals",
    gallery: [
      {
        image: "/posters/laxmi-vilas-palace.jpg",
        video: "/videos/laxmi-vilas-palace.mp4",
        caption: "01 / Royal courtyard celebration & palace evening reel",
      },
      {
        image: "/posters/lvp-visarjan.jpg",
        video: "/videos/lvp-visarjan.mp4",
        caption: "02 / LVP Durbar hall chandelier & Ganesh Visarjan reel",
      },
    ],
  },
  {
    id: "taste-of-vadodara",
    slug: "taste-of-vadodara",
    title: "TASTE OF VADODARA",
    category: "EVENTS",
    categories: ["EVENTS", "ENTERTAINMENT"],
    tags: ["SHOOTS", "REELS", "PR"],
    image: "/posters/tov-nawaz.jpg",
    video: "/videos/tov-nawaz.mp4",
    year: "2026",
    clientType: "City Food & Music Festival",
    summary:
      "Live concert stage energy, culinary stall stories, and crowd atmosphere reels uniting food lovers and music fans at Taste of Vadodara (TOV).",
    challenge:
      "Capturing simultaneous live concerts, food artisans, and packed evening grounds in punchy vertical stories that drive ticket sales.",
    approach:
      "Multi-camera live performance coverage interwoven with crowd reaction moments and rapid edit cuts tuned for peak social discovery.",
    deliverables: [
      "Live concert & headliner recap reels",
      "Festival food, crowd & stage coverage",
      "Artist teaser & ticket promo campaigns",
    ],
    metrics: [
      { label: "FESTIVAL REELS", value: "40+" },
      { label: "LIVE FOOTFALL", value: "50K+" },
      { label: "SOCIAL REACH", value: "1.9M+" },
    ],
    galleryCaption: "TOV live concert stage & culinary festival coverage",
    gallery: [
      {
        image: "/posters/tov-nawaz.jpg",
        video: "/videos/tov-nawaz.mp4",
        caption: "01 / Taste of Vadodara 4.0 Ultra main stage & crowd reel",
      },
      {
        image: "/posters/tov-rito.jpg",
        video: "/videos/tov-rito.mp4",
        caption: "02 / TOV live headliner concert performance reel",
      },
    ],
  },
  {
    id: "thaikkudam-bridge-live",
    slug: "thaikkudam-bridge-live",
    title: "THAIKKUDAM BRIDGE LIVE",
    category: "EVENTS",
    categories: ["EVENTS", "ENTERTAINMENT"],
    featuredOnHome: false,
    tags: ["SHOOTS", "REELS", "EVENTS"],
    image: "/posters/taste-of-vadodara.jpg",
    video: "/videos/taste-of-vadodara.mp4",
    year: "2026",
    clientType: "Live Concert & Arena Tour Coverage",
    summary:
      "High-voltage stage lighting, barricade crowd energy, and fast-cut concert films captured live for Thaikkudam Bridge.",
    challenge:
      "Translating raw live rock-fusion sound, low-light stage strobes, and roaring crowd energy into razor-sharp vertical reels.",
    approach:
      "Our pit and stage crew filmed multi-angle performance bursts synced directly to live drops, delivering same-week tour highlight reels.",
    deliverables: [
      "Live concert aftermovie & crowd reels",
      "Stage pit & artist performance captures",
      "Rapid-turnaround tour social edits",
    ],
    metrics: [
      { label: "CONCERT VIEWS", value: "1.2M+" },
      { label: "WATCH TIME", value: "88%" },
      { label: "SHARE LIFT", value: "3.9x" },
    ],
    galleryCaption: "Thaikkudam Bridge live concert & crowd energy reel",
    gallery: [
      {
        image: "/posters/taste-of-vadodara.jpg",
        video: "/videos/taste-of-vadodara.mp4",
        caption: "01 / Thaikkudam Bridge Live concert & crowd highlight reel",
      },
    ],
  },
  {
    id: "bac-n-basil",
    slug: "bac-n-basil",
    title: "BAC N BASIL",
    category: "F&B",
    categories: ["F&B"],
    featuredOnHome: false,
    tags: ["REELS", "SOCIAL", "BRANDING"],
    image: "/posters/bacn-basil-pizza.jpg",
    video: "/videos/bacn-basil-pizza.mp4",
    year: "2026",
    clientType: "Artisanal Pizzeria & Kitchen",
    summary:
      "Oven-hot pizza pulls, kitchen craft reels, and appetite-driven social identity crafted for Bac n Basil.",
    challenge:
      "Standing out in a crowded city F&B feed requires visceral food close-ups and unmistakable brand recall on every reel.",
    approach:
      "We combined high-contrast culinary macro shots, crisp motion typography, and cohesive brand end-slates built to drive dine-in and delivery orders.",
    deliverables: [
      "Signature dish & oven-pull reel series",
      "Menu launch & festive food campaigns",
      "Social grid art direction & management",
    ],
    metrics: [
      { label: "F&B REELS", value: "24+" },
      { label: "LOCAL REACH", value: "580K+" },
      { label: "SAVES LIFT", value: "3.4x" },
    ],
    galleryCaption: "Artisanal pizza craft & F&B social storytelling",
    gallery: [
      {
        image: "/posters/bacn-basil-pizza.jpg",
        video: "/videos/bacn-basil-pizza.mp4",
        caption: "01 / Signature pizza craft & dining showcase reel",
      },
    ],
  },
  {
    id: "jagdish",
    slug: "jagdish",
    title: "JAGDISH",
    category: "F&B",
    categories: ["F&B", "FMCG"],
    featuredOnHome: false,
    tags: ["SHOOTS", "REELS", "BRANDING"],
    image: "/posters/jagdish.jpg",
    video: "/videos/jagdish.mp4",
    year: "2026",
    clientType: "Iconic Culinary & Namkeen Heritage Brand",
    summary:
      "Celebrating Vadodara's iconic culinary name with fresh storytelling reels, festive gifting visuals, and modern social presence.",
    challenge:
      "Honouring decades of trusted local taste while making everyday snacks and festive specials feel vibrant for younger digital audiences.",
    approach:
      "We paired warm cultural moments with crisp product framing and upbeat pacing across Instagram reels and seasonal campaigns.",
    deliverables: [
      "Festive & everyday product storytelling reels",
      "In-store & culinary shoot production",
      "Always-on social media creative",
    ],
    metrics: [
      { label: "CAMPAIGN REELS", value: "28+" },
      { label: "ORGANIC REACH", value: "1.3M+" },
      { label: "ENGAGEMENT", value: "3.1x" },
    ],
    galleryCaption: "Heritage F&B films & festive snack campaigns",
    gallery: [
      {
        image: "/posters/jagdish.jpg",
        video: "/videos/jagdish.mp4",
        caption: "01 / Jagdish culinary heritage & product showcase reel",
      },
    ],
  },
  {
    id: "parth-school",
    slug: "parth-school",
    title: "PARTH SCHOOL",
    category: "EDUCATION",
    categories: ["EDUCATION"],
    featuredOnHome: false,
    tags: ["SHOOTS", "REELS", "SOCIAL"],
    image: "/posters/parth-campus-01.jpg",
    video: "/videos/parth-school-junior.mp4",
    year: "2026",
    clientType: "K–12 Campus & Early Learning Institution",
    summary:
      "Joyful classroom storytelling, campus activity films, and parent-focused digital communication built for Parth School.",
    challenge:
      "Parents look for authentic warmth, active learning, and campus energy rather than staged brochure photos.",
    approach:
      "We filmed real classroom activities, student celebrations, and campus moments with bright natural colour grading and clear parent-friendly storytelling.",
    deliverables: [
      "Campus life & student activity reel series",
      "Admissions & milestone storytelling films",
      "Social calendar & parent community pages",
    ],
    metrics: [
      { label: "CAMPUS REELS", value: "35+" },
      { label: "PARENT REACH", value: "920K+" },
      { label: "ADMISSION INQUIRIES", value: "+165%" },
    ],
    galleryCaption: "Parth School campus life & student learning reels",
    gallery: [
      {
        image: "/posters/parth-school-junior.jpg",
        video: "/videos/parth-school-junior.mp4",
        caption: "01 / Parth School early learning & student activity reel",
      },
      {
        image: "/posters/parth-campus-01.jpg",
        video: "/videos/parth-campus-01.mp4",
        caption: "02 / Parth School interactive classroom & campus energy reel",
      },
      {
        image: "/posters/parth-campus-04.jpg",
        video: "/videos/parth-campus-04.mp4",
        caption: "03 / Parth School festive celebration & campus culture reel",
      },
    ],
  },
  {
    id: "jp-kalaravkar",
    slug: "jp-kalaravkar",
    title: "JP KALARAVKAR",
    category: "ENTERTAINMENT",
    categories: ["ENTERTAINMENT"],
    featuredOnHome: false,
    tags: ["SHOOTS", "REELS", "MUSIC"],
    image: "/posters/jp-kalaravkar.jpg",
    video: "/videos/jp-kalaravkar.mp4",
    year: "2026",
    clientType: "Music Artist & Live Performer",
    summary:
      "Moody vocal performance films, music release promos, and artist branding visuals produced for JP Kalaravkar.",
    challenge:
      "Music releases need immediate emotional atmosphere in the first two seconds to turn passive scrollers into listeners.",
    approach:
      "We lit intimate studio vocal takes in warm tungsten contrast paired with custom Gujarati release typography and tight audio-locked cuts.",
    deliverables: [
      "Music release & vocal performance reels",
      "Artist visual identity & title cards",
      "Launch promo social assets",
    ],
    metrics: [
      { label: "RELEASE VIEWS", value: "780K+" },
      { label: "AUDIO SHARES", value: "4.2x" },
      { label: "COMPLETION", value: "84%" },
    ],
    galleryCaption: "Artist vocal performance & music launch reels",
    gallery: [
      {
        image: "/posters/jp-kalaravkar.jpg",
        video: "/videos/jp-kalaravkar.mp4",
        caption: "01 / Gopal Maro studio vocal performance & release promo reel",
      },
    ],
  },
  {
    id: "sherwoods",
    slug: "sherwoods",
    title: "SHERWOODS",
    category: "REAL ESTATE",
    categories: ["REAL ESTATE"],
    featuredOnHome: false,
    tags: ["SHOOTS", "REELS", "STRATEGY"],
    image: "/posters/sherwoods.jpg",
    video: "/videos/sherwoods.mp4",
    year: "2026",
    clientType: "Luxury Residential Towers",
    summary:
      "Aerial skyline cinematography, architectural arrival films, and premium buyer positioning crafted for Sherwoods.",
    challenge:
      "Showcasing architectural scale, sky-deck amenities, and serene green surroundings with restraint that appeals to luxury homebuyers.",
    approach:
      "Sweeping golden-hour drone reveals and ground-level architectural portal shots edited with poised pacing and clean typographic hierarchy.",
    deliverables: [
      "Aerial architectural & elevation films",
      "Luxury lifestyle & amenity walkthrough reels",
      "Project launch social strategy",
    ],
    metrics: [
      { label: "PROJECT VIEWS", value: "860K+" },
      { label: "SITE VISITS", value: "+150%" },
      { label: "SAVE RATE", value: "3.8x" },
    ],
    galleryCaption: "Sherwoods luxury elevation & aerial skyline film",
    gallery: [
      {
        image: "/posters/sherwoods.jpg",
        video: "/videos/sherwoods.mp4",
        caption: "01 / Sherwoods Opulent aerial skyline & facade showcase reel",
      },
    ],
  },
  {
    id: "jagat-guruji",
    slug: "jagat-guruji",
    title: "JAGAT GURUJI",
    category: "PERSONAL BRANDING",
    categories: ["PERSONAL BRANDING"],
    featuredOnHome: false,
    tags: ["PERSONAL BRANDING", "SHOOTS", "REELS"],
    image: "/posters/jagat-guruji.jpg",
    video: "/videos/jagat-guruji.mp4",
    year: "2026",
    clientType: "Thought Leadership & Personal Brand",
    summary:
      "Authoritative direct-to-camera storytelling, conversational insight reels, and cohesive personal identity built for Jagat Guruji.",
    challenge:
      "Building long-term personal brand recall requires authentic delivery, clean studio audio, and visual consistency across every episode.",
    approach:
      "We designed a repeatable shoot-and-edit format pairing sharp lighting and crisp subtitles with high-retention narrative hooks.",
    deliverables: [
      "Founder & thought-leader reel series",
      "Content ideation & scripting sprints",
      "Personal brand visual & caption system",
    ],
    metrics: [
      { label: "EPISODE REELS", value: "30+" },
      { label: "ORGANIC VIEWS", value: "1.5M+" },
      { label: "SHARE RATE", value: "4.4x" },
    ],
    galleryCaption: "Thought leadership & personal brand video series",
    gallery: [
      {
        image: "/posters/jagat-guruji.jpg",
        video: "/videos/jagat-guruji.mp4",
        caption: "01 / Signature direct-to-camera insight & storytelling reel",
      },
    ],
  },
  {
    id: "krishna-patel-interiors",
    slug: "krishna-patel-interiors",
    title: "KRISHNA PATEL INTERIORS",
    category: "PERSONAL BRANDING",
    categories: ["PERSONAL BRANDING"],
    featuredOnHome: false,
    tags: ["PERSONAL BRANDING", "INTERIORS", "REELS"],
    image: "/posters/krishna-patel-interiors.jpg",
    video: "/videos/krishna-patel-interiors.mp4",
    year: "2026",
    clientType: "Interior Designer & Studio Founder",
    summary:
      "On-site interior walkthroughs, material detailing stories, and founder-led design explainers for Krishna Patel Interiors.",
    challenge:
      "Homeowners hire interior designers they trust personally. The feed needed both spatial beauty and the founder's design voice.",
    approach:
      "We filmed natural-light site reveals and tactile material close-ups guided directly by Krishna Patel on camera.",
    deliverables: [
      "Founder-led site walkthrough reels",
      "Material & spatial detail cinematography",
      "Personal brand positioning & social grid",
    ],
    metrics: [
      { label: "DESIGN REELS", value: "22+" },
      { label: "CLIENT LEADS", value: "3.1x" },
      { label: "AVG. WATCH TIME", value: "83%" },
    ],
    galleryCaption: "Founder-led interior design walkthroughs & studio reels",
    gallery: [
      {
        image: "/posters/krishna-patel-interiors.jpg",
        video: "/videos/krishna-patel-interiors.mp4",
        caption: "01 / Interior site walkthrough & founder design perspective reel",
      },
    ],
  },
  {
    id: "uneven",
    slug: "uneven",
    title: "UNEVEN",
    category: "CONSTRUCTION & ENGINEERING",
    categories: ["CONSTRUCTION & ENGINEERING"],
    featuredOnHome: false,
    tags: ["SHOOTS", "REELS", "DOCUMENTATION"],
    image: "/posters/uneven.jpg",
    video: "/videos/uneven.mp4",
    year: "2026",
    clientType: "Architectural Surfaces & Infrastructure Craft",
    summary:
      "Tactile material documentation, industrial precision films, and architectural surface storytelling produced for Uneven.",
    challenge:
      "Turning technical infrastructure and architectural materials into visually arresting short-form films for architects and developers.",
    approach:
      "Close-focus texture framing, on-site installation captures, and disciplined editorial pacing that highlight build quality.",
    deliverables: [
      "On-site material & build documentation reels",
      "Product & surface texture cinematography",
      "B2B & architect-focused social presence",
    ],
    metrics: [
      { label: "BUILD FILMS", value: "20+" },
      { label: "ARCHITECT REACH", value: "490K+" },
      { label: "SAVE LIFT", value: "3.5x" },
    ],
    galleryCaption: "On-site architectural surface & engineering reels",
    gallery: [
      {
        image: "/posters/uneven.jpg",
        video: "/videos/uneven.mp4",
        caption: "01 / Uneven architectural material & site execution reel",
      },
    ],
  },
  {
    id: "aesthetique-clinic",
    slug: "aesthetique-clinic",
    title: "AESTHETIQUE CLINIC",
    category: "HEALTHCARE",
    categories: ["HEALTHCARE", "PERSONAL BRANDING"],
    featuredOnHome: false,
    tags: ["SHOOTS", "REELS", "HEALTHCARE"],
    image: "/posters/aesthetique-clinic.jpg",
    video: "/videos/aesthetique-clinic.mp4",
    year: "2026",
    clientType: "Plastic & Cosmetic Surgery Specialist — Dr. Sandeep Sharma",
    summary:
      "Clear doctor FAQ reels, patient-trust medical explainers, and specialist brand films featuring Dr. Sandeep Sharma at Aesthetique.",
    challenge:
      "Cosmetic and plastic surgery patients have dozens of unanswered questions and anxieties before booking a consultation.",
    approach:
      "We filmed calm, authoritative doctor Q&A episodes addressing real patient questions with crisp captions and reassuring clinical clarity.",
    deliverables: [
      "Specialist doctor FAQ & myth-busting reels",
      "Clinic & outdoor brand visibility films",
      "Patient-education social strategy",
    ],
    metrics: [
      { label: "MEDICAL REELS", value: "32+" },
      { label: "CONSULT INQUIRIES", value: "+180%" },
      { label: "PATIENT VIEWS", value: "1.1M+" },
    ],
    galleryCaption: "Aesthetique Clinic & Dr. Sandeep Sharma specialist reels",
    gallery: [
      {
        image: "/posters/aesthetique-clinic.jpg",
        video: "/videos/aesthetique-clinic.mp4",
        caption: "01 / Hair transplantation patient FAQ with Dr. Sandeep Sharma",
      },
      {
        image: "/posters/aesthetique-facial.jpg",
        video: "/videos/aesthetique-facial.mp4",
        caption: "02 / Facial rejuvenation specialist explainer reel",
      },
      {
        image: "/posters/aesthetique-brand.jpg",
        video: "/videos/aesthetique-brand.mp4",
        caption: "03 / Aesthetique Plastic & Cosmetic Surgery brand showcase reel",
      },
    ],
  },
  {
    id: "studio-editorial-bts",
    slug: "studio-editorial-bts",
    title: "STUDIO EDITORIAL",
    category: "FASHION & LIFESTYLE",
    categories: ["FASHION & LIFESTYLE"],
    featuredOnHome: false,
    tags: ["SHOOTS", "REELS", "DIRECTION"],
    image: "/posters/fashion-bts.jpg",
    video: "/videos/fashion-bts.mp4",
    year: "2026",
    clientType: "Fashion & Lifestyle Production Crew",
    summary:
      "Behind-the-scenes lighting setups, location fashion choreography, and editorial campaign direction by the Digibird shoot crew.",
    challenge:
      "Giving fashion and lifestyle labels high-contrast editorial lookbooks with nimble on-location lighting and motion.",
    approach:
      "From raw architectural locations to studio strobes and softboxes, our crew plans, lights, directs, and grades cohesive campaign drops.",
    deliverables: [
      "Editorial fashion & lifestyle shoot production",
      "Behind-the-scenes campaign teasers",
      "Lookbook reels & colour grading",
    ],
    metrics: [
      { label: "FASHION SHOOTS", value: "45+" },
      { label: "TURNAROUND", value: "5 DAYS" },
      { label: "REEL VIEWS", value: "950K+" },
    ],
    galleryCaption: "On-location fashion lighting & editorial shoot direction",
    gallery: [
      {
        image: "/posters/fashion-bts.jpg",
        video: "/videos/fashion-bts.mp4",
        caption: "01 / Monochrome on-location lighting & fashion BTS reel",
      },
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = RAW_FEATURED_PROJECTS.map(
  (project) => ({
    ...project,
    image: mediaUrl(project.image),
    video: project.video ? mediaUrl(project.video) : undefined,
    gallery: project.gallery.map((frame) => ({
      ...frame,
      image: mediaUrl(frame.image),
      video: frame.video ? mediaUrl(frame.video) : undefined,
    })),
  })
);

export const HOME_FEATURED_PROJECTS: ProjectItem[] = FEATURED_PROJECTS.filter(
  (project) => project.featuredOnHome !== false
);

export const WHAT_WE_DO = {
  label: "03 / what we do",
  lead: "Digibird.in brings strategy, shoots and design under one roof. We plan what your brand says, capture how it looks and design every place it shows up, ",
  faded: "so your feed, your reels and your print all feel like one brand.",
  brandHighlights: ["Digibird.in"],
  wordHighlights: ["strategy", "shoots", "design", "brand", "capture", "feed"],
  cta: "About us",
};

export const FIELDS_HEADER = {
  label: "/ fields we've worked in",
  intro: "Different industries, same goal: content people stop for.",
};

const RAW_FIELDS_LIST: FieldItem[] = [
  {
    index: "01",
    name: "Events",
    description:
      "Vadodara Navratri Festival · MG Vadodara Marathon · Taste of Vadodara · Thaikkudam Bridge Live · D'lore Launch",
    slug: "events",
    sampleClients:
      "Vadodara Navratri Festival, MG Vadodara Marathon, Taste of Vadodara, Thaikkudam Bridge Live, D'lore Launch",
    focus:
      "Content creation, Social Media Management, Strategy planning, PR, Branding",
    previewImage: "/posters/credai-navratri.jpg",
    previewVideo: "/videos/credai-navratri.mp4",
    videos: [
      {
        label: "VNF Reel",
        src: "/videos/credai-navratri.mp4",
        poster: "/posters/credai-navratri.jpg",
      },
      {
        label: "Marathon Reel",
        src: "/videos/mg-vadodara-marathon.mp4",
        poster: "/posters/mg-vadodara-marathon.jpg",
      },
      {
        label: "Thaikkudam Bridge Live",
        src: "/videos/taste-of-vadodara.mp4",
        poster: "/posters/taste-of-vadodara.jpg",
      },
      {
        label: "Taste of Vadodara (TOV)",
        src: "/videos/tov-nawaz.mp4",
        poster: "/posters/tov-nawaz.jpg",
      },
      {
        label: "TOV Live Concert",
        src: "/videos/tov-rito.mp4",
        poster: "/posters/tov-rito.jpg",
      },
      {
        label: "D'lore Launch Event Reel",
        src: "/videos/dlore-launch-event.mp4",
        poster: "/posters/dlore-launch-event.jpg",
      },
    ],
    featuredProjectSlug: "vnf-navratri",
  },
  {
    index: "02",
    name: "F&B",
    description: "Stogus · Bac n Basil · Jagdish · Kalanagar",
    slug: "f-and-b",
    sampleClients: "Stogus, Bac n Basil, Jagdish, Kalanagar",
    focus:
      "Content creation, Social Media Management, Strategy planning, PR, Branding",
    previewImage: "/posters/stogus-coffee.jpg",
    previewVideo: "/videos/stogus-coffee.mp4",
    videos: [
      {
        label: "Stogus",
        src: "/videos/stogus-coffee.mp4",
        poster: "/posters/stogus-coffee.jpg",
      },
      {
        label: "Bac n Basil",
        src: "/videos/bacn-basil-pizza.mp4",
        poster: "/posters/bacn-basil-pizza.jpg",
      },
      {
        label: "Jagdish",
        src: "/videos/jagdish.mp4",
        poster: "/posters/jagdish.jpg",
      },
    ],
    featuredProjectSlug: "stogus-coffee",
  },
  {
    index: "03",
    name: "Hospitality",
    description:
      "Lakshmi Vilas Palace (LVP) · Fairfield by Marriott · Basalt Paradise · Caravan Serai",
    slug: "hospitality",
    sampleClients:
      "Lakshmi Vilas Palace (LVP), Fairfield by Marriott, Basalt Paradise Resort and Spa, Caravan Serai",
    focus:
      "Content creation, Social Media Management, Strategy planning, PR, Branding",
    previewImage: "/posters/laxmi-vilas-palace.jpg",
    previewVideo: "/videos/laxmi-vilas-palace.mp4",
    videos: [
      {
        label: "Lakshmi Vilas Palace (LVP)",
        src: "/videos/laxmi-vilas-palace.mp4",
        poster: "/posters/laxmi-vilas-palace.jpg",
      },
      {
        label: "Fairfield by Marriott",
        src: "/videos/fairfield-marriott.mp4",
        poster: "/posters/fairfield-marriott.jpg",
      },
      {
        label: "Basalt Paradise Resort and Spa",
        src: "/videos/basalt-paradise.mp4",
        poster: "/posters/basalt-paradise.jpg",
      },
      {
        label: "Basalt Resort Getaway",
        src: "/videos/basalt-getaway.mp4",
        poster: "/posters/basalt-getaway.jpg",
      },
    ],
    featuredProjectSlug: "fairfield-by-marriott",
  },
  {
    index: "04",
    name: "Education",
    description:
      "Parth School · Parth Institute · Sarva Mangal School · Noble Education",
    slug: "education",
    sampleClients:
      "Parth School, Parth Institute, Sarva Mangal School, Noble Education",
    focus:
      "Content creation, Social Media Management, Strategy planning, PR, Branding",
    previewImage: "/posters/parth-school-junior.jpg",
    previewVideo: "/videos/parth-school-junior.mp4",
    videos: [
      {
        label: "Parth School",
        src: "/videos/parth-school-junior.mp4",
        poster: "/posters/parth-school-junior.jpg",
      },
      {
        label: "Parth School",
        src: "/videos/parth-campus-01.mp4",
        poster: "/posters/parth-campus-01.jpg",
      },
      {
        label: "Parth School",
        src: "/videos/parth-campus-04.mp4",
        poster: "/posters/parth-campus-04.jpg",
      },
    ],
    featuredProjectSlug: "parth-school",
  },
  {
    index: "05",
    name: "Entertainment",
    description: "JP Kalaravkar · TOV · 32 Stitches · Electro Owl",
    slug: "entertainment",
    sampleClients: "JP Kalaravkar, TOV, 32 Stitches, Electro Owl",
    focus: "Shoot Planning and Execution",
    previewImage: "/posters/jp-kalaravkar.jpg",
    previewVideo: "/videos/jp-kalaravkar.mp4",
    videos: [
      {
        label: "JP Kalaravkar",
        src: "/videos/jp-kalaravkar.mp4",
        poster: "/posters/jp-kalaravkar.jpg",
      },
      {
        label: "Taste of Vadodara (TOV)",
        src: "/videos/tov-nawaz.mp4",
        poster: "/posters/tov-nawaz.jpg",
      },
      {
        label: "TOV Live Concert",
        src: "/videos/tov-rito.mp4",
        poster: "/posters/tov-rito.jpg",
      },
      {
        label: "Thaikkudam Bridge Live",
        src: "/videos/taste-of-vadodara.mp4",
        poster: "/posters/taste-of-vadodara.jpg",
      },
    ],
    featuredProjectSlug: "taste-of-vadodara",
  },
  {
    index: "06",
    name: "Real Estate",
    description: "Raamah Group · Anmol Construction · Sherwoods",
    slug: "real-estate",
    sampleClients: "Raamah Group, Anmol Construction, Sherwoods",
    focus:
      "Content creation, Social Media Management, Strategy planning, PR, Branding",
    previewImage: "/posters/raamah-group.jpg",
    previewVideo: "/videos/raamah-group.mp4",
    videos: [
      {
        label: "Raamah Group",
        src: "/videos/raamah-group.mp4",
        poster: "/posters/raamah-group.jpg",
      },
      {
        label: "Anmol Construction",
        src: "/videos/anmol-residences.mp4",
        poster: "/posters/anmol-residences.jpg",
      },
      {
        label: "Sherwoods",
        src: "/videos/sherwoods.mp4",
        poster: "/posters/sherwoods.jpg",
      },
    ],
    featuredProjectSlug: "raamah-group",
  },
  {
    index: "07",
    name: "Personal Branding",
    description:
      "Jagat Guruji · Stogus Coffee · Krishna Patel Interiors · D'lore · Dr. Sandeep Sharma",
    slug: "personal-branding",
    sampleClients:
      "Stogus Coffee, Krishna Patel Interiors, D'lore, Dr. Sandeep Sharma, Jagat Guruji",
    focus: "Founder Oriented Content Ideation and Execution, Identity Building",
    previewImage: "/posters/jagat-guruji.jpg",
    previewVideo: "/videos/jagat-guruji.mp4",
    videos: [
      {
        label: "Jagat Guruji",
        src: "/videos/jagat-guruji.mp4",
        poster: "/posters/jagat-guruji.jpg",
      },
      {
        label: "Stogus Coffee",
        src: "/videos/stogus-founder.mp4",
        poster: "/posters/stogus-founder.jpg",
      },
      {
        label: "Krishna Patel Interiors",
        src: "/videos/krishna-patel-interiors.mp4",
        poster: "/posters/krishna-patel-interiors.jpg",
      },
      {
        label: "D'lore",
        src: "/videos/dlore-personal.mp4",
        poster: "/posters/dlore-personal.jpg",
      },
      {
        label: "Dr. Sandeep Sharma",
        src: "/videos/dr-sandeep-sharma.mp4",
        poster: "/posters/dr-sandeep-sharma.jpg",
      },
    ],
    featuredProjectSlug: "jagat-guruji",
  },
  {
    index: "08",
    name: "Construction & Engineering",
    description: "Uneven · Anmol Icon · Raamah Group",
    slug: "construction-engineering",
    sampleClients: "Uneven, Anmol Icon, Raamah Group",
    focus: "On site Documentation, Content ideation and Execution.",
    previewImage: "/posters/uneven.jpg",
    previewVideo: "/videos/uneven.mp4",
    videos: [
      {
        label: "Uneven",
        src: "/videos/uneven.mp4",
        poster: "/posters/uneven.jpg",
      },
      {
        label: "Anmol Icon",
        src: "/videos/anmol-construction.mp4",
        poster: "/posters/anmol-construction.jpg",
      },
      {
        label: "Raamah Group",
        src: "/videos/raamah-construction.mp4",
        poster: "/posters/raamah-construction.jpg",
      },
    ],
    featuredProjectSlug: "anmol-construction",
  },
  {
    index: "09",
    name: "Healthcare",
    description: "Aesthetique Plastic & Cosmetic Surgery",
    slug: "healthcare",
    sampleClients: "Aesthetique Clinic — patient education & specialist reels",
    focus:
      "Doctor FAQ storytelling, patient trust films & clear educational visuals",
    previewImage: "/posters/aesthetique-clinic.jpg",
    previewVideo: "/videos/aesthetique-clinic.mp4",
    videos: [
      {
        label: "Aesthetique Clinic",
        src: "/videos/aesthetique-clinic.mp4",
        poster: "/posters/aesthetique-clinic.jpg",
      },
      {
        label: "Aesthetique — Facial Rejuvenation",
        src: "/videos/aesthetique-facial.mp4",
        poster: "/posters/aesthetique-facial.jpg",
      },
      {
        label: "Aesthetique Plastic & Cosmetic Surgery",
        src: "/videos/aesthetique-brand.mp4",
        poster: "/posters/aesthetique-brand.jpg",
      },
    ],
    featuredProjectSlug: "aesthetique-clinic",
  },
  {
    index: "10",
    name: "Fashion & Lifestyle",
    description: "D'lore · Avra · Palkin",
    slug: "fashion-lifestyle",
    sampleClients: "D'lore, Avra, Palkin",
    focus: "Social Media Management, Content Creation, Shoot planning and Execution.",
    previewImage: "/posters/dlore-fashion.jpg",
    previewVideo: "/videos/dlore-fashion.mp4",
    videos: [
      {
        label: "D'lore",
        src: "/videos/dlore-fashion.mp4",
        poster: "/posters/dlore-fashion.jpg",
      },
      {
        label: "Studio Editorial BTS",
        src: "/videos/fashion-bts.mp4",
        poster: "/posters/fashion-bts.jpg",
      },
      {
        label: "D'lore Launch Event",
        src: "/videos/dlore-launch-event.mp4",
        poster: "/posters/dlore-launch-event.jpg",
      },
    ],
    featuredProjectSlug: "dlore",
  },
  {
    index: "11",
    name: "FMCG",
    description: "Spyran Masala · heritage spices & pantry staples",
    slug: "fmcg",
    sampleClients: "Spyran Masala",
    focus:
      "Packaging systems, shelf-appeal product shoots & narrative reel engines",
    previewImage: "/posters/spyran-reel-16.jpg",
    previewVideo: "/videos/spyran-masala.mp4",
    videos: [
      {
        label: "Spyran Masala — Chai Narrative",
        src: "/videos/spyran-masala.mp4",
        poster: "/posters/spyran-masala.jpg",
      },
      {
        label: "Spyran Masala — Heritage Craft",
        src: "/videos/spyran-reel-15.mp4",
        poster: "/posters/spyran-reel-15.jpg",
      },
      {
        label: "Spyran Masala — Kitchen Ritual",
        src: "/videos/spyran-reel-17.mp4",
        poster: "/posters/spyran-reel-17.jpg",
      },
    ],
    featuredProjectSlug: "spyran-masala",
  },
];

export const FIELDS_LIST: FieldItem[] = RAW_FIELDS_LIST.map((field) => ({
  ...field,
  previewImage: mediaUrl(field.previewImage),
  previewVideo: field.previewVideo ? mediaUrl(field.previewVideo) : undefined,
  videos: field.videos.map((v) => ({
    ...v,
    src: mediaUrl(v.src),
    poster: mediaUrl(v.poster),
  })),
}));

export const SPECIALISE_HEADER = {
  label: "04 / we specialise in",
  linkLabel: "View services →",
};

const RAW_SERVICES_LIST: ServiceItem[] = [
  {
    id: "strategy",
    title: "Strategy",
    description:
      "A clear plan for what to post, where and why, before anything is made.",
    deliverables: [
      "Brand & audience research",
      "Monthly content calendar",
      "Campaign & launch planning",
    ],
    image: "/posters/raamah-group.jpg",
    video: "/videos/raamah-group.mp4",
    clientLabel: "Raamah Group",
    loopCaption: "Strategy deck & content architecture",
    timeline: "Week 1–2 onboarding · Ongoing monthly sprints",
    overview:
      "Every strong feed starts before a camera turns on. We audit your category, map audience attention hooks, lock monthly narrative pillars, and build an approval-ready calendar so there are zero guesswork days.",
  },
  {
    id: "social-media",
    title: "Social media",
    description:
      "Calendars, captions, posting and replies that keep your pages active.",
    deliverables: [
      "Instagram, Facebook & LinkedIn",
      "Captions, hashtags & posting",
      "Comments, DMs & monthly reports",
    ],
    image: "/posters/stogus-coffee.jpg",
    video: "/videos/stogus-coffee.mp4",
    clientLabel: "Stogus Coffee",
    loopCaption: "Daily publishing & community management",
    timeline: "Always-on retainer · Weekly cadence",
    overview:
      "Consistency builds compound recall. We write crisp copy in your brand voice, schedule across Instagram, LinkedIn, and Facebook at peak windows, engage comments and DMs, and send plain-English monthly performance reviews.",
  },
  {
    id: "shoots",
    title: "Shoots",
    description:
      "Product, brand and reel shoots, planned, shot and edited ready to post.",
    deliverables: [
      "Product & lifestyle photography",
      "Reels & short-form video",
      "Editing & colour grading",
    ],
    image: "/posters/fashion-bts.jpg",
    video: "/videos/fashion-bts.mp4",
    clientLabel: "On-Set Studio BTS",
    loopCaption: "Studio lighting, framing & colour grade",
    timeline: "Pre-production · Shoot days · 5-day edit turnaround",
    overview:
      "From architectural walk-throughs and tabletop spice styling to founder studio days, our crew handles moodboards, lighting, direction, rhythmic editing, sound design, and unified colour grading under one roof.",
  },
  {
    id: "design",
    title: "Design",
    description:
      "Logos, brand kits, templates and print that stay consistent everywhere.",
    deliverables: [
      "Logo & brand identity",
      "Post & carousel templates",
      "Brochures, packaging & print",
    ],
    image: "/posters/dlore-fashion.jpg",
    video: "/videos/dlore-fashion.mp4",
    clientLabel: "D'lore Studio",
    loopCaption: "Identity systems, packaging & print",
    timeline: "2–4 weeks for identity · Ongoing brand support",
    overview:
      "Your digital grid and physical touchpoints should look unmistakably yours. We design brand marks, modular carousel systems, packaging lines, and architectural brochures built with typographic restraint.",
  },
];

export const SERVICES_LIST: ServiceItem[] = RAW_SERVICES_LIST.map((service) => ({
  ...service,
  image: mediaUrl(service.image),
  video: service.video ? mediaUrl(service.video) : undefined,
}));

export const IMPACT_STATS: ImpactStat[] = [
  { value: 8, suffix: "+", label: "YEARS IN THE AIR" },
  { value: 120, suffix: "+", label: "BRANDS MANAGED" },
  { value: 3000, suffix: "+", label: "REELS CREATED" },
];

export const HOW_WE_FLY = {
  label: "06 / how we fly",
  headline: "Five rules every Digibird.in project follows.",
  rules: [
    {
      index: "01",
      title: "Brand first, trends second",
      description: "We follow trends only when they fit who you are.",
    },
    {
      index: "02",
      title: "Made for the scroll",
      description: "Every frame is shot and designed to stop a thumb.",
    },
    {
      index: "03",
      title: "One team, start to finish",
      description:
        "Strategy, shoot and design talk to each other, not past each other.",
    },
    {
      index: "04",
      title: "No surprises",
      description: "You approve the calendar before anything goes live.",
    },
    {
      index: "05",
      title: "Report what matters",
      description:
        "Monthly numbers that tie back to your goals, in plain words.",
    },
  ] as RuleItem[],
};

export const WHY_DIGIBIRD = {
  label: "07 / why digibird.in",
  lead: "Eight years, 120+ brands and 3000+ reels later, we know what makes people stop scrolling. ",
  faded:
    "From real-estate launches to spice brands, we bring the same care to every post we put out.",
  wordHighlights: ["120+", "3000+", "stop scrolling", "spice brands"],
  cta: "Work with us →",
};

export const CONTACT_SPEC = {
  label: "/ let's talk",
  headline: "Let's fly the Digibird.in way.",
  lead: "Tell us about your brand. We reply to every enquiry within two working days.",
  needs: ["Strategy", "Social media", "Shoots", "Design"],
  budgetRanges: [
    "Under ₹50,000 / month",
    "₹50,000 – ₹1,00,000 / month",
    "₹1,00,000 – ₹2,50,000 / month",
    "₹2,50,000+ / month (Full retainer + shoots)",
    "One-off shoot or branding project",
  ],
};

export const FOOTER_SPEC = {
  pages: [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "Agency", href: "/agency" },
    { label: "Contact", href: "/contact" },
  ],
  social: [
    { label: "Instagram", href: "https://www.instagram.com/digibird.in" },
    { label: "LinkedIn", href: "https://share.google/QQ07jAo7LnNTKnApb" },
    { label: "YouTube", href: "https://www.youtube.com/@digibirdin" },
    { label: "Facebook", href: "https://www.facebook.com/digibird.in/" },
  ],
  legal: [
    { label: "Privacy policy", href: "/privacy-policy" },
    { label: "Terms", href: "/terms" },
  ],
};
