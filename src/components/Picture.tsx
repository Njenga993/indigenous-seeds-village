import { images, type ImageName } from "../data/images";

type Props = {
  name: ImageName;
  alt: string;
  /** How wide the image is shown, so the browser downloads the smallest file that fits. */
  sizes: string;
  eager?: boolean;
  className?: string;
};

const Picture = ({ name, alt, sizes, eager, className }: Props) => {
  const { widths, ratio } = images[name];
  const largest = widths[widths.length - 1];
  return (
    <picture>
      <source
        type="image/avif"
        srcSet={widths.map((w) => `/img/${name}-${w}.avif ${w}w`).join(", ")}
        sizes={sizes}
      />
      <img
        src={`/img/${name}.webp`}
        alt={alt}
        width={largest}
        height={Math.round(largest * ratio)}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
        className={className}
      />
    </picture>
  );
};

export default Picture;
