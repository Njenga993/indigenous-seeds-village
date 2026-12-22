import type { ImageName } from "./images";

export type Space = { id: string; name: string; text: string; image: ImageName; alt: string; layouts: { name: string; seats: number }[]; has: string[] };

export const spaces: Space[] = [
  { id: "main-hall", name: "Main Conference Hall", text: "Bright, wood-floored and flexible, with windows onto the gardens.", image: "hall-seats", alt: "The conference hall with a long U-shaped table and garden windows", layouts: [{ name: "Cocktail", seats: 120 }, { name: "Theatre", seats: 100 }, { name: "Banquet", seats: 80 }, { name: "Classroom", seats: 60 }, { name: "U-shape", seats: 40 }, { name: "Boardroom", seats: 30 }], has: ["projector and large screen", "sound system and wireless microphones", "Wi-Fi", "backup generator", "accessible entrance"] },
  { id: "garden", name: "Outdoor Conference Space", text: "Covered and open to the air, set in the gardens beside the restaurant.", image: "lawn-tents", alt: "White tents on the lawn surrounded by trees", layouts: [{ name: "Cocktail", seats: 80 }, { name: "Theatre", seats: 60 }, { name: "Classroom", seats: 40 }, { name: "Circle", seats: 30 }], has: ["shade structure", "portable projector and screen", "portable sound", "Wi-Fi", "evening lighting"] },
  { id: "meeting-room", name: "Meeting Room", text: "For boards, interviews and strategy sessions, next to the main hall.", image: "hall-tables", alt: "Tables set in a U-shape in a bright meeting room", layouts: [{ name: "Boardroom", seats: 20 }, { name: "U-shape", seats: 16 }, { name: "Classroom", seats: 15 }, { name: "Lounge", seats: 12 }], has: ["large screen", "video conferencing", "Wi-Fi", "whiteboard and flip charts", "printer access"] },
];

export const maxGroup = 120;
