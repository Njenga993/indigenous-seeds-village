import { useState } from "react";
import Picture from "../../components/Picture";
import type { ImageName } from "../../data/images";

type Shot = { image: ImageName; caption: string; place: string };
const places = ["Everywhere", "Rooms", "Food and lounge", "Garden", "Seed bank", "Meetings"] as const;

const shots: Shot[] = [
  { image: "lounge", caption: "The upstairs lounge", place: "Food and lounge" },
  { image: "garden-arch", caption: "Through the arch to the lawn", place: "Garden" },
  { image: "seed-bank", caption: "The seed bank", place: "Seed bank" },
  { image: "room-pink", caption: "A double room", place: "Rooms" },
  { image: "dining", caption: "The dining room", place: "Food and lounge" },
  { image: "lounge-tower", caption: "The lounge from outside", place: "Food and lounge" },
  { image: "rooms-outside", caption: "Guest rooms in the garden", place: "Rooms" },
  { image: "hall-seats", caption: "The conference hall", place: "Meetings" },
  { image: "room-red", caption: "A single room with a desk", place: "Rooms" },
  { image: "restaurant-outside", caption: "The restaurant among the trees", place: "Food and lounge" },
  { image: "seed-trays", caption: "Indigenous seed on display", place: "Seed bank" },
  { image: "room-lime-bed", caption: "A green bedroom", place: "Rooms" },
  { image: "lawn-tents", caption: "Tents on the lawn", place: "Garden" },
  { image: "avocados", caption: "Avocados in the cold room", place: "Food and lounge" },
  { image: "cottage-kitchen", caption: "Inside the cottage", place: "Rooms" },
  { image: "gathering", caption: "A gathering on the lawn", place: "Garden" },
  { image: "seed-bank-banner", caption: "Jars, labelled and shelved", place: "Seed bank" },
  { image: "hall-tables", caption: "Set for a meeting", place: "Meetings" },
];

const Gallery = () => {
  const [place, setPlace] = useState<string>("Everywhere");
  const [current, setCurrent] = useState(shots[0]);
  const shown = shots.filter((s) => place === "Everywhere" || s.place === place);

  const choosePlace = (p: string) => {
    setPlace(p);
    setCurrent(shots.find((s) => p === "Everywhere" || s.place === p) ?? shots[0]);
  };
  const step = (by: number) => {
    const at = shown.indexOf(current);
    setCurrent(shown[(at + by + shown.length) % shown.length]);
  };

  return (
    <section className="look">
      <h1 className="wrap">Look around</h1>
      <div className="tabs wrap" role="group" aria-label="Choose a place">
        {places.map((p) => (
          <button key={p} type="button" aria-pressed={p === place} onClick={() => choosePlace(p)}>{p}</button>
        ))}
      </div>
      <figure className="look__stage">
        <Picture key={current.image} name={current.image} alt={current.caption} sizes="100vw" eager />
        <figcaption aria-live="polite">
          {current.caption}
          <span>
            <button type="button" onClick={() => step(-1)}>Back</button>
            <button type="button" onClick={() => step(1)}>Next</button>
          </span>
        </figcaption>
      </figure>
      <ul className="look__thumbs wrap">
        {shown.map((s) => (
          <li key={s.image}>
            <button type="button" aria-pressed={s === current} aria-label={s.caption} onClick={() => setCurrent(s)}>
              <Picture name={s.image} alt="" sizes="(min-width: 900px) 14vw, 30vw" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Gallery;
