export const brand = "SpeakLove By Amor";
export const pages = {
  home: [
    "Home",
    "Puerto Rican flag paintings, apparel and community work by Cindy “Amor” Bobé in New York City.",
  ],
  about: [
    "Our Story",
    "Cindy “Amor” Bobé on growing up in Puerto Rico, painting and The SpeakLove Movement.",
  ],
  gallery: [
    "Gallery",
    "Explore Cindy’s painted Puerto Rican flags and SpeakLove apparel. Ask about a piece on Instagram.",
  ],
  community: [
    "Community",
    "See how the proceeds from Cindy’s paintings and merchandise help people in need.",
  ],
  contact: [
    "Contact",
    "Message Cindy about artwork, merchandise and community work or find SpeakLove By Amor on YouTube.",
  ],
};
export const routes = Object.entries(pages).map(([k, [name]]) => [
  k === "home" ? "/" : "/pages/" + k,
  name,
]);
export const nav = {
  open: "Menu",
  close: "Close",
  cta: "Message on Instagram",
  href: "https://ig.me/m/speakloveee",
};
export const links = {
  ig: ["https://www.instagram.com/speakloveee/", "@speakloveee"],
  youtube: ["https://www.youtube.com/@SpeakLoveByAmor", "YouTube"],
  credit: ["https://novusnyc.org", "Made by Novus"],
};
export const press = [
  [
    "https://thebigapplegazette.com/celebrating-puerto-rican-heritage-spotlight-on-local-artist-cindy-amor-bobe/",
    "Celebrating Puerto Rican Heritage · June 7, 2024",
  ],
  [
    "https://thebigapplegazette.com/community-heroes-spotlight-cindy-bobes-of-speaklove/",
    "Community Heroes · June 1, 2024",
  ],
];
export const photos = {
  flag: [
    "gazette-pr-flag-painting-1.jpg",
    4032,
    3024,
    "Puerto Rican flag painted with raised red and blue marks and signed Amor",
  ],
  wall: [
    "gazette-pr-flag-painting-2.jpg",
    3024,
    4032,
    "Flag paintings on a dark blue wall beside a chalk heart",
  ],
  portrait: [
    "gazette-cindy-portrait.jpg",
    698,
    696,
    "Cindy wears a black SpeakLove tee and holds the Puerto Rican flag beside the ocean",
  ],
} as const;
export const works: {
  image?: keyof typeof photos;
  title: string;
  text: string;
}[] = [
  {
    image: "flag",
    title: "Puerto Rican flag",
    text: "Follow the raised blue line around the star. A little heart sits along the top stripe, just above Amor’s signature.",
  },
  {
    image: "wall",
    title: "On the wall",
    text: "Look for the skyline in the stripes, handwritten messages on the canvases and a heart in chalk beside them.",
  },
  {
    title: "SpeakLove hoodie",
    text: "A black pullover with white hand-drawn lettering across the chest.",
  },
  {
    image: "portrait",
    title: "SpeakLove tee",
    text: "The black tee with the white SpeakLove design, worn here by Cindy.",
  },
  {
    title: "SpeakLove bags",
    text: "Message Cindy about the bags she has shown alongside her paintings.",
  },
];
export const c = {
  expand: "View full photo",
  closePhoto: "Close photo",
  kind: "Be kind!",
  love: "SpeakLove!",
  who: "Cindy “Amor” Bobé",
  city: "New York City",
  intro:
    "Cindy “Amor” Bobé paints Puerto Rican flags in New York City. Proceeds from her art and apparel help people in need.",
  gallery: "Explore the gallery",
  bio: "SpeakLove is more than a Business.",
  movement: "The SpeakLove Movement",
  prayer:
    "I pray before each painting, and the Holy Spirit guides the vision for each piece.",
  pride: "I am a proud Boricua, and I love to show it.",
  island: "Puerto Rico is not for sale.",
  change: "Be the change this world needs by spreading The SpeakLove Movement!",
  origin:
    "Cindy started SpeakLove during the pandemic. She spent time listening to people facing hard times and bringing food and clothes to New Yorkers without homes. Today, SpeakLove By Amor is a family-owned business and ministry.",
  history:
    "Cindy was born in Vineland, New Jersey, and grew up in Guaraguao, Guaynabo, Puerto Rico. Both her parents were born on the island. For Cindy, painting is a form of therapy.",
  support: "Proceeds help people in need.",
  help: "An early profile of Cindy describes the peanut butter and jelly sandwiches she made and the gift bags she packed with clothes and prayer notes. In 2024, The Big Apple Gazette described how she also handed out water and offered to pray with people.",
  quote:
    "the proceeds from my artwork go towards continuing my mission to help the needy.",
  press: "In The Big Apple Gazette",
  message: "Message me for merch!",
  contact:
    "For a painting, a piece of apparel or a question about community work, send Cindy a message on Instagram.",
  ask: "Ask about this piece",
  art: "Art & merchandise",
  glory: "All Glory to God",
};
export const pending = {
  bio: "[ASK OWNER: full Instagram bio]",
  mission: "[ASK OWNER: founding date and mission in your words]",
  family: "[ASK OWNER: which relatives to credit and their preferred names]",
  video: "[ASK OWNER: permission to embed the intro video]",
  art: "[ASK OWNER: available paintings, dimensions, photos and commissions]",
  merch: "[ASK OWNER: current merchandise, colors, sizes and photos]",
  hoodie: "[ASK OWNER: clean hoodie photo]",
  bags: "[ASK OWNER: bag details and photo]",
  work: "[ASK OWNER: current outreach locations, frequency, partners and photos with consent]",
  volunteer: "[ASK OWNER: how to volunteer or donate items]",
  patrol:
    "[ASK OWNER: include Guardian Angels Brooklyn and “the Prayer Warrior”? Still active?]",
  bully: "[ASK OWNER: what does “Dont Bully!” involve?]",
  contact: "[ASK OWNER: public email, phone and borough, if desired]",
};

export const labels = { skip: "Skip to content", review: "Owner review" };
