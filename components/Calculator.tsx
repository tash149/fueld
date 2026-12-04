"use client";

import { useId, useState } from "react";
import {
  calculateProtein,
  DIETS,
  GOALS,
  MAX_WEIGHT_KG,
  MIN_WEIGHT_KG,
  type Diet,
  type Goal,
} from "@/lib/protein";

export function Calculator() {
  const [weight, setWeight] = useState("");
  const [goal, setGoal] = useState<Goal>("build");
  const [diet, setDiet] = useState<Diet>("veg");
  const weightId = useId();
  const hintId = useId();

  const result = weight === "" ? null : calculateProtein(Number(weight), goal, diet);
  const outOfRange = weight !== "" && result === null;

  return (
    <section
      id="calculator"
      aria-labelledby="calc-title"
      className="border-y-[3px] border-navy bg-butter py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="max-w-2xl">
          <p className="label-caps text-xs text-cobalt">10-second teaser</p>
          <h2 id="calc-title" className="mt-3 font-display text-[2.3rem] leading-[1.08] sm:text-5xl">
            Find my protein number
          </h2>
          <p className="mt-4 text-lg leading-relaxed">
            Three taps. One number. This is a sneak peek of the Yumzo tracker, which will tell you
            how many grams you&apos;re short today and how to close the gap.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <form className="yz-card p-6 sm:p-8" onSubmit={(e) => e.preventDefault()} noValidate>
            <label htmlFor={weightId} className="label-caps block text-xs">
              Your weight (kg)
            </label>
            <input
              id={weightId}
              type="number"
              inputMode="decimal"
              min={MIN_WEIGHT_KG}
              max={MAX_WEIGHT_KG}
              placeholder="e.g. 65"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              aria-describedby={hintId}
              aria-invalid={outOfRange}
              className="field mt-2 max-w-[12rem] text-lg font-semibold"
            />
            <p id={hintId} className={`mt-2 text-sm ${outOfRange ? "font-semibold text-[#b3261e]" : ""}`}>
              {outOfRange
                ? `Enter a weight between ${MIN_WEIGHT_KG} and ${MAX_WEIGHT_KG} kg.`
                : "We don't store this. It stays on your phone."}
            </p>

            <fieldset className="mt-7">
              <legend className="label-caps text-xs">Your goal</legend>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {GOALS.map((g) => (
                  <label key={g.value} className="pill">
                    <input
                      type="radio"
                      name="goal"
                      value={g.value}
                      checked={goal === g.value}
                      onChange={() => setGoal(g.value)}
                      className="sr-only"
                    />
                    {g.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-7">
              <legend className="label-caps text-xs">How you eat</legend>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {DIETS.map((d) => (
                  <label key={d.value} className="pill">
                    <input
                      type="radio"
                      name="diet"
                      value={d.value}
                      checked={diet === d.value}
                      onChange={() => setDiet(d.value)}
                      className="sr-only"
                    />
                    {d.label}
                  </label>
                ))}
              </div>
            </fieldset>
          </form>

          <div className="on-dark yz-card flex flex-col bg-cobalt p-6 text-white sm:p-8">
            <p className="label-caps text-xs text-butter">Your daily protein target</p>
            <output aria-live="polite" className="mt-2 block">
              {result ? (
                <>
                  <span className="block font-display text-[4.5rem] leading-none text-butter sm:text-[6rem]">
                    {result.targetGrams}g
                  </span>
                  <span className="mt-5 block text-lg font-medium leading-relaxed">
                    That&apos;s about {result.bowls} Yumzo{" "}
                    {result.bowls === 1 ? "bowl's" : "bowls'"} worth. Don&apos;t worry, we&apos;ll
                    help you close it.
                  </span>
                  <span className="mt-3 block text-base text-cream">
                    Real food counts too: {result.dietSources} all chip in.
                  </span>
                </>
              ) : (
                <>
                  <span className="block font-display text-[4.5rem] leading-none text-butter sm:text-[6rem]">
                    ??g
                  </span>
                  <span className="mt-5 block text-lg font-medium">
                    Pop in your weight and we&apos;ll do the maths.
                  </span>
                </>
              )}
            </output>

            <div className="mt-auto pt-8">
              <a href="#waitlist" className="btn btn-butter w-full sm:w-auto">
                Get early access to the Yumzo tracker
              </a>
              <p className="mt-4 text-sm text-cream">
                A simple everyday guide based on body weight, not medical advice. If you have a
                health condition, check with your doctor.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
