import { flagship } from "@/data/products";

export type Goal = "build" | "lose" | "healthy";
export type Diet = "veg" | "egg" | "nonveg" | "jain";

/** Grams of protein per kg of body weight, per goal. */
export const GOAL_MULTIPLIER: Record<Goal, number> = {
  build: 1.6,
  lose: 1.2,
  healthy: 1.0,
};

export const GOALS: { value: Goal; label: string }[] = [
  { value: "build", label: "Build muscle" },
  { value: "lose", label: "Lose fat" },
  { value: "healthy", label: "Stay healthy" },
];

export const DIETS: { value: Diet; label: string; sources: string }[] = [
  { value: "veg", label: "Veg", sources: "dal, paneer, curd, soya and chana" },
  { value: "egg", label: "Eggetarian", sources: "eggs, paneer, dal, curd and soya" },
  { value: "nonveg", label: "Non-veg", sources: "chicken, fish, eggs, dal and curd" },
  { value: "jain", label: "Jain", sources: "dal, paneer, curd, chana and moong" },
];

export const MIN_WEIGHT_KG = 30;
export const MAX_WEIGHT_KG = 250;

export type ProteinResult = {
  /** Daily protein target in grams. */
  targetGrams: number;
  /** Roughly how many flagship bowls that equals (1 decimal). */
  bowls: number;
  /** Everyday foods that fit the chosen diet. */
  dietSources: string;
};

/**
 * The one place the calculator maths lives.
 * Returns null when the weight is missing or outside a sensible range.
 */
export function calculateProtein(
  weightKg: number,
  goal: Goal,
  diet: Diet,
): ProteinResult | null {
  if (!Number.isFinite(weightKg) || weightKg < MIN_WEIGHT_KG || weightKg > MAX_WEIGHT_KG) {
    return null;
  }
  const targetGrams = Math.round(weightKg * GOAL_MULTIPLIER[goal]);
  const gramsPerBowl = flagship.proteinGrams ?? 30;
  const bowls = Math.round((targetGrams / gramsPerBowl) * 10) / 10;
  const dietSources = DIETS.find((d) => d.value === diet)?.sources ?? "";
  return { targetGrams, bowls, dietSources };
}
