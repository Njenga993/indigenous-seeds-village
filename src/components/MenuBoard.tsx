import { useState } from "react";
import { menu } from "../data/menu";

const MenuBoard = () => {
  const [open, setOpen] = useState(menu[0].id);
  return (
    <div className="menu">
      <div className="tabs" role="group" aria-label="Menu sections">
        {menu.map((p) => (
          <button key={p.id} type="button" aria-pressed={p.id === open} onClick={() => setOpen(p.id)}>{p.label}</button>
        ))}
      </div>
      {menu.map((p) => (
        <div key={p.id} className="menu__groups" hidden={p.id !== open}>
          {p.groups.map((g) => (
            <section key={g.title}>
              <h3>{g.title}</h3>
              <dl>
                {g.dishes.map(([name, price]) => (
                  <div key={name}><dt>{name}</dt><dd>{price}</dd></div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      ))}
      <p className="menu__note">
        Prices in Kenyan shillings.{" "}
        <a href="/docs/indigenous-seeds-village-menu.pdf" className="link">Download the printed menu (PDF, 2 MB)</a>
      </p>
    </div>
  );
};

export default MenuBoard;
