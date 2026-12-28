/**
 * Every item and price on the site lives here.
 * Source: posts by @mathuramcaterers on Instagram, 21 Nov to 28 Dec 2026.
 */

export type Tier = { upTo: number; price: number; label: string };

const sides = ['Bread halwa', 'Onion raita', 'Brinjal gravy', 'Sweet beeda', 'Banana leaf', 'Water bottle'];

/** Per-head catering menus. `upTo` is the largest guest count that gets the price. */
export const packages = [
  {
    id: 'chicken',
    name: 'Chicken biryani',
    diet: 'Non-veg',
    items: ['Chicken biryani', 'Chicken 65', ...sides],
    // The published card skips 201–299 and 401–499; those counts use the higher neighbouring price.
    tiers: [
      { upTo: 299, price: 249, label: '100–200 guests' },
      { upTo: 499, price: 239, label: '300–400 guests' },
      { upTo: Infinity, price: 229, label: '500 guests and above' },
    ] as Tier[],
  },
  {
    id: 'mutton',
    name: 'Mutton biryani',
    diet: 'Non-veg',
    items: ['Mutton biryani', 'Chicken 65', ...sides],
    tiers: [
      { upTo: 250, price: 389, label: '100–250 guests' },
      { upTo: 500, price: 379, label: '251–500 guests' },
      { upTo: Infinity, price: 369, label: '500–1,000 guests' },
    ] as Tier[],
  },
  {
    id: 'veg',
    name: 'Mushroom biryani',
    diet: 'Veg',
    items: ['Mushroom biryani', 'Gobi 65', ...sides],
    tiers: [{ upTo: Infinity, price: 249, label: 'Per head' }] as Tier[],
  },
];

/** New Year 2027 bucket combos (posted 28 Dec 2026). */
export const buckets = [
  { serves: '4–5', chicken: 799, mutton: 1399, chicken65: 5, eggs: 4, drinks: 4 },
  { serves: '5–6', chicken: 999, mutton: 1699, chicken65: 6, eggs: 5, drinks: 5 },
  { serves: '7–8', chicken: 1299, mutton: 2199, chicken65: 8, eggs: 7, drinks: 7 },
];
export const bucketSides = ['Onion raita', 'Brinjal gravy', 'Bread halwa'];

/** Christmas and New Year family feast buckets (posted 22 Dec 2026). */
export const feasts = [
  { serves: '4–5', chicken: 1099, mutton: 1799, tandoori: 'Quarter' },
  { serves: '5–6', chicken: 1349, mutton: 1999, tandoori: 'Quarter' },
  { serves: '7–8', chicken: 1499, mutton: 2499, tandoori: 'Half' },
];
export const feastItems = ['Egg thokku', 'Parotta', 'Chicken elumbu saalna', 'Tandoori chicken', 'Chicken tikka (5 pcs)', 'Onion raita', 'Brinjal gravy', 'Bread halwa', 'Cool drinks'];

/** Biryani for two (posted 22 Dec 2026). */
export const couples = [
  { name: 'Chicken biryani', price: 259 },
  { name: 'Chicken thokku biryani', price: 289 },
  { name: 'Mutton biryani', price: 419 },
];
export const coupleItems = ['Boiled egg (2 pcs)', 'Chicken pakoda', 'Onion raita', 'Brinjal gravy', 'Bread halwa'];

export const delivery = [
  { range: 'Up to 5 km', price: 50 },
  { range: '6–10 km', price: 100 },
  { range: '11–15 km', price: 150 },
  { range: '16–20 km', price: 200 },
];

export const occasions = [
  { title: 'Weddings and family', items: ['Wedding', 'Reception', 'Engagement', 'Marriage anniversary', 'Housewarming', 'Baby shower and seemantham'] },
  { title: 'Birthdays and parties', items: ['Birthday parties', 'Kids’ birthdays', 'Family get-togethers', 'Surprise parties', 'Pongal, Deepavali and festivals'] },
  { title: 'Offices and industry', items: ['Corporate events', 'Office lunch and dinner', 'Industrial catering', 'Bulk food orders', 'Conferences and meetings'] },
];

export const onRequest = ['Traditional banana leaf meals', 'Buffet', 'Live food counters', 'Bulk biryani', 'Outdoor catering'];

export const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;
