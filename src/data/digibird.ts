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
    featuredProjectSlug: "vadodara-marathon",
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
    featuredProjectSlug: "stogus-coffee",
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
    featuredProjectSlug: "basalt-paradise",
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
