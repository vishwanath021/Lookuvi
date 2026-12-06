/** Telugu bridal only: Andhra and Telangana. Other regions are not on this menu. */

export type BridalEventId = "wedding" | "engagement" | "haldi" | "mehendi" | "sangeet" | "reception";

/** Trending is the modern editorial set. Temple is the vintage Telugu set already supplied. */
export type BridalStyleId = "trending" | "temple";

export type BridalLook = {
  id: string;
  name: string;
  region: string;
  style: BridalStyleId;
  /** False skips the photo request and shows the beige placeholder card. */
  image: boolean;
  blurb: string;
  prompt: string;
  events: BridalEventId[];
  /** True for an outfit or saree. Makeup-only looks keep the customer's clothing and jewellery. */
  outfit: boolean;
  /** True when /bridal/{id}-back.webp ships too, so the card can show the back of the look. */
  backImage?: boolean;
};

export type BridalMakeup = {
  id: string;
  name: string;
  style: BridalStyleId;
  image: boolean;
  lipId: string;
  finishId: string;
  /** Cheek and lid colours so the option is a swatch, not a text chip. */
  cheek: string;
  eye: string;
  prompt: string;
};

export type BridalHair = {
  id: string;
  name: string;
  style: BridalStyleId;
  image: boolean;
  prompt: string;
};

export type MehendiCard = {
  id: string;
  name: string;
  style: BridalStyleId;
  image: boolean;
  styleId: string;
  coverageId: string;
  shadeId: string;
  densityId: string;
};

export type BridalFinish = { id: string; label: string; prompt: string };
export type BridalLip = { id: string; name: string; hex: string };
export type MehendiOption = { id: string; label: string };

export const BRIDAL_STYLES: { id: BridalStyleId; label: string }[] = [
  { id: "trending", label: "Trending" },
  { id: "temple", label: "Temple & Traditional" },
];

export const BRIDAL_EVENTS: { id: BridalEventId; label: string }[] = [
  { id: "wedding", label: "Wedding" },
  { id: "engagement", label: "Engagement" },
  { id: "haldi", label: "Haldi" },
  { id: "mehendi", label: "Mehendi" },
  { id: "sangeet", label: "Sangeet" },
  { id: "reception", label: "Reception" },
];

export const BRIDAL_LOOKS: BridalLook[] = [
  {
    id: "telugu-muhurtham",
    name: "Telugu Muhurtham Classic",
    region: "Telugu",
    style: "temple",
    image: true,
    outfit: true,
    blurb: "Red and green pattu, temple gold, sleek low bun",
    prompt: "Telugu muhurtham bride in a red and green silk pattu saree, temple gold necklace, nethichutti, jhumkas, and a round red bindi",
    events: ["wedding"],
  },
  {
    id: "gadwal-telangana",
    name: "Telangana Gadwal Bride",
    region: "Telugu",
    style: "temple",
    image: true,
    outfit: true,
    blurb: "Green Gadwal saree, coin necklace, sleek bun",
    prompt: "Telangana bride in a green Gadwal silk saree with a red-gold border, long gold coin necklace, nose ring, and jhumkas",
    events: ["wedding"],
  },
  {
    id: "uppada-andhra",
    name: "Andhra Uppada Bride",
    region: "Telugu",
    style: "temple",
    image: true,
    outfit: true,
    blurb: "Peach Uppada silk, coin braid, temple gold",
    prompt: "Andhra bride in a peach-gold Uppada silk saree, maang tikka, coin necklace, and jhumkas",
    events: ["wedding"],
  },
  {
    id: "kanjivaram-red-gold",
    name: "Kanjivaram Red and Gold",
    region: "Telugu",
    style: "temple",
    image: true,
    outfit: true,
    backImage: true,
    blurb: "Red Kanjivaram, heavy temple gold, jasmine bun",
    prompt: "Telugu muhurtham bride in a deep red Kanjivaram silk saree with a broad gold zari border, layered temple gold necklaces, vaddanam, nethichutti, and jhumkas",
    events: ["wedding"],
  },
  {
    id: "pelli-poola-jada",
    name: "Pelli Poola Jada",
    region: "Telugu",
    style: "temple",
    image: true,
    outfit: true,
    backImage: true,
    blurb: "Pattu saree, long jasmine poola jada, temple gold",
    prompt: "Telugu bride in a rich silk pattu saree with a contrast zari border, temple gold haram, nethichutti, jhumkas, and a round red bindi",
    events: ["wedding"],
  },
  {
    id: "mangalagiri-maroon",
    name: "Mangalagiri Maroon",
    region: "Telugu",
    style: "temple",
    image: true,
    outfit: true,
    backImage: true,
    blurb: "Maroon Mangalagiri silk, antique gold, low bun",
    prompt: "Andhra bride in a maroon Mangalagiri silk saree with a fine gold nizam border, antique gold choker and long haram, maang tikka, and jhumkas",
    events: ["wedding"],
  },
  {
    id: "pochampally-ikat-bride",
    name: "Pochampally Ikat Bride",
    region: "Telugu",
    style: "temple",
    image: true,
    outfit: true,
    backImage: true,
    blurb: "Pochampally ikat silk, gold coin set, braid",
    prompt: "Telangana bride in a Pochampally ikat silk saree with a geometric weave and a gold border, kasulaperu coin necklace, nose ring, and jhumkas",
    events: ["wedding"],
  },
  {
    id: "dharmavaram-gold-bun",
    name: "Dharmavaram Gold Bun",
    region: "Telugu",
    style: "temple",
    image: true,
    outfit: true,
    backImage: true,
    blurb: "Dharmavaram silk, gold jada billa, jasmine bun",
    prompt: "Andhra bride in a Dharmavaram silk saree with a wide gold zari pallu, temple gold choker and haram, vanki on the arm, nethichutti, and jhumkas",
    events: ["wedding"],
  },
  {
    id: "venkatagiri-ivory",
    name: "Venkatagiri Ivory",
    region: "Telugu",
    style: "temple",
    image: true,
    outfit: true,
    backImage: true,
    blurb: "Ivory Venkatagiri, gold border, pearls and jasmine",
    prompt: "Telugu bride in an ivory Venkatagiri silk-cotton saree with a gold jamdani border, pearl and gold temple necklace, maang tikka, and pearl jhumkas",
    events: ["wedding"],
  },
  {
    id: "kalyanam-yellow-green",
    name: "Kalyanam Yellow and Green",
    region: "Telugu",
    style: "temple",
    image: true,
    outfit: true,
    backImage: true,
    blurb: "Turmeric yellow pattu, green border, temple gold",
    prompt: "Telugu kalyanam bride in a turmeric yellow silk pattu saree with a green and gold border, temple gold necklace, nethichutti, jhumkas, and a round red bindi",
    events: ["wedding"],
  },
  {
    id: "royal-purple-pattu",
    name: "Royal Purple Pattu",
    region: "Telugu",
    style: "temple",
    image: true,
    outfit: true,
    backImage: true,
    blurb: "Purple pattu, gold zari, kundan and temple gold",
    prompt: "Telugu bride in a royal purple silk pattu saree with a heavy gold zari border, kundan and temple gold necklaces, vaddanam, maang tikka, and jhumkas",
    events: ["wedding"],
  },
  {
    id: "pellikuthuru-haldi",
    name: "Pellikuthuru Haldi",
    region: "Telugu",
    style: "temple",
    image: true,
    outfit: true,
    blurb: "Yellow saree, turmeric marks, sleek bun",
    prompt: "Telugu pellikuthuru at haldi, yellow saree, turmeric marks on the cheeks, and floral jewellery",
    events: ["haldi"],
  },
  {
    id: "telugu-sangeet-glam",
    name: "Telugu Sangeet Glam",
    region: "Telugu",
    style: "temple",
    image: true,
    outfit: true,
    blurb: "Magenta embroidery, open waves, chandelier earrings",
    prompt: "Telugu sangeet look, magenta blouse with gold floral embroidery, chandelier earrings, and a smoky eye",
    events: ["sangeet"],
  },
  {
    id: "telugu-sangeet-night",
    name: "Sangeet Night",
    region: "Telugu",
    style: "temple",
    image: true,
    outfit: true,
    blurb: "Deep plum lehenga, gold border, open waves",
    prompt: "Telugu sangeet night look, deep plum lehenga with a gold border, statement earrings, and an evening glow",
    events: ["sangeet"],
  },
  {
    id: "telugu-mehendi-festive",
    name: "Mehendi Festive",
    region: "Telugu",
    style: "temple",
    image: true,
    outfit: true,
    blurb: "Green lehenga, yellow dupatta, floral jewellery",
    prompt: "Telugu mehendi ceremony, green and yellow lehenga, floral jewellery, and a bright daytime finish",
    events: ["mehendi"],
  },
  {
    id: "telugu-mehendi-floral",
    name: "Mehendi Floral",
    region: "Telugu",
    style: "temple",
    image: true,
    outfit: true,
    blurb: "Sage saree, jasmine, light gold",
    prompt: "Telugu mehendi guest-of-honour look, sage silk, jasmine in the hair, and light gold jewellery",
    events: ["mehendi"],
  },
  {
    id: "telugu-engagement-pastel",
    name: "Engagement Pastel",
    region: "Telugu",
    style: "temple",
    image: true,
    outfit: true,
    blurb: "Blush saree, polki, soft waves",
    prompt: "Telugu engagement look, blush silk saree, polki set, and soft waves",
    events: ["engagement"],
  },
  {
    id: "telugu-engagement-ivory",
    name: "Engagement Ivory",
    region: "Telugu",
    style: "temple",
    image: true,
    outfit: true,
    blurb: "Ivory tissue, pearl drops, centre part",
    prompt: "Telugu engagement look, ivory tissue saree, pearl drops, and a clean centre part",
    events: ["engagement"],
  },
  {
    id: "telugu-reception-modern",
    name: "Telugu Reception Modern",
    region: "Telugu",
    style: "temple",
    image: true,
    outfit: true,
    blurb: "Champagne saree, diamonds, open waves",
    prompt: "Telugu reception look, champagne embroidered saree, diamond necklace and earrings, and a polished evening finish",
    events: ["reception"],
  },
];

/**
 * Soft-glam bridal makeup. No modern photo set is shipped, so each option is a
 * mini face with lip, cheek, and eye colour. `image` stays false.
 */
export const BRIDAL_MAKEUP: BridalMakeup[] = [
  {
    id: "makeup-soft-rose",
    name: "Soft rose",
    style: "trending",
    image: false,
    lipId: "nude-rose",
    finishId: "dewy",
    cheek: "#E7A3A8",
    eye: "#C9A4B4",
    prompt: "Makeup: soft-glam bridal with dewy skin, a nude-rose lip, and a little shimmer on the lids.",
  },
  {
    id: "makeup-nude-glow",
    name: "Nude glow",
    style: "trending",
    image: false,
    lipId: "nude",
    finishId: "dewy",
    cheek: "#E8B7A2",
    eye: "#D4B8A4",
    prompt: "Makeup: natural bridal with dewy skin, a nude lip, soft blush, and subtle shimmer.",
  },
  {
    id: "makeup-soft-red",
    name: "Soft red",
    style: "trending",
    image: false,
    lipId: "red",
    finishId: "hd",
    cheek: "#D9898A",
    eye: "#8E6A78",
    prompt: "Makeup: a soft red lip, light coverage, and a hint of shimmer. Keep the skin texture.",
  },
  {
    id: "makeup-rose-shimmer",
    name: "Rose shimmer",
    style: "trending",
    image: false,
    lipId: "pink",
    finishId: "glam",
    cheek: "#E7A0B4",
    eye: "#C48BB0",
    prompt: "Makeup: soft glam with rose lips, dewy skin, and subtle lid shimmer.",
  },
];

export const BRIDAL_HAIR: BridalHair[] = [
  {
    id: "hair-south-indian-braid",
    name: "South Indian braid with gajra",
    style: "temple",
    image: true,
    prompt: "Hairstyle to add: a traditional South Indian long braid with white jasmine gajra woven along the length, clean centre parting, and soft crown volume.",
  },
  {
    id: "hair-low-bun-flowers",
    name: "Low bun with flowers",
    style: "temple",
    image: true,
    prompt: "Hairstyle to add: a soft low bridal bun at the nape with small white and peach flowers tucked into the bun, soft side parting, and light face-framing strands.",
  },
  {
    id: "hair-messy-side-braid",
    name: "Messy side braid",
    style: "temple",
    image: true,
    prompt: "Hairstyle to add: a romantic messy side braid over one shoulder, soft waves, and loose face-framing strands. Keep the hair free of heavy flower strings.",
  },
  {
    id: "hair-open-waves",
    name: "Open bridal waves",
    style: "temple",
    image: true,
    prompt: "Hairstyle to add: long open soft bridal waves with a clean centre parting falling over both shoulders. Keep the hair free of flowers.",
  },
  {
    id: "hair-half-up-half-down",
    name: "Half-up half-down",
    style: "temple",
    image: true,
    prompt: "Hairstyle to add: a half-up half-down bridal style with the crown softly gathered and the lower half in open waves. Keep the hair free of flowers.",
  },
  {
    id: "hair-sleek-bun",
    name: "Sleek low bun",
    style: "temple",
    image: true,
    prompt: "Hairstyle to add: a sleek low bun with a clean centre parting, a matha patti along the hairline, and soft volume at the crown. Keep the hair free of flowers.",
  },
  {
    id: "hair-juda-accessories",
    name: "Juda with hair accessories",
    style: "temple",
    image: true,
    prompt: "Hairstyle to add: a traditional juda bun with gold hair accessories and a delicate hair chain, centre parting, and neat sides.",
  },
  {
    id: "hair-front-puff-braid",
    name: "Front puff with braid",
    style: "temple",
    image: true,
    prompt: "Hairstyle to add: a soft front puff at the crown with a long thick braid down the back and a clean centre parting.",
  },
];

export const BRIDAL_FINISHES: BridalFinish[] = [
  { id: "hd", label: "HD", prompt: "Photo-ready HD makeup with an even base that still looks like skin." },
  { id: "airbrush", label: "Airbrush", prompt: "Airbrush finish: smooth, lightweight, and even, without a cakey mask." },
  { id: "matte", label: "Matte", prompt: "Matte finish with a soft blur and little shine on the skin." },
  { id: "dewy", label: "Dewy", prompt: "Dewy finish with a healthy highlight on the cheekbones." },
  { id: "minimal", label: "Minimal", prompt: "Minimal makeup: skin, brows, and a soft lip. Keep it light." },
  { id: "glam", label: "Glam", prompt: "Glam finish with defined eyes, lashes, and a polished lip." },
];

export const BRIDAL_LIPS: BridalLip[] = [
  { id: "red", name: "Red", hex: "#9B2335" },
  { id: "maroon", name: "Maroon", hex: "#6E1E2A" },
  { id: "berry", name: "Berry", hex: "#8E3A59" },
  { id: "fuchsia", name: "Fuchsia", hex: "#C43B6E" },
  { id: "pink", name: "Pink", hex: "#E58AA0" },
  { id: "nude", name: "Nude", hex: "#C48A78" },
  { id: "nude-rose", name: "Nude-Rose", hex: "#C98986" },
];

export const MEHENDI_STYLES: MehendiOption[] = [
  { id: "bridal", label: "Full traditional bridal" },
  { id: "simple", label: "Light modern" },
];

export const MEHENDI_CARDS: MehendiCard[] = [
  { id: "mehendi-bridal", name: "Full traditional bridal", style: "temple", image: true, styleId: "bridal", coverageId: "full", shadeId: "maroon", densityId: "heavy" },
  { id: "mehendi-simple", name: "Light modern", style: "temple", image: true, styleId: "simple", coverageId: "palm", shadeId: "brown", densityId: "light" },
];

export const MEHENDI_COVERAGE: MehendiOption[] = [
  { id: "palm", label: "Palm" },
  { id: "back", label: "Back of hand" },
  { id: "full", label: "Full hand" },
  { id: "arm", label: "Hand and arm" },
];

export const MEHENDI_SHADES: MehendiOption[] = [
  { id: "orange", label: "Fresh orange" },
  { id: "brown", label: "Reddish brown" },
  { id: "maroon", label: "Deep maroon" },
];

export const MEHENDI_DENSITY: MehendiOption[] = [
  { id: "light", label: "Light" },
  { id: "medium", label: "Medium" },
  { id: "heavy", label: "Heavy" },
];

/** Owner-editable packages. A price of 0 stays hidden from the bride. */
export const BRIDAL_PACKAGES: { key: string; name: string; hint: string }[] = [
  { key: "bridal-classic", name: "Classic", hint: "Often about ₹6,000–10,000" },
  { key: "bridal-signature", name: "Signature", hint: "Often about ₹15,000–25,000" },
  { key: "bridal-royal", name: "Royal", hint: "Often about ₹30,000–45,000" },
];

export const BRIDAL_PACKAGE_KEYS = new Set(BRIDAL_PACKAGES.map((pack) => pack.key));

export function bridalEventById(id: string) {
  return BRIDAL_EVENTS.find((event) => event.id === id) ?? null;
}

export function bridalLookById(id: string) {
  return BRIDAL_LOOKS.find((look) => look.id === id) ?? null;
}

export function bridalFinishById(id: string) {
  return BRIDAL_FINISHES.find((finish) => finish.id === id) ?? BRIDAL_FINISHES[0];
}

export function bridalLipById(id: string) {
  return BRIDAL_LIPS.find((lip) => lip.id === id) ?? BRIDAL_LIPS[0];
}

/** A known makeup card, or null when the id is not one of the soft-glam looks. */
export function bridalMakeupById(id: string) {
  return BRIDAL_MAKEUP.find((item) => item.id === id) ?? null;
}

export function bridalHairById(id: string) {
  return BRIDAL_HAIR.find((item) => item.id === id) ?? null;
}

export function mehendiCardById(id: string) {
  return MEHENDI_CARDS.find((item) => item.id === id) ?? null;
}

/** Styles that have their own cards. An empty Trending set is omitted so its chip stays hidden. */
export function bridalStylesFor(items: { style: BridalStyleId }[]) {
  return BRIDAL_STYLES.filter((style) => items.some((item) => item.style === style.id));
}

/** A lone category chip is noise. Show the row only when the guest can switch. */
export function visibleStylePills<T>(styles: readonly T[]): T[] {
  return styles.length > 1 ? [...styles] : [];
}

/** Trending when that set exists, otherwise Temple & Traditional. */
export function defaultBridalStyle(items: { style: BridalStyleId }[]): BridalStyleId {
  return bridalStylesFor(items)[0]?.id ?? "temple";
}

/** Cards in this style. An empty Trending request shows Temple & Traditional so the step is not blank. */
export function cardsForStyle<T extends { style: BridalStyleId }>(items: T[], style: BridalStyleId): T[] {
  const own = items.filter((item) => item.style === style);
  if (own.length || style === "temple") return own;
  return items.filter((item) => item.style === "temple");
}

/** Looks tagged for this event. A day with no portrait of its own uses the wedding set. */
export function looksForEvent(eventId: string) {
  const matched = BRIDAL_LOOKS.filter((look) => look.events.includes(eventId as BridalEventId));
  if (matched.length) return matched;
  return BRIDAL_LOOKS.filter((look) => look.events.includes("wedding"));
}

export function mehendiChoice(list: MehendiOption[], id: string) {
  return list.find((item) => item.id === id) ?? null;
}
