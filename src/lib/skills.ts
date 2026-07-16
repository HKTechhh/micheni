export interface Skill {
  name: string;
  caption: string;
  category: "GIS" | "CAD" | "Field" | "Imagery";
}

export const skills: Skill[] = [
  {
    name: "ArcGIS Pro",
    caption: "Advanced GIS analysis, cartographic production, and 3D scenes.",
    category: "GIS",
  },
  {
    name: "QGIS",
    caption: "Open-source GIS workflows and plugin-based custom pipelines.",
    category: "GIS",
  },
  {
    name: "Civil 3D",
    caption: "Cross-section design for roads, drainage, and alignments.",
    category: "CAD",
  },
  {
    name: "AutoCAD",
    caption: "Precise 2D drafting for cadastral and site plans.",
    category: "CAD",
  },
  {
    name: "Google Earth Pro",
    caption: "Rapid site reconnaissance, KML production, and client walkthroughs.",
    category: "Imagery",
  },
  {
    name: "GPS / GNSS Equipment",
    caption: "RTK and static observations for centimetre-grade control.",
    category: "Field",
  },
];

export const whyChooseMe = [
  {
    title: "Accurate Measurements",
    body: "Certified equipment and calibrated workflows on every job.",
  },
  {
    title: "Modern GIS Technology",
    body: "Latest ArcGIS, QGIS, and drone pipelines — not paper-and-pen.",
  },
  {
    title: "Fast Turnaround",
    body: "Clear timelines communicated up front and honoured.",
  },
  {
    title: "Affordable Pricing",
    body: "Transparent quotes with no hidden costs.",
  },
  {
    title: "Professional Service",
    body: "Direct communication, respectful engagement, and reliability.",
  },
  {
    title: "Reliable Reports",
    body: "Clear, professional deliverables ready for county submission.",
  },
];
