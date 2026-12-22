import { Link } from "react-router-dom";
import DayDial from "../../components/DayDial";
import Picture from "../../components/Picture";
import QuickBook from "../../components/QuickBook";
import { experiences } from "../../data/experiences";
import { ksh, rooms } from "../../data/rooms";

const favourites: [string, number][] = [
  ["Seed Village special githeri", 300],
  ["Whole tilapia, fried or stewed", 400],
  ["Whole fish in coconut sauce", 500],
  ["Sautéed managu", 100],
  ["Pumpkin chapati", 50],
  ["Dawa: ginger, cinnamon, lemon, honey", 100],
];

const Home = () => (
  <>
    <DayDial />
    <QuickBook />

    <section className="section">
      <div className="wrap head">
        <h2>Pick your room</h2>
        <Link to="/accommodation" className="link" viewTransition>Compare all rooms</Link>
      </div>
      <ul className="strip" tabIndex={0} aria-label="Rooms">
        {rooms.map((r) => (
          <li key={r.id}>
            <Link to={`/accommodation#${r.id}`}>
              <Picture name={r.photos[0].image} alt={r.photos[0].alt} sizes="(min-width: 900px) 38vw, 82vw" />
              <h3>{r.name}</h3>
              <p>{ksh(r.price)} a night, sleeps {r.guests}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>

    <section className="table-for">
      <Picture name="dining-table" alt="A polished wooden table in the open-sided dining room" sizes="(min-width: 900px) 50vw, 100vw" />
      <div className="table-for__menu">
        <h2>From the garden to this table</h2>
        <dl className="prices">
          {favourites.map(([name, price]) => (
            <div key={name}><dt>{name}</dt><dd>{price}</dd></div>
          ))}
        </dl>
        <p>Prices in KSh. Breakfast from 6, lunch from 12, dinner from 6.</p>
        <Link to="/restaurant#menu" className="btn btn--light">Read the full menu</Link>
      </div>
    </section>

    <section className="wrap section">
      <h2>Things to do while you are here</h2>
      <ul className="doing">
        {experiences.map((x) => (
          <li key={x.id}>
            <Link to={`/experiences#${x.id}`}>
              <span>{x.title}</span>
              <span>{x.when}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>

    <section className="agri">
      <Picture name="winnowing" alt="A farmer winnowing maize with a woven tray, grain in mid-air" sizes="100vw" />
      <div className="agri__card">
        <h2>Stay longer, learn more</h2>
        <p>Our agritourism programmes take you to working farms and seed banks across Nakuru, for half a day or several weeks.</p>
        <Link to="/agritourism" className="btn" viewTransition>Explore agritourism</Link>
      </div>
    </section>

    <section className="wrap section meet">
      <div>
        <h2>Bring your team</h2>
        <p>Three meeting spaces for up to 120 people, with catering from our kitchen and rooms on site.</p>
        <Link to="/conference" className="btn" viewTransition>Find a space</Link>
      </div>
      <Picture name="hall-seats" alt="The conference hall with a long U-shaped table and garden windows" sizes="(min-width: 900px) 58vw, 100vw" />
    </section>
  </>
);

export default Home;
