import { flagship } from "@/data/products";
import { ArchPack } from "./ArchPack";
import { ProteinBadge } from "./ProteinBadge";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="on-dark overflow-hidden border-b-[6px] border-navy bg-cobalt text-white"
    >
      <div className="wrap grid items-center gap-14 py-12 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:py-24">
        <div>
          <p className="label-caps text-xs text-butter">Protein Food Co. · Est. India</p>
          <h1
            id="hero-title"
            className="mt-4 font-display text-[2.75rem] leading-[1.04] sm:text-6xl lg:text-[4.6rem]"
          >
            Comfort food that&apos;s <span className="text-butter">secretly a gym bro.</span>
          </h1>
          {/* TODO: cite a source for "about half the protein we need" before launch. */}
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream sm:text-xl">
            Most of us eat about half the protein we need. Fixing that shouldn&apos;t mean boiled
            chicken and chalky shakes. It should taste like home and be ready in minutes.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <a href="#calculator" className="btn btn-butter">
              Find my protein number
            </a>
            <a href="#products" className="btn btn-cream">
              See the menu
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[400px] pb-6 pt-4 sm:pr-4">
          <div className="yz-card stripes flex justify-center px-6 pb-12 pt-10">
            <ArchPack product={flagship} size="lg" showBadge={false} />
          </div>
          <ProteinBadge
            grams={flagship.proteinGrams}
            size="lg"
            className="absolute -top-3 right-0 rotate-[8deg] sm:-right-4"
          />
          {flagship.callout && (
            <p className="callout absolute -bottom-1 -left-2 -rotate-3 text-xl sm:-left-6 sm:text-2xl">
              {flagship.callout}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
