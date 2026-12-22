import { useState } from "react";
import { Link } from "react-router-dom";
import { maxGroup, spaces } from "../data/spaces";
import Picture from "./Picture";

/** Slide to a group size and see which spaces and layouts hold it. */
const SpaceFinder = () => {
  const [people, setPeople] = useState(40);
  return (
    <div>
      <div className="finder">
        <label htmlFor="people">How many people are you bringing?</label>
        <output htmlFor="people">{people}</output>
        <input id="people" type="range" min={5} max={maxGroup} step={5} value={people} onChange={(e) => setPeople(Number(e.target.value))} />
      </div>
      <div className="spaces">
        {spaces.map((s) => {
          const fits = s.layouts.some((l) => l.seats >= people);
          return (
            <article key={s.id} id={s.id} className={fits ? "space" : "space is-small"}>
              <Picture name={s.image} alt={s.alt} sizes="(min-width: 900px) 40vw, 100vw" />
              <div>
                <h3>{s.name}</h3>
                <p>{fits ? s.text : `Holds up to ${s.layouts[0].seats}, so it is too small for ${people}.`}</p>
                <ul className="layouts" aria-label="Layouts">
                  {s.layouts.map((l) => (
                    <li key={l.name} className={l.seats >= people ? "is-fit" : undefined}>
                      <strong>{l.seats}</strong> {l.name}
                      <span className="sr-only">{l.seats >= people ? ", fits your group" : ", too small"}</span>
                    </li>
                  ))}
                </ul>
                <p className="space__has">{s.has.join(", ")}.</p>
              </div>
            </article>
          );
        })}
      </div>
      <p><Link to={`/contact?people=${people}`} className="btn">Ask about {people} people</Link></p>
    </div>
  );
};

export default SpaceFinder;
