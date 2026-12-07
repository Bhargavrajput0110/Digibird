import { mediaUrl } from "@/lib/media";

export interface NavItem {
  label: string;
  href: string;
}

export interface ProjectGalleryFrame {
  image: string;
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

export interface FieldItem {
  index: string;
  name: string;
  description: string;
  slug: string;
  sampleClients: string;
  focus: string;
  previewImage: string;
  previewVideo?: string;
  featuredProjectSlug: string;
}

export interface ReelShowcaseItem {
  id: string;
  client: string;
  sector: string;
  fieldSlug: string;
  title: string;
  poster: string;
  video: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  image: string;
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
        caption: "01 / Iced pour-over commercial key frame & glassware framing",
      },
      {
        image: "/posters/stogus-founder.jpg",
        caption: "02 / Espresso machine calibration & founder craft storytelling",
      },
    ],
  },
  {
    id: "spyran-masala",
    slug: "spyran-masala",
    title: "SPYRAN MASALA",
    category: "FMCG",
    tags: ["PACKAGING", "SHOOTS", "REELS"],
    image: "/images/project-spyran.webp",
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
        image: "/images/project-spyran.webp",
        caption: "01 / Whole spice provenance & tactile packaging composition",
      },
      {
        image: "/posters/spyran-masala.jpg",
        caption: "02 / Warm golden-hour chai narrative & emotional storytelling",
      },
      {
        image: "/posters/spyran-masala-2.jpg",
        caption: "03 / Kitchen ritual close-up & flavour-first framing",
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
        caption: "01 / High-rise slab walkthrough & Vadodara skyline framing",
      },
      {
        image: "/posters/raamah-construction.jpg",
        caption: "02 / Architectural linework reveal & landmark identity",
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
        caption: "01 / Dusk bonfire mood study & winter retreat framing",
      },
      {
        image: "/posters/basalt-paradise-2.jpg",
        caption: "02 / Golden evening resort atmosphere & guest pacing",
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
        image: "/posters/anmol-residences.jpg",
        caption: "01 / Project engineer site review & floor-plan walkthrough",
      },
      {
        image: "/posters/anmol-construction.jpg",
        caption: "02 / Raw concrete machinery texture & branded closing slate",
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
        caption: "01 / Studio lookbook direction & monochrome lighting test",
      },
      {
        image: "/posters/dlore-fashion-2.jpg",
        caption: "02 / Editorial title slate & D'lore brand mark reveal",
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
    })),
  })
);

const RAW_REEL_ARCHIVE: ReelShowcaseItem[] = [
  {
    id: "reel-marathon",
    client: "MG Vadodara Marathon",
    sector: "EVENTS",
    fieldSlug: "events",
    title: "Kit Expo & Runner Community Highlights",
    poster: "/posters/mg-vadodara-marathon.jpg",
    video: "/videos/mg-vadodara-marathon.mp4",
  },
  {
    id: "reel-credai",
    client: "CREDAI Vadodara Navratri",
    sector: "EVENTS",
    fieldSlug: "events",
    title: "Aerial Garba Fireworks & Night Energy",
    poster: "/posters/credai-navratri.jpg",
    video: "/videos/credai-navratri.mp4",
  },
  {
    id: "reel-fairfield",
    client: "Fairfield by Marriott Vadodara",
    sector: "HOSPITALITY",
    fieldSlug: "hospitality",
    title: "Teal Dining & Sunday Brunch Experience",
    poster: "/posters/fairfield-marriott.jpg",
    video: "/videos/fairfield-marriott.mp4",
  },
  {
    id: "reel-lvp",
    client: "Laxmi Vilas Palace",
    sector: "HOSPITALITY",
    fieldSlug: "hospitality",
    title: "Heritage Grounds & Celebration Films",
    poster: "/posters/laxmi-vilas-palace.jpg",
    video: "/videos/laxmi-vilas-palace.mp4",
  },
  {
    id: "reel-bacnbasil",
    client: "Bac'n Basil Pizza",
    sector: "F&B",
    fieldSlug: "f-and-b",
    title: "Tabletop Craft & Artisan Kitchen Reel",
    poster: "/posters/bacn-basil-pizza.jpg",
    video: "/videos/bacn-basil-pizza.mp4",
  },
  {
    id: "reel-parth",
    client: "Parth School Junior",
    sector: "EDUCATION",
    fieldSlug: "education",
    title: "Student Excursion & Campus Story Reel",
    poster: "/posters/parth-school-junior.jpg",
    video: "/videos/parth-school-junior.mp4",
  },
  {
    id: "reel-kalaravkar",
    client: "JP Kalaravkar",
    sector: "ENTERTAINMENT",
    fieldSlug: "entertainment",
    title: "Gopal Maro — Single Launch Promo Film",
    poster: "/posters/jp-kalaravkar.jpg",
    video: "/videos/jp-kalaravkar.mp4",
  },
  {
    id: "reel-aesthetique",
    client: "Aesthetique",
    sector: "HEALTHCARE",
    fieldSlug: "healthcare",
    title: "Specialist Clinic FAQ & Patient Education",
    poster: "/posters/aesthetique-clinic.jpg",
    video: "/videos/aesthetique-clinic.mp4",
  },
  {
    id: "reel-stogus-founder",
    client: "Stogus Coffee",
    sector: "PERSONAL BRANDING",
    fieldSlug: "personal-branding",
    title: "Barista Extraction & Founder Craft",
    poster: "/posters/stogus-founder.jpg",
    video: "/videos/stogus-founder.mp4",
  },
  {
    id: "reel-krishnapatel",
    client: "Krishna Patel Interiors",
    sector: "CONSTRUCTION & ENGINEERING",
    fieldSlug: "construction-engineering",
    title: "Joinery Craft & Site Execution Detail",
    poster: "/posters/krishna-patel-interiors.jpg",
    video: "/videos/krishna-patel-interiors.mp4",
  },
  {
    id: "reel-raamah-build",
    client: "Raamah Group",
    sector: "CONSTRUCTION & ENGINEERING",
    fieldSlug: "construction-engineering",
    title: "Blueprint Reveal & Structural Scale",
    poster: "/posters/raamah-construction.jpg",
    video: "/videos/raamah-construction.mp4",
  },
  {
    id: "reel-anmol-res",
    client: "Anmol Construction",
    sector: "REAL ESTATE",
    fieldSlug: "real-estate",
    title: "Site Engineer Walkthrough & Plan Quality",
    poster: "/posters/anmol-residences.jpg",
    video: "/videos/anmol-residences.mp4",
  },
];

export const REEL_ARCHIVE: ReelShowcaseItem[] = RAW_REEL_ARCHIVE.map(
  (item) => ({
    ...item,
    poster: mediaUrl(item.poster),
    video: mediaUrl(item.video),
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
    description: "MG Vadodara Marathon · CREDAI Navratri · Stogus & D'lore",
    slug: "events",
    sampleClients: "MG Vadodara Marathon, CREDAI Vadodara Navratri, Stogus Coffee & D'lore",
    focus: "Drone celebration films, expo coverage, same-day reels & event identity",
    previewImage: "/posters/credai-navratri.jpg",
    previewVideo: "/videos/credai-navratri.mp4",
    featuredProjectSlug: "dlore",
  },
  {
    index: "02",
    name: "F&B",
    description: "Stogus Coffee · Bac'n Basil Pizza · Jagdish",
    slug: "f-and-b",
    sampleClients: "Stogus Coffee, Bac'n Basil Pizza & Jagdish",
    focus: "Appetite-first food styling, pour reels, menu launches & festive packs",
    previewImage: "/posters/stogus-coffee.jpg",
    previewVideo: "/videos/stogus-coffee.mp4",
    featuredProjectSlug: "stogus-coffee",
  },
  {
    index: "03",
    name: "Hospitality",
    description: "Basalt Paradise · Fairfield by Marriott · Laxmi Vilas Palace",
    slug: "hospitality",
    sampleClients: "Basalt Paradise Resort & Spa, Fairfield by Marriott Vadodara & Laxmi Vilas Palace",
    focus: "Atmosphere-led resort films, culinary brunch campaigns & royal wedding reels",
    previewImage: "/posters/basalt-paradise.jpg",
    previewVideo: "/videos/basalt-paradise.mp4",
    featuredProjectSlug: "basalt-paradise",
  },
  {
    index: "04",
    name: "Education",
    description: "Parth School Junior · Parth Institute",
    slug: "education",
    sampleClients: "Parth School Junior & Parth Institute",
    focus: "Campus excursion stories, student life reels & admission campaigns",
    previewImage: "/posters/parth-school-junior.jpg",
    previewVideo: "/videos/parth-school-junior.mp4",
    featuredProjectSlug: "anmol-construction",
  },
  {
    index: "05",
    name: "Entertainment",
    description: "JP Kalaravkar · Anmol Construction & Live Promos",
    slug: "entertainment",
    sampleClients: "JP Kalaravkar & live concert promotional films",
    focus: "Music release teasers, artist spotlights & high-impact ticket promos",
    previewImage: "/posters/jp-kalaravkar.jpg",
    previewVideo: "/videos/jp-kalaravkar.mp4",
    featuredProjectSlug: "dlore",
  },
  {
    index: "06",
    name: "Real Estate",
    description: "Raamah Group · Anmol Construction · Sherwood",
    slug: "real-estate",
    sampleClients: "Raamah Group, Anmol Construction & Sherwood",
    focus: "Architectural films, site progress reels, brochures & lead campaigns",
    previewImage: "/posters/raamah-group.jpg",
    previewVideo: "/videos/raamah-group.mp4",
    featuredProjectSlug: "raamah-group",
  },
  {
    index: "07",
    name: "Personal Branding",
    description: "Krishna Patel · Stogus Coffee · Raamah · D'lore",
    slug: "personal-branding",
    sampleClients: "Krishna Patel, Stogus Coffee, Raamah Group & D'lore founders",
    focus: "Founder authority storytelling, studio craft reels & voice positioning",
    previewImage: "/posters/stogus-founder.jpg",
    previewVideo: "/videos/stogus-founder.mp4",
    featuredProjectSlug: "stogus-coffee",
  },
  {
    index: "08",
    name: "Construction & Engineering",
    description: "Anmol Construction · Raamah Group · An Uneven Product · Krishna Patel",
    slug: "construction-engineering",
    sampleClients: "Anmol Construction, Raamah Group, An Uneven Product & Krishna Patel Interiors",
    focus: "On-site milestone documentation, interior craftsmanship & structural builds",
    previewImage: "/posters/anmol-construction.jpg",
    previewVideo: "/videos/anmol-construction.mp4",
    featuredProjectSlug: "anmol-construction",
  },
  {
    index: "09",
    name: "Healthcare",
    description: "Aesthetique Plastic & Cosmetic Surgery",
    slug: "healthcare",
    sampleClients: "Aesthetique Clinic — patient education & specialist reels",
    focus: "Doctor FAQ storytelling, patient trust films & clear educational visuals",
    previewImage: "/posters/aesthetique-clinic.jpg",
    previewVideo: "/videos/aesthetique-clinic.mp4",
    featuredProjectSlug: "basalt-paradise",
  },
  {
    index: "10",
    name: "Fashion & Lifestyle",
    description: "D'lore & lifestyle studio collections",
    slug: "fashion-lifestyle",
    sampleClients: "D'lore",
    focus: "Lookbook shoots, monochrome campaign films & seasonal feed curation",
    previewImage: "/posters/dlore-fashion.jpg",
    previewVideo: "/videos/dlore-fashion.mp4",
    featuredProjectSlug: "dlore",
  },
  {
    index: "11",
    name: "FMCG",
    description: "Spyran Masala · heritage spices & pantry staples",
    slug: "fmcg",
    sampleClients: "Spyran Masala",
    focus: "Packaging systems, shelf-appeal product shoots & narrative reel engines",
    previewImage: "/images/project-spyran.webp",
    previewVideo: "/videos/spyran-masala.mp4",
    featuredProjectSlug: "spyran-masala",
  },
];

export const FIELDS_LIST: FieldItem[] = RAW_FIELDS_LIST.map((field) => ({
  ...field,
  previewImage: mediaUrl(field.previewImage),
  previewVideo: field.previewVideo ? mediaUrl(field.previewVideo) : undefined,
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
    image: "/images/service-strategy.webp",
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
    image: "/images/service-social.webp",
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
    image: "/images/service-shoots.webp",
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
    image: "/images/service-design.webp",
    loopCaption: "Identity systems, packaging & print",
    timeline: "2–4 weeks for identity · Ongoing brand support",
    overview:
      "Your digital grid and physical touchpoints should look unmistakably yours. We design brand marks, modular carousel systems, packaging lines, and architectural brochures built with typographic restraint.",
  },
];

export const SERVICES_LIST: ServiceItem[] = RAW_SERVICES_LIST.map((service) => ({
  ...service,
  image: mediaUrl(service.image),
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
    { label: "Instagram", href: "https://instagram.com/digibird.in" },
    { label: "LinkedIn", href: "https://linkedin.com/company/digibird" },
    { label: "YouTube", href: "https://youtube.com/@digibird" },
  ],
  legal: [
    { label: "Privacy policy", href: "/privacy-policy" },
    { label: "Terms", href: "/terms" },
  ],
};
