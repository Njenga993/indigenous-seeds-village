import { Link } from "react-router-dom";
import Banner from "../../components/Banner";
import Picture from "../../components/Picture";
import { experiences } from "../../data/experiences";

const Experiences = () => (
  <>
    <Banner title="Spend the day outside" image="farm-walk" alt="Visitors walking with a host through coffee and banana plants" tone="leaf">
      <p>Eight guided things to do, from sunrise birding to stories by the fire. Book them with your room or on their own.</p>
    </Banner>

    <div className="wrap section trips">
      {experiences.map((x) => (
        <article key={x.id} id={x.id} className="trip">
          <Picture name={x.image} alt={x.alt} sizes="(min-width: 900px) 42vw, 100vw" />
          <div>
            <h2>{x.title}</h2>
            <p>{x.text}</p>
            <dl className="facts">
              <div><dt>When</dt><dd>{x.when}</dd></div>
              <div><dt>Length</dt><dd>{x.time}</dd></div>
              <div><dt>Effort</dt><dd>{x.effort}</dd></div>
            </dl>
            <details>
              <summary>What is included and what to bring</summary>
              <div className="two">
                <ul aria-label="Included">{x.includes.map((i) => <li key={i}>{i}</li>)}</ul>
                <div>
                  <p>Bring:</p>
                  <ul>{x.bring.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              </div>
            </details>
            <Link to={`/booking?experience=${encodeURIComponent(x.title)}`} className="btn">Add to a stay</Link>
          </div>
        </article>
      ))}
    </div>

    <section className="night-field">
      <div className="wrap section ask">
        <h2>Something else in mind?</h2>
        <p>We plan custom days for schools, families, companies and celebrations.</p>
        <Link to="/contact" className="btn btn--light">Ask us</Link>
      </div>
    </section>
  </>
);

export default Experiences;
