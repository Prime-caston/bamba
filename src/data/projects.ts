export type Project = {
  title: string;
  client: string;
  category: string;
  image: string;
  alt: string;
  description: string;
  tone: "light" | "dark";
};

export const projects: Project[] = [
  {
    title: "Free cholesterol",
    client: "Nya Ma 254",
    category: "Campaign · Food",
    image: "/work/nya-free-cholesterol.png",
    alt: "Nya Ma 254 burger campaign with the headline Free Cholesterol",
    description:
      "A playful food campaign pairing appetite-first photography with an unapologetically bold headline.",
    tone: "light",
  },
  {
    title: "We have nice legs",
    client: "Nya Ma 254",
    category: "Campaign · Food",
    image: "/work/nya-nice-legs.png",
    alt: "Nya Ma 254 campaign featuring glazed chicken and the line We Have Nice Legs",
    description:
      "A cheeky campaign concept built around expressive food photography and oversized type.",
    tone: "light",
  },
  {
    title: "We have nice breasts",
    client: "Nya Ma 254",
    category: "Campaign · Food",
    image: "/work/nya-nice-breasts.png",
    alt: "Nya Ma 254 chicken campaign with large white lettering on red",
    description:
      "A companion visual that turns a familiar menu item into a confident, memorable message.",
    tone: "light",
  },
  {
    title: "A little identity play",
    client: "Personal exploration",
    category: "Identity · Lettering",
    image: "/work/boom-identity.png",
    alt: "Colorful outlined lettering spelling boom on a charcoal background",
    description:
      "A bright, dimensional wordmark study that lets simple shapes do the talking.",
    tone: "dark",
  },
  {
    title: "I'm on the list",
    client: "Apparel concept",
    category: "Apparel · Typography",
    image: "/work/on-the-list-shirt.png",
    alt: "Black T-shirt printed with the words I'm on the list",
    description:
      "A wearable type experiment, taking a short phrase from the screen to the shirt.",
    tone: "light",
  },
  {
    title: "I'm on the list",
    client: "Personal exploration",
    category: "Typography · Poster",
    image: "/work/on-the-list-type.png",
    alt: "Minimal cream lettering spelling I'm on the list against a black background",
    description:
      "A second take on the phrase, using stacked lettering to make a bold little statement.",
    tone: "dark",
  },
  {
    title: "Keep it human",
    client: "Personal exploration",
    category: "Typography · Poster",
    image: "/work/keep-it-human.png",
    alt: "Black Keep It Human typography on a vivid lime background",
    description:
      "A simple typographic reminder set against a vivid, hard-to-miss field of color.",
    tone: "light",
  },
  {
    title: "Dream it. Believe it. Archive it.",
    client: "Personal exploration",
    category: "Typography · Poster",
    image: "/work/dream-believe-achieve.png",
    alt: "Black and white typographic poster reading Dream it. Believe it. Archive it.",
    description:
      "A high-contrast type composition using scale and reversal to give each word its moment.",
    tone: "dark",
  },
  {
    title: "Don't stop until you're proud",
    client: "Personal exploration",
    category: "Typography · Poster",
    image: "/work/dont-stop-until-proud.png",
    alt: "Black and white poster reading Don't stop until you are proud",
    description:
      "A bold, stripped-back poster built from nothing but type, contrast, and a little persistence.",
    tone: "dark",
  },
  {
    title: "A day without wine",
    client: "Personal exploration",
    category: "Typography · Poster",
    image: "/work/wine-quote.png",
    alt: "Typography poster reading A day without wine is like… just kidding, I have no idea",
    description:
      "A dry one-liner turned into a clean, tightly set typographic composition.",
    tone: "light",
  },
  {
    title: "Because you can't drink flowers",
    client: "Personal exploration",
    category: "Typography · Poster",
    image: "/work/flowers-quote.png",
    alt: "Typography poster reading Because you can't drink flowers",
    description:
      "A minimal phrase-led study where the copy is the entire visual.",
    tone: "light",
  },
  {
    title: "Nya Ma 254",
    client: "Nya Ma 254",
    category: "Identity · Logo",
    image: "/work/nya-ma-logo.png",
    alt: "Red square Nya Ma 254 logo on a white background",
    description:
      "A compact identity mark created for a food brand with a big personality.",
    tone: "light",
  },
];
