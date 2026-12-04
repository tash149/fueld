/**
 * All Yumzo product data lives here. Edit names, grams, prices and copy
 * without touching any component.
 *
 * Anything marked `PLACEHOLDER` was not in the brief and must be confirmed
 * before launch. Search this file for "PLACEHOLDER" to find them all.
 */

export type Ingredient = {
  name: string;
  /** Plain-English explanation shown on "The whole label". */
  plainEnglish: string;
  /** Share of the pack by weight, in %. */
  percent: number;
};

export type Product = {
  id: string;
  /** Full product name used in cards and the label. */
  name: string;
  /** Small all-caps line on the pack, e.g. "PROTEIN COOKIES". */
  packLabel: string;
  /** Big Shrikhand name on the pack. */
  packName: string;
  /** Grams of protein per pack. `null` = not decided yet (badge shows "?g"). */
  proteinGrams: number | null;
  netWeightGrams: number;
  /** MRP in rupees. */
  priceInr: number;
  tags: string[];
  /** One cheeky line for the menu card. */
  description: string;
  /** Optional Tangerine callout, e.g. "Just add hot water". */
  callout?: string;
  flagship?: boolean;
  /** Where the protein comes from, in plain English. */
  proteinSource?: string;
  ingredients?: Ingredient[];
};

export const products: Product[] = [
  {
    id: "burrito-bowl",
    name: "Instant Protein Burrito Bowl",
    packLabel: "Protein Bowl",
    packName: "Burrito Bowl",
    proteinGrams: 30,
    netWeightGrams: 90, // PLACEHOLDER: net weight
    priceInr: 149, // PLACEHOLDER: price
    tags: ["Veg", "Ready in 5 min"], // PLACEHOLDER: confirm "Veg" and prep time
    description:
      "Rajma, rice and a proper masala kick. Tastes like a cheat meal, counts like leg day.", // PLACEHOLDER: copy depends on final recipe
    callout: "Just add hot water",
    flagship: true,
    proteinSource: "Soya chunks, pea protein and rajma", // PLACEHOLDER: protein source
    // PLACEHOLDER: entire ingredient list and percentages. Replace with the final recipe.
    ingredients: [
      { name: "Rice", plainEnglish: "Quick-cook rice. The comfort part.", percent: 34 },
      { name: "Soya chunks", plainEnglish: "Dried soybean pieces. The heavy lifter for protein.", percent: 20 },
      { name: "Rajma (kidney beans)", plainEnglish: "Dried, pre-cooked rajma. Ghar wala taste, plus protein.", percent: 14 },
      { name: "Pea protein", plainEnglish: "Protein powder made from yellow peas. No chalky aftertaste, promise.", percent: 10 },
      { name: "Sweet corn", plainEnglish: "Dried corn kernels for crunch and sweetness.", percent: 7 },
      { name: "Tomato, onion, capsicum", plainEnglish: "Dried veggies that come back to life in hot water.", percent: 7 },
      { name: "Spice mix", plainEnglish: "Jeera, red chilli, paprika, garlic, oregano. That's it.", percent: 5 },
      { name: "Sunflower oil", plainEnglish: "A little oil so it doesn't taste like cardboard.", percent: 2 },
      { name: "Salt", plainEnglish: "Salt. Just salt.", percent: 1 },
    ],
  },
  {
    id: "protein-pasta",
    name: "Instant Protein Pasta",
    packLabel: "Protein Pasta",
    packName: "Masala Pasta", // PLACEHOLDER: flavour name
    proteinGrams: 30,
    netWeightGrams: 90, // PLACEHOLDER: net weight
    priceInr: 149, // PLACEHOLDER: price
    tags: ["Veg", "Just add hot water"], // PLACEHOLDER: confirm tags
    description:
      "Midnight-craving pasta with post-gym numbers. Nobody has to know.", // PLACEHOLDER: copy
  },
  {
    id: "protein-laddu",
    name: "Protein Laddu",
    packLabel: "Protein Snack",
    packName: "Laddu",
    proteinGrams: null, // PLACEHOLDER: protein grams TBD (badge shows "?g")
    netWeightGrams: 40, // PLACEHOLDER: net weight
    priceInr: 49, // PLACEHOLDER: price
    tags: ["Veg", "Snack size"], // PLACEHOLDER: confirm tags
    description: "Looks like Diwali. Counts like protein.", // PLACEHOLDER: copy
  },
  {
    id: "protein-cookies",
    name: "Protein Cookies – Double Choco Chip",
    packLabel: "Protein Cookies",
    packName: "Double Choco Chip",
    proteinGrams: 20,
    netWeightGrams: 60, // from the brand board's example pack ("60 g"); confirm
    priceInr: 99, // PLACEHOLDER: price
    tags: ["Veg", "Baked, not fried", "Real cocoa"],
    description: "Dunk-worthy, chai-approved and 20g strong.", // PLACEHOLDER: copy
  },
];

export const flagship: Product =
  products.find((p) => p.flagship) ?? products[0];

/** Product shown on "The whole label" section. */
export const labelProduct: Product = flagship;

export function pricePerGramProtein(p: Product): number | null {
  if (!p.proteinGrams) return null;
  return p.priceInr / p.proteinGrams;
}
