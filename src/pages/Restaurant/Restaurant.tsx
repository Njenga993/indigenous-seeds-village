import Banner from "../../components/Banner";
import MenuBoard from "../../components/MenuBoard";
import Picture from "../../components/Picture";
import { site, whatsappLink } from "../../data/site";

const Restaurant = () => (
  <>
    <Banner title="Eat what the garden grows" image="dining" alt="Wooden tables and chairs in the thatched dining room" tone="maize">
      <p>Our kitchen cooks with vegetables from our own beds and from farmers in the Seed Savers Network.</p>
      <dl className="hours">
        <div><dt>Breakfast</dt><dd>6:00 to 10:00 am</dd></div>
        <div><dt>Lunch</dt><dd>12:00 to 3:00 pm</dd></div>
        <div><dt>Dinner</dt><dd>6:00 to 9:30 pm</dd></div>
      </dl>
    </Banner>

    <section id="menu" className="wrap section">
      <h2>The menu</h2>
      <MenuBoard />
    </section>

    <section className="plates">
      <Picture name="fish" alt="Whole fried tilapia with greens, ugali and sauce" sizes="(min-width: 900px) 25vw, 50vw" />
      <Picture name="githeri" alt="A pan of githeri with maize, beans and avocado" sizes="(min-width: 900px) 25vw, 50vw" />
      <Picture name="samosas" alt="A plate of samosas, plantain, beans and bites" sizes="(min-width: 900px) 25vw, 50vw" />
      <Picture name="juice" alt="Two glasses of fresh mango juice" sizes="(min-width: 900px) 25vw, 50vw" />
    </section>

    <section className="wrap section seats">
      <h2>Where to sit</h2>
      <div className="seats__grid">
        <article>
          <Picture name="dining-table" alt="A table in the main dining room" sizes="(min-width: 900px) 33vw, 100vw" />
          <h3>Main dining room</h3>
          <p>Up to 60 guests, for every day and for families.</p>
        </article>
        <article>
          <Picture name="garden-arch" alt="A leafy arch opening onto the garden lawn" sizes="(min-width: 900px) 33vw, 100vw" />
          <h3>Garden terrace</h3>
          <p>Up to 40 guests, best at breakfast and sunset.</p>
        </article>
        <article>
          <Picture name="cottage-table" alt="A long table set for a private meal" sizes="(min-width: 900px) 33vw, 100vw" />
          <h3>Private dining room</h3>
          <p>Up to 12 guests, for celebrations and business dinners.</p>
        </article>
      </div>
    </section>

    <section className="night-field">
      <div className="wrap section ask">
        <h2>Reserve a table</h2>
        <p>Tell us your numbers and any dietary needs. We can cook vegetarian, vegan, gluten-free, nut-free and dairy-free, and there is a children's menu.</p>
        <div className="actions">
          <a className="btn btn--light" href={whatsappLink("Hello, I would like to reserve a table at Indigenous Seeds Village.")} target="_blank" rel="noopener noreferrer">Reserve on WhatsApp</a>
          <a className="link" href={site.phone.href}>Call {site.phone.text}</a>
        </div>
      </div>
    </section>
  </>
);

export default Restaurant;
