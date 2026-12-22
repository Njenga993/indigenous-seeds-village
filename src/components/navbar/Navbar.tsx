import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { to: "/accommodation", label: "Rooms" },
  { to: "/restaurant", label: "Restaurant" },
  { to: "/experiences", label: "Experiences" },
  { to: "/agritourism", label: "Agritourism" },
  { to: "/conference", label: "Conferences" },
  { to: "/gallery", label: "Photos" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="nav">
      <Link to="/" className="nav__logo" aria-label="Indigenous Seeds Village, home" onClick={close}>
        <img src="/logo.svg" alt="" width="1400" height="390" />
      </Link>
      <nav id="site-menu" className={open ? "nav__menu is-open" : "nav__menu"} aria-label="Main">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} viewTransition onClick={close}>{l.label}</NavLink>
        ))}
      </nav>
      <Link to="/booking" className="btn nav__book" onClick={close}>Book a room</Link>
      <button type="button" className="nav__toggle" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
    </header>
  );
};

export default Navbar;
