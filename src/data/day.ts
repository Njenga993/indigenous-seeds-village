import type { ImageName } from "./images";

/** What is on at the village, hour by hour. `tone` sets the hero colour in site.css. */
export type Moment = {
  hour: number;
  title: string;
  text: string;
  image: ImageName;
  alt: string;
  link: { to: string; label: string };
  tone: "dawn" | "morning" | "noon" | "gold" | "dusk" | "night";
};

export const firstHour = 6;
export const lastHour = 22;

export const moments: Moment[] = [
  { hour: 6, title: "Birds on the lake", text: "Guides leave early for Lake Elementaita, when flamingos and pelicans are most active.", image: "birding", alt: "A birdwatcher with binoculars as a flock passes at sunrise", link: { to: "/experiences#bird-watching", label: "Go bird watching" }, tone: "dawn" },
  { hour: 7, title: "Breakfast is on", text: "Porridge, eggs, sweet potatoes and fresh juice, served until 10.", image: "porridge", alt: "A bowl of millet porridge on a blue tray", link: { to: "/restaurant#menu", label: "Read the menu" }, tone: "dawn" },
  { hour: 8, title: "Hands in the soil", text: "Plant, weed and harvest with our farmers. What you pick goes to the kitchen.", image: "farm", alt: "A group planting in a tiered garden with a farmer", link: { to: "/experiences#farm-experience", label: "Join the farm" }, tone: "morning" },
  { hour: 9, title: "Inside the seed bank", text: "Shelf after shelf of indigenous seed, and the people who can tell you what each one is for.", image: "seed-bank", alt: "The seed bank, its wooden shelves lined with labelled jars", link: { to: "/experiences#seed-conservation-tour", label: "Tour the seed bank" }, tone: "morning" },
  { hour: 12, title: "Your room is ready", text: "Check in from midday, drop your bags and find the garden path.", image: "rooms-outside", alt: "Green guest rooms behind flowering shrubs and a stone path", link: { to: "/accommodation", label: "Choose a room" }, tone: "noon" },
  { hour: 13, title: "Lunch under the thatch", text: "Tilapia, githeri, managu and ugali in a dining room open to the trees.", image: "dining", alt: "Wooden tables and chairs in the thatched dining room", link: { to: "/restaurant", label: "See the restaurant" }, tone: "noon" },
  { hour: 14, title: "Cook what grows here", text: "An afternoon workshop with sorghum, millet and garden greens. You eat what you make.", image: "cooking", alt: "A visitor and a host preparing food in a village kitchen", link: { to: "/experiences#indigenous-food-workshop", label: "Join the workshop" }, tone: "noon" },
  { hour: 16, title: "Upstairs with a view", text: "Tea in the lounge, with timber seats, open sides and hills all around.", image: "lounge", alt: "The upstairs timber lounge with cushioned seats and open views", link: { to: "/gallery", label: "Look around" }, tone: "gold" },
  { hour: 18, title: "Last light", text: "The best hour for a camera, or for sitting still.", image: "sunset", alt: "Someone resting under a parasol, silhouetted by an orange sunset", link: { to: "/experiences#photography-tours", label: "Take a photo walk" }, tone: "dusk" },
  { hour: 19, title: "Dinner, then stories", text: "Dinner runs until 9:30. On Thursdays and Sundays there is music and storytelling by the fire.", image: "buffet", alt: "The serving counter with the dining room beyond", link: { to: "/experiences#cultural-evenings", label: "See cultural evenings" }, tone: "dusk" },
  { hour: 21, title: "Quiet hours", text: "Quiet from 10 at night to 6 in the morning. Sleep well.", image: "room-stone", alt: "A white double bed under timber windows", link: { to: "/booking", label: "Book your stay" }, tone: "night" },
];

export const momentAt = (hour: number): Moment =>
  moments.reduce((found, m) => (m.hour <= hour ? m : found), moments[0]);

export const clock = (hour: number) => {
  const h = hour % 12 === 0 ? 12 : hour % 12;
  return `${h}:00 ${hour < 12 ? "am" : "pm"}`;
};
