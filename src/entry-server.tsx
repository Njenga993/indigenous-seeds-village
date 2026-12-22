// Used only at build time by scripts/prerender.mjs. Never sent to visitors.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { programmes } from "./data/agritourism";
import { metaFor, pageMeta } from "./data/seo";
import { rooms } from "./data/rooms";
import { site } from "./data/site";

export const routes = Object.keys(pageMeta);

export const render = (path: string) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );

const address = {
  "@type": "PostalAddress",
  streetAddress: "Off Nakuru-Nairobi Highway, near Lake Elementaita",
  addressLocality: "Gilgil",
  addressRegion: "Nakuru County",
  addressCountry: "KE",
};

const hotel = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  "@id": `${site.url}/#hotel`,
  name: site.name,
  url: site.url,
  image: `${site.url}/og-image.jpg`,
  telephone: "+254712451777",
  email: site.infoEmail,
  address,
  priceRange: "KSh 6,500 - KSh 18,000",
  checkinTime: "12:00",
  checkoutTime: "10:00",
  parentOrganization: { "@type": "Organization", name: "Seed Savers Network Kenya", url: site.network },
};

const structuredData: Record<string, object> = {
  "/": hotel,
  "/contact": hotel,
  "/accommodation": {
    ...hotel,
    containsPlace: rooms.map((r) => ({
      "@type": "HotelRoom",
      name: r.name,
      description: r.short,
      occupancy: { "@type": "QuantitativeValue", maxValue: r.guests },
      floorSize: { "@type": "QuantitativeValue", value: parseInt(r.size), unitCode: "MTK" },
    })),
  },
  "/restaurant": {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: `${site.name} Restaurant`,
    url: `${site.url}/restaurant`,
    image: `${site.url}/img/dining.webp`,
    menu: `${site.url}/restaurant#menu`,
    servesCuisine: ["Kenyan"],
    telephone: "+254712451777",
    address,
  },
  "/agritourism": {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: programmes.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "TouristTrip", name: p.title, description: p.text, url: `${site.url}/agritourism#programmes` },
    })),
  },
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export const head = (path: string) => {
  const meta = metaFor(path);
  const url = site.url + meta.canonical;
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    routes.includes(path) ? `<link rel="canonical" href="${url}" />` : `<meta name="robots" content="noindex" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
  ];
  if (structuredData[path])
    tags.push(`<script type="application/ld+json">${JSON.stringify(structuredData[path]).replace(/</g, "\\u003c")}</script>`);
  return tags.join("\n    ");
};
