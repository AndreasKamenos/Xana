export const restaurant = {
  name: "Blue Olive Taverna",
  tagline: "Greek & Cypriot kitchen · Paphos",
  table: 7,
  wifi: { network: "BlueOlive-Guests", password: "kalimera2026" },
  reward: "a free dessert",
  stampsNeeded: 5,
};

export type MenuItem = { name: string; desc: string; price: string; tag?: string };
export type MenuSection = { id: string; title: string; items: MenuItem[] };

export const menu: MenuSection[] = [
  {
    id: "mezze",
    title: "Mezze",
    items: [
      { name: "Halloumi, grilled", desc: "With honey, sesame and fresh mint", price: "€7.50", tag: "Favourite" },
      { name: "Tzatziki", desc: "Strained yoghurt, cucumber, garlic, warm pitta", price: "€5.00" },
      { name: "Loukaniko", desc: "Village sausage with lemon", price: "€8.00" },
      { name: "Taverna salad", desc: "Tomato, cucumber, olives, feta, oregano", price: "€8.50" },
    ],
  },
  {
    id: "grill",
    title: "From the grill",
    items: [
      { name: "Souvlaki", desc: "Pork skewers, chips, pitta, salad", price: "€14.00" },
      { name: "Sheftalia", desc: "Cypriot sausages wrapped in caul fat", price: "€13.50" },
      { name: "Sea bream", desc: "Whole, with lemon and olive oil", price: "€19.00", tag: "Fresh today" },
      { name: "Halloumi burger", desc: "Brioche, tomato, rocket, chips", price: "€12.50", tag: "Vegetarian" },
    ],
  },
  {
    id: "dessert",
    title: "Desserts",
    items: [
      { name: "Loukoumades", desc: "Honey doughnuts with cinnamon", price: "€6.00" },
      { name: "Galaktoboureko", desc: "Custard pie in crisp filo", price: "€6.50" },
    ],
  },
  {
    id: "drinks",
    title: "Drinks",
    items: [
      { name: "KEO beer", desc: "Draught, 500 ml", price: "€4.50" },
      { name: "House white", desc: "Glass", price: "€5.00" },
      { name: "Frappé", desc: "Iced Greek coffee", price: "€3.50" },
    ],
  },
];

export type QuizQuestion = { q: string; options: { label: string; pct: number }[] };

// Sample answer shares for the demo only.
export const quiz: QuizQuestion[] = [
  {
    q: "What brought you in tonight?",
    options: [
      { label: "A friend told me", pct: 34 },
      { label: "Walked past", pct: 27 },
      { label: "Google or Instagram", pct: 24 },
      { label: "I'm a regular", pct: 15 },
    ],
  },
  {
    q: "Mezze or main course person?",
    options: [
      { label: "Mezze, all the way", pct: 58 },
      { label: "Give me a main", pct: 31 },
      { label: "Just dessert", pct: 11 },
    ],
  },
  {
    q: "Local or visiting Paphos?",
    options: [
      { label: "I live in Cyprus", pct: 46 },
      { label: "Just visiting", pct: 54 },
    ],
  },
];
