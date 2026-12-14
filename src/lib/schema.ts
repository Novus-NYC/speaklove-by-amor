import { brand, links, c } from "./content";
export const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Person", name: c.who },
    {
      "@type": "Organization",
      name: brand,
      founder: { "@type": "Person", name: c.who },
      sameAs: [links.ig[0], links.youtube[0]],
    },
  ],
};
