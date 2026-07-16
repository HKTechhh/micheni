import type { LucideIcon } from "lucide-react";
import {
  Ruler,
  Mountain,
  SplitSquareHorizontal,
  FileText,
  Map,
  Plane,
  Satellite,
  LayoutGrid,
  Layers,
  BarChart3,
  Route,
  Printer,
  Compass,
  Radar,
} from "lucide-react";

export type ServiceCategory = "Surveying" | "GIS" | "Mapping" | "Consulting";

export interface Service {
  slug: string;
  title: string;
  category: ServiceCategory;
  icon: LucideIcon;
  short: string;
  who: string;
  timeline: string;
}

export const services: Service[] = [
  {
    slug: "land-boundary-surveys",
    title: "Land Boundary Surveys",
    category: "Surveying",
    icon: Ruler,
    short:
      "Precise establishment and re-establishment of legal land boundaries with certified beacons.",
    who: "Landowners, buyers, developers resolving boundary disputes.",
    timeline: "3–7 days",
  },
  {
    slug: "topographic-surveys",
    title: "Topographic Surveys",
    category: "Surveying",
    icon: Mountain,
    short:
      "Detailed contour, elevation, and feature mapping for construction and design projects.",
    who: "Architects, civil engineers, developers.",
    timeline: "5–10 days",
  },
  {
    slug: "land-subdivision",
    title: "Land Subdivision",
    category: "Surveying",
    icon: SplitSquareHorizontal,
    short:
      "Legal subdivision of parcels with mutation plans, ready for county registration.",
    who: "Estate owners, families dividing inheritance, developers.",
    timeline: "2–6 weeks (includes approvals)",
  },
  {
    slug: "mutation-plans",
    title: "Mutation Plans",
    category: "Surveying",
    icon: FileText,
    short:
      "Preparation and submission of mutation plans for land registry updates.",
    who: "Landowners after subdivision, amalgamation, or transfer.",
    timeline: "1–3 weeks",
  },
  {
    slug: "gis-mapping",
    title: "GIS Mapping",
    category: "GIS",
    icon: Map,
    short:
      "Custom GIS maps and spatial databases for planning, analysis, and reporting.",
    who: "NGOs, county governments, planners, researchers.",
    timeline: "1–4 weeks depending on scope",
  },
  {
    slug: "drone-mapping",
    title: "Drone Mapping",
    category: "Mapping",
    icon: Plane,
    short:
      "High-resolution aerial imagery, orthomosaics, and 3D terrain models via UAV.",
    who: "Large-site surveyors, agri projects, real-estate marketing.",
    timeline: "3–10 days (weather dependent)",
  },
  {
    slug: "gps-data-collection",
    title: "GPS Data Collection",
    category: "Surveying",
    icon: Satellite,
    short:
      "Centimetre-grade GPS/GNSS data capture for control networks and asset mapping.",
    who: "Engineers, utilities, environmental studies.",
    timeline: "Per site — 1 day typical",
  },
  {
    slug: "site-planning",
    title: "Site Planning",
    category: "Consulting",
    icon: LayoutGrid,
    short:
      "Layout planning for residential, commercial, and mixed-use developments.",
    who: "Developers, homeowners, architects.",
    timeline: "1–3 weeks",
  },
  {
    slug: "digital-mapping",
    title: "Digital Mapping",
    category: "Mapping",
    icon: Layers,
    short:
      "Conversion of paper maps and legacy data into digital, GIS-ready formats.",
    who: "Firms modernising archives, government departments.",
    timeline: "Scope dependent",
  },
  {
    slug: "geospatial-data-analysis",
    title: "Geospatial Data Analysis",
    category: "GIS",
    icon: BarChart3,
    short:
      "Spatial analysis, suitability studies, and data-driven site selection.",
    who: "Investors, researchers, agri-tech, retail chains.",
    timeline: "1–4 weeks",
  },
  {
    slug: "road-water-alignment",
    title: "Road & Water Alignment Design",
    category: "Consulting",
    icon: Route,
    short:
      "Horizontal and vertical alignment design for roads, pipelines, and drainage.",
    who: "Contractors, county engineers, utility firms.",
    timeline: "2–6 weeks",
  },
  {
    slug: "map-printing",
    title: "Map Printing",
    category: "Mapping",
    icon: Printer,
    short:
      "High-quality large-format printing of cadastral, topo, and thematic maps.",
    who: "Field teams, offices, presentations.",
    timeline: "1–3 days",
  },
  {
    slug: "georeferencing",
    title: "Georeferencing",
    category: "GIS",
    icon: Compass,
    short:
      "Aligning scanned maps and imagery to real-world coordinate systems.",
    who: "Archives, planners, researchers with historical maps.",
    timeline: "Per file, quick turnaround",
  },
  {
    slug: "remote-sensing",
    title: "Remote Sensing Analysis",
    category: "GIS",
    icon: Radar,
    short:
      "Satellite imagery analysis for land cover, change detection, and monitoring.",
    who: "Agri, forestry, environmental, county planning.",
    timeline: "1–3 weeks",
  },
];

export const serviceCategories: ServiceCategory[] = [
  "Surveying",
  "GIS",
  "Mapping",
  "Consulting",
];

export const servicePillars: {
  category: ServiceCategory;
  title: string;
  blurb: string;
}[] = [
  {
    category: "Surveying",
    title: "Land Surveying",
    blurb:
      "Boundary, topographic, and subdivision surveys with certified accuracy.",
  },
  {
    category: "GIS",
    title: "GIS & Analysis",
    blurb:
      "Custom maps, spatial databases, and analysis that turn data into decisions.",
  },
  {
    category: "Mapping",
    title: "Mapping & Drone",
    blurb:
      "Aerial imagery, orthomosaics, digital and print maps for any scale.",
  },
  {
    category: "Consulting",
    title: "Planning & Consulting",
    blurb:
      "Site planning, alignment design, and geospatial advisory services.",
  },
];
