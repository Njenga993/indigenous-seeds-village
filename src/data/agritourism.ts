import type { ImageName } from "./images";

export const pathways: { title: string; text: string }[] = [
  { title: "Seed sovereignty", text: "How farmers keep and share indigenous seed." },
  { title: "Agroecology", text: "Farming with biodiversity, soil and natural cycles." },
  { title: "Cooking and cuisine", text: "Traditional dishes, cooked with local farmers." },
  { title: "Community engagement", text: "Time with farmers, elders and local leaders." },
  { title: "Cultural exchange", text: "Food, farming rituals and oral history." },
  { title: "Permaculture", text: "Ecological design on working Kenyan farms." },
  { title: "Food sovereignty", text: "Communities deciding what they grow and eat." },
  { title: "Regenerative travel", text: "Visits that restore land and support livelihoods." },
];

export const programmes: { title: string; who: string; text: string; image: ImageName; alt: string; facts: [string, string][] }[] = [
  { title: "Global Fellowship", who: "Researchers, students and professionals", text: "Live with a host farming family, visit seed banks and join community meetings.", image: "seed-library", alt: "Visitors inside a seed library lined with jars and baskets", facts: [["Length", "2 weeks or more"], ["Group", "6 to 12 people"], ["Price", "From USD 433"]] },
  { title: "Learning Exchange", who: "Schools, universities and delegations", text: "Workshops, field visits to model farms and hands-on sessions with experts.", image: "visitors", alt: "International visitors listening during a farm tour", facts: [["Length", "2 to 4 hours, or a full day"], ["Group", "50 to 60 people"], ["Price", "Custom quote"]] },
  { title: "Solo and Small Group", who: "Individuals, couples and families", text: "A flexible stay of farming, seed work, food and guided walks, shaped around you.", image: "small-group", alt: "A guide with a small group among lush planting", facts: [["Length", "Half a day to several days"], ["Group", "1 person upwards"], ["Price", "USD 70 to 100 a day"]] },
];
