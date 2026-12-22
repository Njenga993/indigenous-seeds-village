import type { ReactNode } from "react";
import type { ImageName } from "../data/images";
import Picture from "./Picture";

type Props = { title: string; image: ImageName; alt: string; tone?: "leaf" | "maize" | "sprig" | "night"; children?: ReactNode };

/** Page opening: a colour field with the photo running off the edge of the screen. */
const Banner = ({ title, image, alt, tone = "sprig", children }: Props) => (
  <section className={`banner banner--${tone}`}>
    <div className="banner__text">
      <h1>{title}</h1>
      {children}
    </div>
    <Picture name={image} alt={alt} sizes="(min-width: 900px) 55vw, 100vw" eager />
  </section>
);

export default Banner;
