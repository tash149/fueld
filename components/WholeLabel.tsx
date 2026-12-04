import { labelProduct, pricePerGramProtein } from "@/data/products";
import { ArchPack } from "./ArchPack";
import { SectionHeading } from "./SectionHeading";

const inr = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: n < 10 ? 2 : 0,
  }).format(n);

export function WholeLabel() {
  const p = labelProduct;
  const perGram = pricePerGramProtein(p);

  return (
    <section id="why-trust-us" aria-labelledby="label-title" className="bg-cream py-16 sm:py-24">
      <div className="wrap">
        <SectionHeading
          id="label-title"
          eyebrow="Why trust us"
          title="The whole label."
          intro="No hidden stuff. If it's in the bowl, it's on this page. In plain English, with the maths done for you."
        />

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[auto_1fr] lg:gap-12">
          <div className="yz-card stripes flex justify-center px-8 py-10 lg:sticky lg:top-28">
            <ArchPack product={p} size="lg" />
          </div>

          <article className="yz-card p-5 sm:p-8" aria-labelledby="label-product">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-[3px] border-navy pb-4">
              <h3 id="label-product" className="text-2xl font-extrabold leading-tight">
                {p.name}
              </h3>
              <p className="label-caps text-xs">Net wt {p.netWeightGrams} g</p>
            </div>

            <dl className="grid grid-cols-2 gap-px overflow-hidden border-b-[3px] border-navy bg-navy sm:grid-cols-4">
              {[
                { k: "Protein / pack", v: p.proteinGrams != null ? `${p.proteinGrams}g` : "TBD" },
                { k: "Price (MRP)", v: inr(p.priceInr) },
                { k: "Price / g protein", v: perGram != null ? inr(perGram) : "TBD" },
                { k: "Ingredients", v: String(p.ingredients?.length ?? 0) },
              ].map((f) => (
                <div key={f.k} className="bg-white px-3 py-4">
                  <dt className="label-caps text-[0.6rem]">{f.k}</dt>
                  <dd className="mt-1 font-display text-2xl text-cobalt sm:text-3xl">{f.v}</dd>
                </div>
              ))}
            </dl>

            {p.proteinSource && (
              <p className="mt-5 text-lg">
                <span className="label-caps mr-2 text-xs">Protein comes from:</span>
                <span className="font-semibold">{p.proteinSource}.</span>
              </p>
            )}

            <h4 className="label-caps mt-7 text-xs">Every ingredient, biggest first</h4>
            <ol className="mt-3 divide-y-2 divide-navy/15 border-y-2 border-navy">
              {p.ingredients?.map((ing) => (
                <li key={ing.name} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 py-3">
                  <span className="font-bold">{ing.name}</span>
                  <span className="font-bold tabular-nums">{ing.percent}%</span>
                  <span className="col-span-2 text-[0.95rem] leading-snug">{ing.plainEnglish}</span>
                </li>
              ))}
            </ol>

            {/* PLACEHOLDER: remove this note once the recipe, weights and price are final. */}
            <p className="mt-5 rounded-[10px] border-2 border-dashed border-navy bg-butter/50 px-4 py-3 text-sm">
              Sample label for preview. Final recipe, weights and price will be published here
              before launch.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
