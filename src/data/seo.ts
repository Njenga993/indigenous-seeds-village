export type PageMeta = { title: string; description: string; canonical: string };
const page = (canonical: string, title: string, description: string): PageMeta => ({ canonical, title, description });

export const pageMeta: Record<string, PageMeta> = {
  "/": page("/", "Indigenous Seeds Village | Rooms, food and farm life near Lake Elementaita, Gilgil", "Stay beside a living seed bank in Gilgil, Nakuru County. Self-contained rooms from KSh 6,500, garden food, farm experiences and conference space for up to 120."),
  "/about": page("/about", "About | Indigenous Seeds Village, Gilgil", "How a seed conservation site became a place to stay. Indigenous Seeds Village is an initiative of Seed Savers Network Kenya."),
  "/accommodation": page("/accommodation", "Rooms and prices | Indigenous Seeds Village, Gilgil", "Self-contained rooms near Lake Elementaita: singles KSh 6,500, doubles KSh 8,500, family cottages KSh 12,000 and a suite at KSh 18,000 a night."),
  "/restaurant": page("/restaurant", "Restaurant and menu | Indigenous Seeds Village, Gilgil", "Read the full menu with prices. Tilapia, githeri, managu, fresh juices and more, served daily near Lake Elementaita."),
  "/experiences": page("/experiences", "Experiences | Indigenous Seeds Village, Gilgil", "Seed bank tours, farm mornings, bird watching at Lake Elementaita, cooking workshops, cultural evenings and more."),
  "/agritourism": page("/agritourism", "Agritourism in Kenya | Indigenous Seeds Village and Seed Savers Network", "Farm-based travel with Seed Savers Network Kenya: a fellowship from USD 433, learning exchanges for institutions, and small-group stays from USD 70 a day."),
  "/conference": page("/conference", "Conferences and retreats | Indigenous Seeds Village, Gilgil", "Three meeting spaces for 12 to 120 people near Lake Elementaita, with catering, rooms and team building."),
  "/gallery": page("/gallery", "Photos | Indigenous Seeds Village, Gilgil", "Look around the rooms, lounge, restaurant, gardens, meeting spaces and seed bank."),
  "/contact": page("/contact", "Contact and directions | Indigenous Seeds Village, Gilgil", "Call or WhatsApp +254 712 451 777. Off the Nakuru to Nairobi highway, near Lake Elementaita."),
  "/booking": page("/booking", "Book your stay | Indigenous Seeds Village, Gilgil", "Choose your room and dates, see the estimated total and send your booking request on WhatsApp."),
};

export const notFoundMeta = page("/", "Page not found | Indigenous Seeds Village", "This page does not exist.");
export const metaFor = (path: string) => pageMeta[path.replace(/\/+$/, "") || "/"] ?? notFoundMeta;
