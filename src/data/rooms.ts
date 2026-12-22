import type { ImageName } from "./images";

export type Room = {
  id: string;
  name: string;
  short: string;
  price: number;
  bed: string;
  guests: number;
  size: string;
  view: string;
  count: number;
  photos: { image: ImageName; alt: string }[];
  has: string[];
};

export const rooms: Room[] = [
  {
    id: "standard-single",
    name: "Standard Single Room",
    short: "A quiet garden-facing room for one, with a desk and everything you need.",
    price: 6500,
    bed: "1 single bed",
    guests: 1,
    size: "24 m²",
    view: "Garden view",
    count: 8,
    photos: [
      { image: "room-red", alt: "Room with a white bed, writing desk and red rug on a stone floor" },
      { image: "room-red-wide", alt: "The same room seen from the washbasin" },
    ],
    has: ["En-suite bathroom", "Hot shower", "Writing desk", "Wardrobe", "Mosquito net", "Daily housekeeping", "Drinking water"],
  },
  {
    id: "standard-double",
    name: "Standard Double Room",
    short: "Room for two, with a sitting area and big windows onto the garden.",
    price: 8500,
    bed: "1 double bed",
    guests: 2,
    size: "32 m²",
    view: "Garden view",
    count: 5,
    photos: [
      { image: "room-pink", alt: "Double bed, desk and armchair in a timber-ceilinged room" },
      { image: "room-stone", alt: "Double bed under tall timber windows" },
    ],
    has: ["En-suite bathroom", "Hot shower", "Sitting area", "Writing desk", "Wardrobe", "Mosquito net", "Daily housekeeping", "Extra pillows and blankets"],
  },
  {
    id: "family-cottage",
    name: "Family Cottage",
    short: "A standalone cottage with its own veranda, for families of three or small groups.",
    price: 12000,
    bed: "1 double and 1 single bed",
    guests: 3,
    size: "45 m²",
    view: "Panoramic garden view",
    count: 2,
    photos: [
      { image: "cottage-kitchen", alt: "Cottage dining table and kitchen with a stone floor" },
      { image: "cottage-table", alt: "The cottage table seen from the living side" },
      { image: "room-lime", alt: "A lime-green bedroom with a reading chair" },
    ],
    has: ["En-suite bathroom", "Hot shower", "Private veranda", "Sitting area", "Mosquito nets", "Daily housekeeping", "Children's books and games"],
  },
  {
    id: "executive-suite",
    name: "Executive Suite",
    short: "Our largest room, with a separate living area and a private terrace.",
    price: 18000,
    bed: "1 king-size bed",
    guests: 2,
    size: "60 m²",
    view: "Lake and garden view",
    count: 1,
    photos: [
      { image: "room-lime-bed", alt: "Large bed in a bright green room with a woven headboard" },
      { image: "room-lime-bath", alt: "The en-suite bathroom beside the bed" },
    ],
    has: ["En-suite bathroom with bathtub", "Rainfall shower", "Living area", "Private terrace", "Mini library", "Coffee and tea station", "Bathrobes", "Welcome drink"],
  },
];

export const ksh = (n: number) => `KSh ${n.toLocaleString("en-US")}`;

export const amenities = ["Free Wi-Fi", "Parking", "Restaurant", "Indigenous gardens", "Laundry service", "24/7 security"];

export const policies = [
  { title: "Arriving and leaving", items: ["Check in from 12:00 pm", "Check out by 10:00 am", "Early or late times on request"] },
  { title: "If plans change", items: ["Free cancellation up to 48 hours before arrival", "50% charge between 24 and 48 hours before", "Full charge if you do not arrive", "Special rates are non-refundable"] },
  { title: "Children", items: ["Children of all ages are welcome", "Under 5s stay free", "Baby cots at no charge", "Extra beds on request"] },
  { title: "House rules", items: ["No smoking inside rooms", "Quiet hours from 10:00 pm to 6:00 am", "No pets", "Visitors welcome in common areas"] },
];
