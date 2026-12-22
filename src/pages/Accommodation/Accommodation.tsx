import { Link } from "react-router-dom";
import Banner from "../../components/Banner";
import RoomPhotos from "../../components/RoomPhotos";
import { amenities, ksh, policies, rooms } from "../../data/rooms";

const Accommodation = () => (
  <>
    <Banner title="Rooms in the garden" image="rooms-outside" alt="Green guest rooms behind flowering shrubs and a stone path" tone="sprig">
      <p>Every room is self-contained, with its own bathroom and hot shower.</p>
      <ul className="jump">
        {rooms.map((r) => (
          <li key={r.id}><a href={`#${r.id}`}><span>{r.name}</span><strong>{ksh(r.price)}</strong></a></li>
        ))}
      </ul>
    </Banner>

    {rooms.map((r) => (
      <section key={r.id} id={r.id} className="room">
        <RoomPhotos room={r} />
        <div className="room__text">
          <h2>{r.name}</h2>
          <p>{r.short}</p>
          <p className="room__price"><strong>{ksh(r.price)}</strong> a night</p>
          <dl className="facts">
            <div><dt>Bed</dt><dd>{r.bed}</dd></div>
            <div><dt>Sleeps</dt><dd>{r.guests}</dd></div>
            <div><dt>Size</dt><dd>{r.size}</dd></div>
            <div><dt>Outlook</dt><dd>{r.view}</dd></div>
          </dl>
          <details>
            <summary>What is in the room</summary>
            <ul>{r.has.map((h) => <li key={h}>{h}</li>)}</ul>
          </details>
          <Link to={`/booking?room=${r.id}`} className="btn">Book this room</Link>
        </div>
      </section>
    ))}

    <section className="night-field">
      <div className="wrap section">
        <h2>Good to know</h2>
        <p className="lead">Included for every guest: {amenities.join(", ").replace(/, ([^,]*)$/, " and $1").toLowerCase().replace("wi-fi", "Wi-Fi")}.</p>
        <div className="policies">
          {policies.map((p) => (
            <section key={p.title}>
              <h3>{p.title}</h3>
              <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Accommodation;
