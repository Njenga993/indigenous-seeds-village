import Banner from "../../components/Banner";
import Picture from "../../components/Picture";
import SpaceFinder from "../../components/SpaceFinder";

const Conference = () => (
  <>
    <Banner title="Meet with the windows open" image="hall" alt="The conference hall set in a U-shape beneath timber ceiling panels" tone="sprig">
      <p>Three spaces near Lake Elementaita for workshops, retreats and celebrations, with food and rooms on site.</p>
    </Banner>

    <section className="wrap section">
      <h2>Find a space that fits</h2>
      <SpaceFinder />
    </section>

    <section className="extras">
      <article>
        <Picture name="buffet" alt="The serving counter with the dining room beyond" sizes="(min-width: 900px) 33vw, 100vw" />
        <h3>Catering</h3>
        <p>Coffee breaks, working lunches and gala dinners from our kitchen, with special diets catered for.</p>
      </article>
      <article>
        <Picture name="lawn" alt="A wide green lawn with a white tent" sizes="(min-width: 900px) 33vw, 100vw" />
        <h3>Team building</h3>
        <p>Farm challenges, cooking competitions, nature walks and seed planting.</p>
      </article>
      <article>
        <Picture name="lounge-wide" alt="The upstairs lounge with timber sofas" sizes="(min-width: 900px) 33vw, 100vw" />
        <h3>Staying over</h3>
        <p>Full-board packages with group room rates and one coordinator for your event.</p>
      </article>
    </section>
  </>
);

export default Conference;
