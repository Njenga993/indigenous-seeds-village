import Banner from "../../components/Banner";
import Picture from "../../components/Picture";
import { site } from "../../data/site";

const promises = [
  { title: "Keep seed alive", text: "We protect indigenous varieties and show guests what each one is for." },
  { title: "Work with neighbours", text: "We buy from local farmers and hire from the communities around us." },
  { title: "Share what we know", text: "Every tour, meal and workshop is a chance to learn something you can take home." },
  { title: "Tread lightly", text: "Solar power, harvested rainwater, compost and as little single-use plastic as possible." },
];

const About = () => (
  <>
    <Banner title="A seed bank with rooms" image="lounge-tower" alt="The green two-storey lounge building under a blue sky" tone="sprig">
      <p>We began as a place to conserve seed. Then people wanted to stay.</p>
    </Banner>

    <section className="wrap section story">
      <h2>How it grew</h2>
      <div>
        <p>
          Indigenous Seeds Village started as a demonstration site for seed
          conservation. Visitors came to see the work, and we found that the
          best way to protect indigenous knowledge was to share it: to let
          people taste it, plant it and sleep beside it.
        </p>
        <p>
          Today the village has guest rooms, a restaurant, gardens and meeting
          spaces. It is an initiative of Seed Savers Network Kenya, which
          connects farmers, researchers and communities to keep traditional
          seed in use.
        </p>
        <a href={site.network} className="link" target="_blank" rel="noopener noreferrer">Visit Seed Savers Network Kenya</a>
      </div>
    </section>

    <section className="wide">
      <Picture name="seed-bank" alt="The seed bank, its wooden shelves lined with labelled jars" sizes="100vw" />
    </section>

    <section className="wrap section">
      <h2>What we hold to</h2>
      <div className="promises">
        {promises.map((p) => (
          <section key={p.title}><h3>{p.title}</h3><p>{p.text}</p></section>
        ))}
      </div>
    </section>
  </>
);

export default About;
