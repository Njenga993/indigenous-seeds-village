import { useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { clock, firstHour, lastHour, momentAt, moments } from "../data/day";
import { images } from "../data/images";
import Picture from "./Picture";

const nairobiHour = () =>
  Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hour12: false, timeZone: "Africa/Nairobi" }).format(new Date())) % 24;

const clamp = (h: number) => Math.min(lastHour, Math.max(firstHour, h));

/** Where the sun sits on its arc, in the SVG's own units. */
const sunAt = (hour: number) => {
  const t = (hour - firstHour) / (lastHour - firstHour);
  return { x: 20 + 960 * t, y: 128 - 108 * Math.sin(Math.PI * t) };
};

const arc = Array.from({ length: 33 }, (_, i) => sunAt(firstHour + i / 2))
  .map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
  .join("");

/** Fetch the photos either side, so the next step of the dial is instant. */
const preload = (hour: number) => {
  const at = moments.indexOf(momentAt(hour));
  for (const m of [moments[at - 1], moments[at + 1]]) {
    if (!m) continue;
    const img = new Image();
    const { widths } = images[m.image];
    img.sizes = "(min-width: 900px) 55vw, 100vw";
    img.srcset = widths.map((w) => `/img/${m.image}-${w}.avif ${w}w`).join(", ");
  }
};

const DayDial = () => {
  const [hour, setHour] = useState(9);
  const now = momentAt(hour);
  const sun = sunAt(hour);

  const go = (h: number) => {
    const next = clamp(h);
    setHour(next);
    preload(next);
  };

  return (
    <section className={`day day--${now.tone}`}>
      <div className="day__photo">
        <Picture key={now.image} name={now.image} alt={now.alt} sizes="(min-width: 900px) 55vw, 100vw" eager />
      </div>

      <div className="day__intro">
        <h1>Sleep beside a seed bank</h1>
        <p>Rooms, food and farm life near Lake Elementaita, in Gilgil.</p>
        <div className="actions">
          <Link to="/booking" className="btn">Book a room</Link>
          <Link to="/accommodation" className="link" viewTransition>From KSh 6,500 a night</Link>
        </div>
      </div>

      <div className="day__now" aria-live="polite">
        <p className="day__clock">{clock(hour)}</p>
        <div>
          <h2>{now.title}</h2>
          <p>{now.text}</p>
          <Link to={now.link.to} className="link">{now.link.label}</Link>
        </div>
      </div>

      <div className="day__dial" onPointerEnter={() => preload(hour)}>
        <svg viewBox="0 0 1000 150" preserveAspectRatio="none" aria-hidden="true">
          <path d={arc} vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="day__sun" style={{ "--x": `${sun.x / 10}%`, "--y": `${(sun.y / 150) * 100}%` } as CSSProperties} aria-hidden="true" />
        <input
          type="range"
          min={firstHour}
          max={lastHour}
          step={1}
          value={hour}
          aria-label="Time of day at the village"
          aria-valuetext={`${clock(hour)}, ${now.title}`}
          onChange={(e) => go(Number(e.target.value))}
        />
        <div className="day__hours">
          {[6, 10, 14, 18, 22].map((h) => (
            <button key={h} type="button" onClick={() => go(h)}>{clock(h).replace(":00", "")}</button>
          ))}
        </div>
        <p className="day__hint">
          Slide the sun through a day at the village, or{" "}
          <button type="button" onClick={() => go(nairobiHour())}>see what is on now</button>
        </p>
      </div>
    </section>
  );
};

export default DayDial;
