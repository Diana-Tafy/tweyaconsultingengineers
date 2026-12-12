import {
  Building2,
  Cable,
  Cog,
  DraftingCompass,
  Route,
  type LucideIcon,
} from "lucide-react";

export const contact = {
  address: "Erf 4425, Diaz Street, Suiderhof, Windhoek, Namibia, 9000",
  phone: "+264 61 236 889",
  phoneHref: "tel:+26461236889",
  whatsapp: "https://wa.me/26461236889",
  email: "admin@tweyace.com",
  website: "tweyace.com",
  linkedin: "https://www.linkedin.com/company/tweya-consulting-engineers/",
  facebook: "https://www.facebook.com/profile.php?id=100090059241783",
} as const;

export const announcement =
  "Our office is closed from 10 December 2026 and re-opens on 4 January 2027. Wishing you a blessed festive season.";

const unsplash = (id: string, width = 1800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const images = {
  hero: unsplash("photo-1504307651254-35680f356dfd", 2200),
  about: unsplash("photo-1581094794329-c8112a89af12"),
  civil: unsplash("photo-1541888946425-d81bb19240f5"),
  electrical: unsplash("photo-1621905251189-08b45d6a269e"),
  structural: unsplash("photo-1487958449943-2429e8be8625"),
  transport: unsplash("photo-1503387762-592deb58ef4e"),
  mechanical: unsplash("photo-1565793298595-6a879b1d9492"),
  water: unsplash("photo-1585704032915-c3400ca199e7"),
  energy: unsplash("photo-1509391366360-2e959784a276"),
  namibia: unsplash("photo-1547471080-7cc2caa01a7e"),
  blueprint: unsplash("photo-1503387762-592deb58ef4e"),
} as const;

export type Service = {
  id: "civil" | "electrical" | "structural" | "transport" | "mechanical";
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  summary: string;
  description: string;
  capabilities: string[];
  image: string;
  imageAlt: string;
};

export const services: Service[] = [
  {
    id: "civil",
    title: "Civil Engineering",
    shortTitle: "Civil",
    icon: DraftingCompass,
    summary: "Practical infrastructure solutions shaped around site, budget and long-term performance.",
    description:
      "From first feasibility to construction support, we help turn complex site requirements into buildable, durable infrastructure.",
    capabilities: [
      "Bulk earthworks and site development",
      "Stormwater drainage and flood management",
      "Water supply and sanitation infrastructure",
      "Construction supervision and quality assurance",
    ],
    image: images.civil,
    imageAlt: "Engineers reviewing work on a civil construction site",
  },
  {
    id: "electrical",
    title: "Electrical Engineering",
    shortTitle: "Electrical",
    icon: Cable,
    summary: "Safe, efficient power and building services designed for dependable everyday operation.",
    description:
      "We coordinate electrical systems with architecture, structure and operations to deliver safe installations that are straightforward to maintain.",
    capabilities: [
      "MV and LV distribution design",
      "Building electrical and lighting systems",
      "Solar PV and energy efficiency assessments",
      "Testing, inspection and commissioning support",
    ],
    image: images.electrical,
    imageAlt: "Electrical engineer inspecting a distribution panel",
  },
  {
    id: "structural",
    title: "Structural Engineering",
    shortTitle: "Structural",
    icon: Building2,
    summary: "Elegant, efficient structures resolved down to the last connection and detail.",
    description:
      "Our structural approach balances safety, material efficiency and constructability, from early concept options through detailed documentation.",
    capabilities: [
      "Concrete, steel, masonry and timber design",
      "Structural assessments and strengthening",
      "Foundation and retaining structure design",
      "Site inspections and construction support",
    ],
    image: images.structural,
    imageAlt: "Contemporary multi-storey structural building facade",
  },
  {
    id: "transport",
    title: "Transport Engineering",
    shortTitle: "Transport",
    icon: Route,
    summary: "Connected roads and access solutions that move people and goods safely.",
    description:
      "We plan and design transport infrastructure around local movement patterns, safe access and whole-life value.",
    capabilities: [
      "Road geometric and pavement design",
      "Access, parking and circulation planning",
      "Traffic and transport impact assessments",
      "Non-motorised transport infrastructure",
    ],
    image: images.transport,
    imageAlt: "Road and bridge infrastructure under construction",
  },
  {
    id: "mechanical",
    title: "Mechanical Engineering",
    shortTitle: "Mechanical",
    icon: Cog,
    summary: "Building and industrial systems engineered for comfort, performance and resilience.",
    description:
      "We integrate mechanical systems into the wider project, with close attention to energy use, maintainability and reliable operation.",
    capabilities: [
      "HVAC and ventilation system design",
      "Pumping and pressurised water systems",
      "Fire protection engineering coordination",
      "Plant assessments and technical specifications",
    ],
    image: images.mechanical,
    imageAlt: "Mechanical plant and industrial engineering equipment",
  },
];

export type ProjectCategory = Service["id"];
export type Project = {
  id: number;
  title: string;
  category: ProjectCategory;
  discipline: string;
  location: string;
  client: string;
  scope: string;
  outcome: string;
  image: string;
  imageAlt: string;
};

// Replace every item below with an approved Tweya case study before launch.
export const projects: Project[] = [
  {
    id: 1,
    title: "Demo civil project",
    category: "civil",
    discipline: "Water & civil infrastructure",
    location: "Namibia — demo location",
    client: "Approved client details to be added",
    scope: "Placeholder scope: site infrastructure, drainage and construction support.",
    outcome: "Replace with a verified project outcome and measurable result.",
    image: images.water,
    imageAlt: "Placeholder image of water infrastructure installation",
  },
  {
    id: 2,
    title: "Demo electrical project",
    category: "electrical",
    discipline: "Power & renewable energy",
    location: "Namibia — demo location",
    client: "Approved client details to be added",
    scope: "Placeholder scope: electrical distribution and renewable energy design.",
    outcome: "Replace with a verified project outcome and measurable result.",
    image: images.energy,
    imageAlt: "Placeholder image of a solar energy installation",
  },
  {
    id: 3,
    title: "Demo structural project",
    category: "structural",
    discipline: "Buildings & structures",
    location: "Namibia — demo location",
    client: "Approved client details to be added",
    scope: "Placeholder scope: structural analysis, design and site inspections.",
    outcome: "Replace with a verified project outcome and measurable result.",
    image: images.structural,
    imageAlt: "Placeholder image of a contemporary building structure",
  },
  {
    id: 4,
    title: "Demo transport project",
    category: "transport",
    discipline: "Roads & access",
    location: "Namibia — demo location",
    client: "Approved client details to be added",
    scope: "Placeholder scope: road geometry, pavement and stormwater design.",
    outcome: "Replace with a verified project outcome and measurable result.",
    image: images.transport,
    imageAlt: "Placeholder image of road infrastructure works",
  },
  {
    id: 5,
    title: "Demo mechanical project",
    category: "mechanical",
    discipline: "Mechanical building services",
    location: "Namibia — demo location",
    client: "Approved client details to be added",
    scope: "Placeholder scope: HVAC, ventilation and plant coordination.",
    outcome: "Replace with a verified project outcome and measurable result.",
    image: images.mechanical,
    imageAlt: "Placeholder image of mechanical engineering plant",
  },
  {
    id: 6,
    title: "Demo civil project",
    category: "civil",
    discipline: "Site development",
    location: "Namibia — demo location",
    client: "Approved client details to be added",
    scope: "Placeholder scope: earthworks, servicing and construction supervision.",
    outcome: "Replace with a verified project outcome and measurable result.",
    image: images.civil,
    imageAlt: "Placeholder image of civil construction works",
  },
];

export const news = [
  {
    slug: "festive-season-office-hours",
    category: "Company update",
    title: "Festive season office hours",
    excerpt:
      "Our office closes on 10 December 2026 and re-opens on 4 January 2027. Wishing you a blessed festive season.",
    readTime: "1 min read",
    image: images.hero,
    imageAlt: "Construction site at sunset",
    body: [
      "Please note that the Tweya Consulting Engineers office will be closed from 10 December 2026 and will re-open on 4 January 2027.",
      "For enquiries during this period, email admin@tweyace.com and the team will respond when normal office operations resume. We wish you and your loved ones a peaceful and blessed festive season.",
    ],
  },
  {
    slug: "early-engineering-input",
    category: "Engineering insight",
    title: "Why early engineering input protects your budget",
    excerpt:
      "The most valuable cost decisions are often made before detailed design begins. Early coordination reduces late changes and uncertainty.",
    readTime: "4 min read",
    image: images.blueprint,
    imageAlt: "Architectural plans at a construction site",
    body: [
      "Early engineering input helps project teams test assumptions while changes are still relatively simple. Site constraints, servicing requirements and structural grids can all influence cost long before construction starts.",
      "A coordinated concept also gives quantity surveyors and project managers better information. The result is not only a clearer budget, but a design process with fewer surprises and better decisions at each stage.",
      "This article is general demo content for the Tweya website and can be replaced with an approved technical insight.",
    ],
  },
  {
    slug: "designing-for-local-conditions",
    category: "Engineering insight",
    title: "Designing for Namibia: local conditions matter",
    excerpt:
      "Climate, materials, maintenance and local construction knowledge belong in the design conversation from day one.",
    readTime: "4 min read",
    image: images.namibia,
    imageAlt: "Namibian landscape under a wide sky",
    body: [
      "Good engineering responds to place. In Namibia, solar exposure, temperature variation, water scarcity, dust and long distances between sites can all shape a robust solution.",
      "Local expertise means considering how a facility will be built, operated and maintained—not only how it looks on a drawing. Material selection and access to skills are part of whole-life performance.",
      "This article is general demo content for the Tweya website and can be replaced with an approved technical insight.",
    ],
  },
] as const;

export const vacancies = [
  {
    id: "civil-engineer-demo",
    title: "Civil Engineer",
    type: "Example vacancy · Full-time",
    location: "Windhoek · Demo listing",
    summary: "Replace this example with a verified vacancy, responsibilities and requirements.",
  },
  {
    id: "electrical-technician-demo",
    title: "Electrical Engineering Technician",
    type: "Example vacancy · Full-time",
    location: "Windhoek · Demo listing",
    summary: "Replace this example with a verified vacancy, responsibilities and requirements.",
  },
] as const;
