export type ProjectCategory =
  | "Interiors"
  | "Waterproofing"
  | "Construction"
  | "Renovation";

export type Project = {
  id: string;
  title: string;
  location: string;
  category: ProjectCategory;
  image: string;
  description: string;
};

export const featuredProjects: Project[] = [
  {
    id: "sunlit-apartment",
    title: "A softer kind of city living",
    location: "Inspiration · Interior design",
    category: "Interiors",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    description:
      "A visual reference: warm wood, quiet neutrals and considered details bring a calm, personal rhythm to this living space.",
  },
  {
    id: "terrace-protection",
    title: "Protection that lasts beyond the monsoon",
    location: "Inspiration · Waterproofing",
    category: "Waterproofing",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    description:
      "A visual reference: carefully prepared surfaces and considered waterproofing help protect a home from the elements.",
  },
  {
    id: "thoughtful-renovation",
    title: "A fresh start, built to feel like home",
    location: "Inspiration · Renovation",
    category: "Renovation",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    description:
      "A visual reference for a renovation: better flow, natural light and everyday functionality for a much-loved home.",
  },
  {
    id: "modern-residence",
    title: "A home shaped around the everyday",
    location: "Inspiration · Construction",
    category: "Construction",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
    description:
      "A visual reference: clear planning and thoughtful finishes for a home made for modern family life.",
  },
  {
    id: "refined-living-room",
    title: "The quiet beauty of natural textures",
    location: "Inspiration · Interior design",
    category: "Interiors",
    image:
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=85",
    description:
      "A visual reference: natural stone, tactile fabrics and a restrained palette give a living space a personal feel.",
  },
  {
    id: "bathroom-waterproofing",
    title: "The right details, behind every finish",
    location: "Inspiration · Waterproofing",
    category: "Waterproofing",
    image:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=85",
    description:
      "A visual reference: thoughtful wet-area preparation can help protect beautiful bathroom finishes.",
  },
];
