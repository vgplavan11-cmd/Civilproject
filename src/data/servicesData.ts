export interface CivilService {
  id: string;
  title: string;
  shortDesc: string;
  image: string;
}

export const civilServices: CivilService[] = [
  {
    id: "residential-building-construction",
    title: "Residential Building Construction",
    shortDesc:
      "Complete residential home construction tailored to your family's requirements, plot size, and budget with quality workmanship.",
    image: "/images/portfolio/duplex-staircase.jpg",
  },
  {
    id: "commercial-building-construction",
    title: "Commercial Building Construction",
    shortDesc:
      "Functional commercial spaces, halls, and office buildings executed with proper structural planning and durable finishes.",
    image: "/images/portfolio/hall-exterior.jpg",
  },
  {
    id: "house-renovation",
    title: "House Renovation",
    shortDesc:
      "Thoughtful remodeling, structural upgrades, and layout improvements to modernize and extend the life of existing homes.",
    image: "/images/portfolio/courtyard-foyer.jpg",
  },
  {
    id: "interior-and-exterior-work",
    title: "Interior and Exterior Work",
    shortDesc:
      "Custom woodwork, modular kitchens, false ceilings, elevation facades, and outdoor courtyard finishing.",
    image: "/images/portfolio/office-reception.jpg",
  },
  {
    id: "painting-and-finishing",
    title: "Painting and Finishing",
    shortDesc:
      "Smooth wall putty, interior and exterior weather-resistant painting, tiling, and clean architectural detailing.",
    image: "/images/portfolio/kitchen-modular.jpg",
  },
  {
    id: "electrical-and-plumbing-work",
    title: "Electrical and Plumbing Work",
    shortDesc:
      "Safe concealed wiring, lighting layouts, CPVC/UPVC piping, and modern sanitary fixture installations.",
    image: "/images/portfolio/bath-slate.jpg",
  },
  {
    id: "construction-project-management",
    title: "Construction Project Management",
    shortDesc:
      "End-to-end site coordination, stage-wise scheduling, quality supervision, and transparent progress reporting.",
    image: "/images/portfolio/ms-hall-plaque.jpg",
  },
  {
    id: "construction-material-management",
    title: "Construction Material Management",
    shortDesc:
      "Procurement and verification of reliable cement, steel, bricks, timber, and finishing materials with zero wastage.",
    image: "/images/portfolio/teak-entrance.jpg",
  },
];
