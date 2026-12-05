export interface CivilService {
  id: string;
  title: string;
  shortDesc: string;
  image: string;
}

export const civilServices: CivilService[] = [
  {
    id: "residential-building-construction",
    title: "Residential Construction",
    shortDesc: "Custom homes built for your plot, budget, and lifestyle.",
    image: "/images/portfolio/duplex-staircase.jpg",
  },
  {
    id: "commercial-building-construction",
    title: "Commercial Construction",
    shortDesc: "Functional halls, offices, and commercial spaces.",
    image: "/images/portfolio/hall-exterior.jpg",
  },
  {
    id: "house-renovation",
    title: "House Renovation",
    shortDesc: "Structural upgrades and modern home remodeling.",
    image: "/images/portfolio/courtyard-foyer.jpg",
  },
  {
    id: "interior-and-exterior-work",
    title: "Interior & Exterior Work",
    shortDesc: "Modular kitchens, woodwork, facades, and courtyards.",
    image: "/images/portfolio/office-reception.jpg",
  },
  {
    id: "painting-and-finishing",
    title: "Painting & Finishing",
    shortDesc: "Smooth wall putty, tiling, and weather-coat painting.",
    image: "/images/portfolio/kitchen-modular.jpg",
  },
  {
    id: "electrical-and-plumbing-work",
    title: "Electrical & Plumbing",
    shortDesc: "Concealed wiring, lighting, and modern sanitary piping.",
    image: "/images/portfolio/bath-slate.jpg",
  },
  {
    id: "construction-project-management",
    title: "Project Management",
    shortDesc: "Stage-wise scheduling, supervision, and progress updates.",
    image: "/images/portfolio/ms-hall-plaque.jpg",
  },
  {
    id: "construction-material-management",
    title: "Material Management",
    shortDesc: "Reliable sourcing and site inventory control.",
    image: "/images/portfolio/teak-entrance.jpg",
  },
];
