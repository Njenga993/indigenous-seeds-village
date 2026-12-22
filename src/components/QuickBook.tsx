import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { addDays, today } from "../services/dates";

/** Dates and guests, carried over to the booking page. */
const QuickBook = () => {
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const query = new URLSearchParams();
    new FormData(e.currentTarget).forEach((v, k) => v && query.set(k, String(v)));
    navigate(`/booking?${query}`);
  };

  return (
    <form className="quick wrap" onSubmit={onSubmit} aria-label="Check your dates">
      <label>
        Arriving
        <input type="date" name="checkIn" min={today()} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} suppressHydrationWarning />
      </label>
      <label>
        Leaving
        <input type="date" name="checkOut" min={checkIn ? addDays(checkIn, 1) : today()} suppressHydrationWarning />
      </label>
      <label>
        Adults
        <input type="number" name="adults" min="1" max="6" defaultValue="2" />
      </label>
      <button type="submit" className="btn">Choose a room</button>
    </form>
  );
};

export default QuickBook;
