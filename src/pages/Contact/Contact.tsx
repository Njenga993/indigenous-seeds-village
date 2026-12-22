import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Picture from "../../components/Picture";
import { site, whatsappLink } from "../../data/site";

const Contact = () => {
  const [params] = useSearchParams();
  const [map, setMap] = useState(false);
  const people = params.get("people")?.replace(/\D/g, "");
  const message = people
    ? `Hello, I would like to ask about a conference or event for ${people} people.`
    : "Hello, I would like to ask about Indigenous Seeds Village.";

  return (
    <>
      <section className="wrap section reach">
        <h1>{people ? `Let's plan for ${people} people` : "Talk to us"}</h1>
        <p className="lead">Reception is open 24 hours. WhatsApp and phone are the quickest.</p>
        <ul className="reach__ways">
          <li><a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><strong>{site.phone.text}</strong></a></li>
          <li><a href={site.phone.href}><span>Call</span><strong>{site.phone.text}</strong></a></li>
          <li><a href={`mailto:${site.infoEmail}?body=${encodeURIComponent(message)}`}><span>Email, general</span><strong>{site.infoEmail}</strong></a></li>
          <li><a href={`mailto:${site.bookingEmail}`}><span>Email, reservations</span><strong>{site.bookingEmail}</strong></a></li>
        </ul>
      </section>

      <section className="find">
        <div className="find__map">
          {map ? (
            <iframe title="Map to Indigenous Seeds Village, Gilgil" src={site.mapEmbed} referrerPolicy="no-referrer-when-downgrade" />
          ) : (
            <>
              <Picture name="garden-arch" alt="A leafy arch opening onto the garden lawn" sizes="(min-width: 900px) 55vw, 100vw" />
              <button type="button" className="btn" onClick={() => setMap(true)}>Show the map</button>
            </>
          )}
        </div>
        <div className="find__text">
          <h2>Finding the village</h2>
          <p>Off the Nakuru to Nairobi highway in Gilgil, 2.5 km from Lake Elementaita.</p>
          <dl className="facts">
            <div><dt>Post</dt><dd>P.O. Box 334, 20166 Nakuru</dd></div>
            <div><dt>Check in</dt><dd>From 12:00 pm</dd></div>
            <div><dt>Check out</dt><dd>By 10:00 am</dd></div>
          </dl>
          <div className="actions">
            <a href={site.directions} target="_blank" rel="noopener noreferrer" className="btn">Get directions</a>
            <Link to="/booking" className="link">Book a room</Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
