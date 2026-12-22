import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import Picture from "../../components/Picture";
import { ksh, rooms } from "../../data/rooms";
import { site, whatsappLink } from "../../data/site";
import { addDays, longDate, nightsBetween, today } from "../../services/dates";

const empty = {
  roomType: "", checkIn: "", checkOut: "", adults: "1", children: "0",
  firstName: "", lastName: "", email: "", phone: "", country: "Kenya",
  howDidYouHear: "", specialRequests: "",
};
type Fields = typeof empty;
type Errors = Partial<Record<keyof Fields, string>>;

const countries = ["Kenya", "Uganda", "Tanzania", "Rwanda", "Burundi", "Ethiopia", "Somalia", "South Sudan", "United Kingdom", "United States", "Germany", "France", "Other"];
const sources = [["google", "Google search"], ["social", "Social media"], ["friend", "Friend or family"], ["seedsavers", "Seed Savers Network"], ["returning", "I have stayed before"], ["other", "Other"]];

const check = (f: Fields): Errors => {
  const e: Errors = {};
  if (!f.roomType) e.roomType = "Choose a room.";
  if (!f.checkIn) e.checkIn = "Choose the day you arrive.";
  else if (f.checkIn < today()) e.checkIn = "This date has passed. Choose a later one.";
  if (!f.checkOut) e.checkOut = "Choose the day you leave.";
  else if (f.checkIn && f.checkOut <= f.checkIn) e.checkOut = "Choose a day after you arrive.";
  if (!f.firstName.trim()) e.firstName = "Enter your first name.";
  if (!f.lastName.trim()) e.lastName = "Enter your last name.";
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Enter an email address, like name@example.com.";
  if (!f.phone.trim()) e.phone = "Enter a phone number we can reach you on.";
  return e;
};

const Booking = () => {
  const [params] = useSearchParams();
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"filling" | "opened">("filling");
  const form = useRef<HTMLFormElement>(null);

  // Carry over anything chosen on another page.
  useEffect(() => {
    const room = rooms.find((r) => r.id === params.get("room"))?.id;
    const experience = params.get("experience");
    setFields((f) => ({
      ...f,
      roomType: room ?? f.roomType,
      checkIn: params.get("checkIn") ?? f.checkIn,
      checkOut: params.get("checkOut") ?? f.checkOut,
      adults: params.get("adults") ?? f.adults,
      specialRequests: experience ? `I would also like to book: ${experience}` : f.specialRequests,
    }));
  }, [params]);

  const room = rooms.find((r) => r.id === fields.roomType);
  const nights = nightsBetween(fields.checkIn, fields.checkOut);
  const total = room ? room.price * nights : 0;
  const guests = Number(fields.adults) + Number(fields.children);
  const tooMany = room && guests > room.guests;

  const set = (name: keyof Fields, value: string) => {
    setFields((f) => ({ ...f, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = check(fields);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    // Opens beside this page; if the browser blocks that, go straight there.
    const chat = window.open(whatsapp, "_blank");
    if (chat) chat.opener = null;
    else window.location.href = whatsapp;
    setStatus("opened");
    window.scrollTo(0, 0);
  };

  const people = (n: string, one: string, many: string) => `${n} ${n === "1" ? one : many}`;
  const source = sources.find(([v]) => v === fields.howDidYouHear)?.[1];

  // The whole request, written out as the guest's WhatsApp message.
  const request = [
    "Hello Indigenous Seeds Village, I would like to book a stay.",
    "",
    room && `*Room:* ${room.name} (${ksh(room.price)} a night)`,
    fields.checkIn && `*Arriving:* ${longDate(fields.checkIn)}`,
    fields.checkOut && `*Leaving:* ${longDate(fields.checkOut)}`,
    nights > 0 && `*Nights:* ${nights}`,
    `*Guests:* ${people(fields.adults, "adult", "adults")}${Number(fields.children) ? `, ${people(fields.children, "child", "children")}` : ""}`,
    total > 0 && `*Estimated total:* ${ksh(total)}`,
    "",
    `*Name:* ${fields.firstName} ${fields.lastName}`,
    `*Phone:* ${fields.phone}`,
    fields.email ? `*Email:* ${fields.email}` : null,
    `*Country:* ${fields.country}`,
    fields.specialRequests ? `*Requests:* ${fields.specialRequests}` : null,
    source && `*Heard about you from:* ${source}`,
  ].filter((line) => typeof line === "string").join("\n");
  const whatsapp = whatsappLink(request);

  const input = (name: keyof Fields, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="field">
      {label}
      <input
        name={name}
        value={fields[name]}
        onChange={(e) => set(name, e.target.value)}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
        {...props}
      />
      {errors[name] && <span className="field__error" id={`${name}-error`}>{errors[name]}</span>}
    </label>
  );

  if (status === "opened")
    return (
      <section className="wrap section sent">
        <h1>Now press send in WhatsApp</h1>
        <p className="lead">
          Your booking request is written and waiting in WhatsApp, {fields.firstName}.
          We receive it once you press send there, and we reply within 24 hours.
        </p>
        <div className="actions">
          <a className="btn" href={whatsapp} target="_blank" rel="noopener noreferrer">Open WhatsApp again</a>
          <button type="button" className="btn btn--plain" onClick={() => setStatus("filling")}>Change my details</button>
        </div>
        <p>No WhatsApp? Call <a href={site.phone.href}>{site.phone.text}</a>.</p>
      </section>
    );

  return (
    <section className="wrap section">
      <h1>Book your stay</h1>
      <p className="lead">Fill this in and we will write your WhatsApp message for you. You pay nothing now.</p>
      <form ref={form} className="book" onSubmit={onSubmit} noValidate>
        <div className="book__steps">
          <fieldset>
            <legend>Your room</legend>
            <div className="pick">
              {rooms.map((r) => (
                <label key={r.id}>
                  <input type="radio" name="roomType" value={r.id} checked={fields.roomType === r.id} onChange={() => set("roomType", r.id)} />
                  <Picture name={r.photos[0].image} alt="" sizes="(min-width: 900px) 22vw, 45vw" />
                  <strong>{r.name}</strong>
                  <span>{ksh(r.price)}, sleeps {r.guests}</span>
                </label>
              ))}
            </div>
            {errors.roomType && <p className="field__error">{errors.roomType}</p>}
          </fieldset>

          <fieldset className="grid">
            <legend>Your dates</legend>
            {input("checkIn", "Arriving", { type: "date", min: today(), suppressHydrationWarning: true })}
            {input("checkOut", "Leaving", { type: "date", min: fields.checkIn ? addDays(fields.checkIn, 1) : today(), suppressHydrationWarning: true })}
            {input("adults", "Adults", { type: "number", min: 1, max: 6 })}
            {input("children", "Children (under 5s stay free)", { type: "number", min: 0, max: 4 })}
          </fieldset>

          <fieldset className="grid">
            <legend>About you</legend>
            {input("firstName", "First name", { autoComplete: "given-name" })}
            {input("lastName", "Last name", { autoComplete: "family-name" })}
            {input("email", "Email (optional)", { type: "email", autoComplete: "email" })}
            {input("phone", "Phone", { type: "tel", autoComplete: "tel" })}
            <label className="field">
              Country
              <select name="country" value={fields.country} onChange={(e) => set("country", e.target.value)}>
                {countries.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label className="field">
              How did you hear about us?
              <select name="howDidYouHear" value={fields.howDidYouHear} onChange={(e) => set("howDidYouHear", e.target.value)}>
                <option value="">Choose one (optional)</option>
                {sources.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </label>
            <label className="field field--wide">
              Requests, dietary needs or accessibility needs
              <textarea name="specialRequests" rows={3} value={fields.specialRequests} onChange={(e) => set("specialRequests", e.target.value)} />
            </label>
          </fieldset>
        </div>

        <aside className="book__total" aria-label="Your stay">
          <h2>Your stay</h2>
          <dl>
            <div><dt>Room</dt><dd>{room?.name ?? "Not chosen yet"}</dd></div>
            <div><dt>Arriving</dt><dd>{longDate(fields.checkIn) || "Not chosen yet"}</dd></div>
            <div><dt>Leaving</dt><dd>{longDate(fields.checkOut) || "Not chosen yet"}</dd></div>
            <div><dt>Nights</dt><dd>{nights || "0"}</dd></div>
          </dl>
          <p className="book__sum" aria-live="polite">{total ? ksh(total) : "KSh 0"}</p>
          <p>Estimated total. We confirm the final price on WhatsApp.</p>
          {tooMany && <p className="book__note">This room sleeps {room.guests}. We may suggest a bigger room or a second one.</p>}
          <button type="submit" className="btn btn--light">Send on WhatsApp</button>
          <a className="link" href={site.phone.href}>Call {site.phone.text}</a>
        </aside>
      </form>
    </section>
  );
};

export default Booking;
