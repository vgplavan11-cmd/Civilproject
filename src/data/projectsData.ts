export interface HouseModel {
  id: string;
  title: string;
  location: string;
  buildingType: "Residential Building" | "Commercial Building" | "House Renovation" | "Before & After";
  category: "completed" | "ongoing" | "residential" | "commercial" | "renovation" | "before-after";
  constructionArea: string;
  status: "Completed" | "Ongoing";
  description: string;
  image: string;
  galleryImages: string[];
  highlights: string[];
  scopeDetails: {
    structure: string;
    masonry: string;
    flooring: string;
    electricalPlumbing: string;
    finishing: string;
  };
}

export const houseProjects: HouseModel[] = [
  {
    id: "ms-hall-commercial",
    title: "M S Hall & Commercial Complex",
    location: "Madurai, Tamil Nadu",
    buildingType: "Commercial Building",
    category: "completed",
    constructionArea: "Multi-Purpose Hall & Reception",
    status: "Completed",
    description:
      "Complete commercial hall construction featuring a wide clear-span auditorium, false ceiling lighting, teakwood double doors, granite staircase, and landscaped foyer.",
    image: "/images/portfolio/ms-hall-plaque.jpg",
    galleryImages: [
      "/images/portfolio/ms-hall-plaque.jpg",
      "/images/portfolio/hall-exterior.jpg",
      "/images/portfolio/hall-interior.jpg",
      "/images/portfolio/teak-entrance.jpg",
    ],
    highlights: [
      "Clear-span main hall with acoustic ceiling",
      "Paved portico and exterior facade",
      "Custom teakwood and glass entrance doors",
      "Granite staircase and laser-cut jaali details",
    ],
    scopeDetails: {
      structure: "Reinforced concrete frame engineered for wide hall spans",
      masonry: "Precision brickwork with double-coat exterior and interior plaster",
      flooring: "Large-format polished vitrified tiles and granite steps",
      electricalPlumbing: "Concealed commercial lighting, fans, and utility plumbing",
      finishing: "Textured exterior elevation, teakwood joinery, and interior paint",
    },
  },
  {
    id: "modern-duplex-residence",
    title: "Modern Duplex Residence",
    location: "Madurai, Tamil Nadu",
    buildingType: "Residential Building",
    category: "residential",
    constructionArea: "Duplex Residential Home",
    status: "Completed",
    description:
      "Contemporary residential duplex featuring a double-height glass-railing staircase, modular gloss kitchen, custom backlit study workstation, and designer slate bathrooms.",
    image: "/images/portfolio/duplex-staircase.jpg",
    galleryImages: [
      "/images/portfolio/duplex-staircase.jpg",
      "/images/portfolio/kitchen-modular.jpg",
      "/images/portfolio/study-workstation.jpg",
      "/images/portfolio/bath-slate.jpg",
    ],
    highlights: [
      "Double-height foyer with glass & wood railing",
      "Modular high-gloss kitchen cabinetry",
      "Custom study desk with backlit display shelves",
      "Slate-finish designer bathroom & vanity",
    ],
    scopeDetails: {
      structure: "RCC framed duplex structure with cantilevered staircase",
      masonry: "Solid block walls with smooth wall putty finish",
      flooring: "Marble-finish vitrified flooring and wooden-plank bedroom tiles",
      electricalPlumbing: "Concealed modular wiring, LED cove lights, and premium sanitaryware",
      finishing: "Complete interior woodwork, false ceiling, and weather-coat paint",
    },
  },
  {
    id: "courtyard-teak-villa",
    title: "Courtyard & Teakwood Villa",
    location: "Madurai, Tamil Nadu",
    buildingType: "Residential Building",
    category: "completed",
    constructionArea: "Custom Residential Villa",
    status: "Completed",
    description:
      "Spacious residential courtyard home combining natural stone pathways, landscaped green pockets, folding teakwood glass doors, and bright indoor-outdoor living.",
    image: "/images/portfolio/courtyard-foyer.jpg",
    galleryImages: [
      "/images/portfolio/courtyard-foyer.jpg",
      "/images/portfolio/foyer-teak-doors.jpg",
      "/images/portfolio/teak-entrance.jpg",
    ],
    highlights: [
      "Open landscaped courtyard transition",
      "Full-span folding teakwood & glass doors",
      "Recessed ceiling lighting and wall sconces",
      "Anti-skid stone and vitrified courtyard flooring",
    ],
    scopeDetails: {
      structure: "Custom RCC frame with wide door lintels",
      masonry: "Thermal masonry with waterproofed courtyard perimeter",
      flooring: "High-gloss porcelain tiles paired with natural stepping stones",
      electricalPlumbing: "Concealed outdoor-rated lighting and courtyard drainage",
      finishing: "Polished natural teakwood doors and neutral matte interior paint",
    },
  },
  {
    id: "corporate-office-suite",
    title: "Corporate Office & Reception Suite",
    location: "Madurai, Tamil Nadu",
    buildingType: "Commercial Building",
    category: "commercial",
    constructionArea: "Commercial Office Interior",
    status: "Completed",
    description:
      "Modern corporate office fit-out including marble-clad reception counter with LED cove lighting, frosted glass meeting cabins, and executive conference space.",
    image: "/images/portfolio/office-reception.jpg",
    galleryImages: [
      "/images/portfolio/office-reception.jpg",
      "/images/portfolio/office-executive.jpg",
      "/images/portfolio/office-meeting.jpg",
      "/images/portfolio/reception-desk.jpg",
    ],
    highlights: [
      "Marble-textured reception counter with LED cove",
      "Acoustic frosted glass meeting partitions",
      "Track lighting and executive false ceiling",
      "Custom lounge seating and workstation layout",
    ],
    scopeDetails: {
      structure: "Commercial interior partitioning and ceiling framing",
      masonry: "Drywall and toughened glass acoustic partitions",
      flooring: "Seamless large-format gloss tile flooring",
      electricalPlumbing: "Track lights, linear LED strips, concealed power & AC ducting",
      finishing: "Textured accent walls, laminate cladding, and sleek glass hardware",
    },
  },
  {
    id: "retail-cafe-interior",
    title: "Commercial Cafe & Dining Fit-Out",
    location: "Madurai, Tamil Nadu",
    buildingType: "House Renovation",
    category: "renovation",
    constructionArea: "Commercial Renovation & Interior",
    status: "Completed",
    description:
      "Complete interior transformation of a commercial retail floorplate into a modern dining space with fluted black paneling, custom counters, and warm pendant lighting.",
    image: "/images/portfolio/cafe-interior.jpg",
    galleryImages: [
      "/images/portfolio/cafe-interior.jpg",
      "/images/portfolio/cafe-counter.jpg",
      "/images/portfolio/cafe-dining.jpg",
    ],
    highlights: [
      "Fluted matte black feature wall & backlit counter",
      "Full-height frosted glass storefront glazing",
      "Custom wood-and-steel dining furniture",
      "Warm pendant and ambient ceiling illumination",
    ],
    scopeDetails: {
      structure: "Interior structural remodeling and service counter framing",
      masonry: "Wall surface preparation and fluted panel cladding",
      flooring: "Polished marble-look tiles and wood-finish vinyl/tile zone",
      electricalPlumbing: "Commercial kitchen/washbasin plumbing and pendant circuits",
      finishing: "Two-tone matte paint, glass branding, and custom joinery",
    },
  },
  {
    id: "architectural-3d-elevation",
    title: "Contemporary Facade & Elevation Project",
    location: "Madurai, Tamil Nadu",
    buildingType: "Before & After",
    category: "ongoing",
    constructionArea: "3D Planning & Ongoing Execution",
    status: "Ongoing",
    description:
      "Architectural planning and ongoing structural execution featuring geometric jaali screens, stone cladding, landscaped boundary wall, and modern multi-volume facade.",
    image: "/images/portfolio/elevation-3d.jpg",
    galleryImages: [
      "/images/portfolio/elevation-3d.jpg",
      "/images/portfolio/hall-exterior.jpg",
      "/images/portfolio/ms-hall-plaque.jpg",
    ],
    highlights: [
      "3D architectural elevation & planning",
      "Geometric jaali screen for natural ventilation",
      "Natural stone cladding and boundary wall",
      "Step-by-step supervised site execution",
    ],
    scopeDetails: {
      structure: "Ongoing RCC column, beam, and multi-level elevation framing",
      masonry: "Exterior blockwork with architectural projections",
      flooring: "Planned heavy-duty exterior paving and interior vitrified tiles",
      electricalPlumbing: "Facade accent lighting conduits and rainwater drainage",
      finishing: "Stone cladding, exterior texture coat, and metal jaali installation",
    },
  },
];

export const galleryPhotos = [
  { src: "/images/portfolio/hall-exterior.jpg", title: "Commercial Exterior & Portico", category: "Final Building Appearance" },
  { src: "/images/portfolio/ms-hall-plaque.jpg", title: "M S Hall — Elite Home Construction", category: "Final Building Appearance" },
  { src: "/images/portfolio/elevation-3d.jpg", title: "3D Architectural Elevation Design", category: "Planning & Design" },
  { src: "/images/portfolio/duplex-staircase.jpg", title: "Double-Height Glass Staircase", category: "Flooring & Interior" },
  { src: "/images/portfolio/kitchen-modular.jpg", title: "Modular Gloss Kitchen", category: "Painting & Finishing" },
  { src: "/images/portfolio/study-workstation.jpg", title: "Custom Study & Backlit Shelving", category: "Interior Woodwork" },
  { src: "/images/portfolio/bath-slate.jpg", title: "Slate-Finish Bathroom & Plumbing", category: "Flooring & Plumbing" },
  { src: "/images/portfolio/courtyard-foyer.jpg", title: "Courtyard & Teak Folding Doors", category: "Final Building Appearance" },
  { src: "/images/portfolio/teak-entrance.jpg", title: "Teakwood Entrance & Granite Steps", category: "Finishing & Joinery" },
  { src: "/images/portfolio/hall-interior.jpg", title: "Auditorium Ceiling & Lighting", category: "Electrical & Plastering" },
  { src: "/images/portfolio/office-reception.jpg", title: "Marble Reception & LED Cove", category: "Commercial Interiors" },
  { src: "/images/portfolio/office-executive.jpg", title: "Executive Conference Suite", category: "Commercial Interiors" },
  { src: "/images/portfolio/cafe-counter.jpg", title: "Fluted Feature Wall & Counter", category: "Before & After" },
  { src: "/images/portfolio/cafe-interior.jpg", title: "Completed Commercial Dining Space", category: "Before & After" },
];
