import { Link, useLocation } from "react-router-dom";
import { site, whatsappLink } from "../../data/site";

const Footer = () => {
  const booking = useLocation().pathname.startsWith("/booking");
  return (
  <footer className="footer">
    {!booking && (
      <div className="wrap footer__top">
        <p className="footer__line">Come and stay where the seed is kept.</p>
        <Link to="/booking" className="btn btn--light">Book a room</Link>
      </div>
    )}
    <div className={booking ? "wrap footer__grid footer__grid--first" : "wrap footer__grid"}>
      <div>
        <img src="/logo-light.svg" alt="Indigenous Seeds Village" width="1400" height="390" loading="lazy" />
        <p>
          An initiative of{" "}
          <a href={site.network} target="_blank" rel="noopener noreferrer">Seed Savers Network Kenya</a>
        </p>
      </div>
      <nav aria-label="Footer">
        <Link to="/accommodation">Rooms</Link>
        <Link to="/restaurant">Restaurant</Link>
        <Link to="/experiences">Experiences</Link>
        <Link to="/agritourism">Agritourism</Link>
        <Link to="/conference">Conferences</Link>
        <Link to="/gallery">Photos</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <address>
        <a href={site.phone.href}>{site.phone.text}</a>
        <a href={whatsappLink("Hello, I would like to ask about Indigenous Seeds Village.")} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
        <a href={`mailto:${site.infoEmail}`}>{site.infoEmail}</a>
        <span>Off the Nakuru to Nairobi highway, near Lake Elementaita, Gilgil</span>
      </address>
    </div>
    <div className="wrap footer__base">
      <p>© {new Date().getFullYear()} Indigenous Seeds Village</p>
      <p>
        Developed by{" "}
        <a href="https://njenga993.github.io/kspace/" target="_blank" rel="noopener noreferrer">K-Space</a>
      </p>
    </div>
  </footer>
  );
};

export default Footer;
