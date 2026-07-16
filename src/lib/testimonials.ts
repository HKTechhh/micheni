export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  location: string;
}

// TODO(victor): replace with real client testimonials once collected.
export const testimonials: Testimonial[] = [
  {
    quote:
      "Victor completed our subdivision survey professionally and delivered ahead of schedule.",
    author: "J. Kariuki",
    role: "Landowner",
    location: "Meru",
  },
  {
    quote:
      "The GIS maps produced were exactly what our county planning team needed for the water project.",
    author: "P. Otieno",
    role: "County Planner",
    location: "Kisumu",
  },
  {
    quote:
      "Accurate, honest, and easy to work with. Our topographic survey came back detailed and on time.",
    author: "S. Mutai",
    role: "Civil Engineer",
    location: "Nakuru",
  },
];
