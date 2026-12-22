import Banner from "../../components/Banner";
import Picture from "../../components/Picture";
import { pathways, programmes } from "../../data/agritourism";
import { site, whatsappLink } from "../../data/site";

const mail = (subject: string) => `mailto:${site.visitsEmail}?subject=${encodeURIComponent(subject)}`;

const Agritourism = () => (
  <>
    <Banner title="Agritourism: where land speaks to people" image="harvest" alt="Two farmers in a green field holding a basket of harvested beans" tone="leaf">
      <p>
        Farm-based travel with Seed Savers Network Kenya. Save seed, cook and
        farm with the communities who keep Kenya's indigenous food alive.
      </p>
      <a href="#programmes" className="btn btn--light">See the programmes</a>
    </Banner>

    <section className="wrap section story">
      <h2>Travel that starts with a seed</h2>
      <div>
        <p>
          For generations, farmers across rural Kenya have kept indigenous
          crops, farming practices and ecological knowledge alive. Seed Savers
          Network has worked beside them since 2009.
        </p>
        <p>
          As a visitor you join real farm work, shared meals and community
          projects. Your visit supports seed sovereignty and rural livelihoods,
          and the village is your base.
        </p>
      </div>
    </section>

    <section className="paths">
      <Picture name="farm-walk" alt="Visitors walking with a host through coffee and banana plants" sizes="(min-width: 900px) 42vw, 100vw" />
      <div>
        <h2>What you can learn</h2>
        <dl>
          {pathways.map((p) => (
            <div key={p.title}><dt>{p.title}</dt><dd>{p.text}</dd></div>
          ))}
        </dl>
      </div>
    </section>

    <section id="programmes" className="wrap section">
      <h2>Three ways to join</h2>
      <div className="joins">
        {programmes.map((p) => (
          <article key={p.title}>
            <Picture name={p.image} alt={p.alt} sizes="(min-width: 900px) 33vw, 100vw" />
            <h3>{p.title}</h3>
            <p><strong>{p.who}</strong></p>
            <p>{p.text}</p>
            <dl className="facts">
              {p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            <a href={mail(`Agritourism enquiry: ${p.title}`)} className="link">Ask about this<span className="sr-only">: {p.title}</span></a>
          </article>
        ))}
      </div>
    </section>

    <section className="night-field">
      <div className="wrap section ask">
        <h2>Plan your visit</h2>
        <p>
          We recommend writing at least 2 weeks ahead. January to February and
          June to October are the driest months for time on the farm.
        </p>
        <div className="actions">
          <a className="btn btn--light" href={mail("Agritourism enquiry")}>Email {site.visitsEmail}</a>
          <a className="link" href={whatsappLink("Hello, I would like to ask about your agritourism programmes.")} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
        </div>
      </div>
    </section>
  </>
);

export default Agritourism;
