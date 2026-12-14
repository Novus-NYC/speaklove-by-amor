export const brand = "SpeakLove By Amor";
export const pages = {
  home: [
    "Home",
    "Puerto Rican flag paintings, apparel and community work by Cindy “Amor” Bobé in New York City.",
  ],
  story: [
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
  k === "home" ? "/" : "/" + k,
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
    "Celebrating Puerto Rican Heritage: Artist Cindy “Amor” Bobé · June 7, 2024",
  ],
  [
    "https://thebigapplegazette.com/community-heroes-spotlight-cindy-bobes-of-speaklove/",
    "Community Heroes Spotlight: Cindy Bobé of SpeakLove · June 1, 2024",
  ],
];
export const photos = {
  light: [
    "cindy-in-speaklove.jpg",
    1345,
    1690,
    "Sunlight falls across Cindy’s face as she holds both hands up in her black SpeakLove hoodie",
  ],
  hoodie: [
    "speaklove-hoodie.jpg",
    960,
    1706,
    "Black SpeakLove pullover with white hand-drawn lettering laid out on a bed",
  ],
  flag: [
    "gazette-pr-flag-painting-1.jpg",
    2400,
    1800,
    "Puerto Rican flag painted with raised red and blue marks and signed Amor",
  ],
  wall: [
    "gazette-pr-flag-painting-2.jpg",
    1800,
    2400,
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
    image: "hoodie",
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
    "SpeakLove By Amor is a business and ministry. By November 2022, Cindy was already making sandwiches and putting together gift bags for New Yorkers in need. Today, her art and apparel help fund that work.",
  history:
    "Cindy was born in Vineland, New Jersey, and grew up in Guaraguao, Guaynabo, Puerto Rico. Both her parents were born on the island.",
  support: "Proceeds help people in need.",
  help: "Cindy has shared peanut butter and jelly sandwiches, water and gift bags with clothes and prayer notes. She’s also taken time to talk and pray with the people she meets.",
  quote:
    "the proceeds from my artwork go towards continuing my mission to help the needy.",
  press: "As featured in The Big Apple Gazette",
  message: "Message me for merch!",

  ask: "Ask about this piece",
  art: "Art & merchandise",
  paintings: "Flag paintings",
  merch: "Merchandise",
  therapy: "For Cindy, painting is a form of therapy.",
  hear: "Hear it from Cindy",
  missionQuote:
    "Through my Puerto Rican art, I aim to spread love and showcase my admiration for our amazing, beautiful, and magical island.",
  supportAction:
    "Ask Cindy about a flag painting or a piece of SpeakLove apparel. Proceeds help people in need.",
  inquiry:
    "Message Cindy on Instagram at @speakloveee. For artwork or apparel, tell her which piece caught your eye. For community questions, let her know how you’d like to help.",
  helpTitle: "How to help",
  missing: "Page not found",
  missingText:
    "This link may be old or mistyped. The gallery and Cindy are still a message away.",
};
export const pending = {
  mission: "[ASK OWNER: exact founding date]",

  family: "[ASK OWNER: confirm family ownership and preferred credits]",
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
};

export const labels = { skip: "Skip to content", review: "Owner review" };

export const newTab = " (opens in a new tab)";

export const heart =
  "M6 28Q24 6 40 23T74 22T111 21T146 20Q164 6 185 22L203 38C175 6 198 1 205 16C221-7 232 12 203 38Q228 11 239 21T274 17";
export const titles = {
  home: "Puerto Rican flag paintings by Cindy Bobé",
  story: "Cindy Bobé and The SpeakLove Movement",
  gallery: "Puerto Rican flag art and apparel",
  community: "Community work in New York City",
  contact: "Message Cindy about artwork and apparel",
};
