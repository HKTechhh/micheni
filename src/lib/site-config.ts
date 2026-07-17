export const site = {
  name: "Victor Geospatial",
  shortName: "Victor Geospatial",
  role: "Geospatial Information Science Professional",
  tagline: "Accurate Surveying & GIS Solutions for Smarter Land Decisions",
  intro:
    "I'm Victor Mwirigi, a Geospatial Information Science professional providing reliable surveying, GIS mapping, land subdivision, topographic surveys, and geospatial consulting services across Kenya.",
  // TODO(victor): replace with your real contact details
  phone: "+254 700 000 000",
  whatsapp: "254700000000",
  email: "victor@example.com",
  officeLocation: "Nairobi, Kenya",
  serviceArea: "Kenya (all 47 counties on request)",
  hqCoords: { lat: -1.286389, lng: 36.817223 },
  socials: {
    linkedin: "https://linkedin.com/in/victor-mwirigi",
    twitter: "https://twitter.com/",
    instagram: "https://instagram.com/",
  },
  hero: {
    headline: "Accurate Surveying & GIS Solutions for Smarter Land Decisions",
    sub: "Land surveys, GIS mapping, subdivision, topography, and geospatial consulting — delivered with precision, across Kenya.",
  },
  cta: {
    primary: "Request a Quote",
    secondary: "View My Work",
  },
} as const;

export type SiteConfig = typeof site;
