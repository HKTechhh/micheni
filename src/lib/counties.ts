export interface CountyPin {
  name: string;
  lat: number;
  lng: number;
  project?: string;
}

// A sample of Kenyan counties with placeholder project labels.
// TODO(victor): replace project labels with real completed jobs.
export const counties: CountyPin[] = [
  { name: "Nairobi", lat: -1.2864, lng: 36.8172, project: "GIS mapping — commercial site" },
  { name: "Meru", lat: 0.0463, lng: 37.6559, project: "Land subdivision — 12 acres" },
  { name: "Kisumu", lat: -0.0917, lng: 34.7679, project: "County water alignment" },
  { name: "Nakuru", lat: -0.3031, lng: 36.08, project: "Topographic survey" },
  { name: "Mombasa", lat: -4.0435, lng: 39.6682, project: "Coastal drone mapping" },
  { name: "Eldoret", lat: 0.5143, lng: 35.2698, project: "Boundary re-establishment" },
  { name: "Nyeri", lat: -0.4201, lng: 36.9476, project: "Mutation plan" },
  { name: "Machakos", lat: -1.5177, lng: 37.2634, project: "Estate site planning" },
  { name: "Kericho", lat: -0.3689, lng: 35.2831, project: "Tea estate GIS" },
  { name: "Garissa", lat: -0.4536, lng: 39.6461, project: "Remote sensing analysis" },
  { name: "Kakamega", lat: 0.2827, lng: 34.7519, project: "Subdivision plan" },
  { name: "Kilifi", lat: -3.6305, lng: 39.8499, project: "Beach-front boundary" },
];
