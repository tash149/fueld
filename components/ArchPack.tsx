import type { Product } from "@/data/products";
import { ProteinBadge } from "./ProteinBadge";

type ArchPackProps = {
  product: Product;
  size?: "md" | "lg";
  showBadge?: boolean;
};

/** Arch-topped Cobalt product pack, drawn in CSS. */
export function ArchPack({ product, size = "md", showBadge = true }: ArchPackProps) {
  const lg = size === "lg";
  const protein =
    product.proteinGrams == null
      ? "protein grams to be announced"
      : `${product.proteinGrams} grams of protein`;
  return (
    <div
      role="img"
      aria-label={`Yumzo ${product.name} pack, ${protein}, net weight ${product.netWeightGrams} grams`}
      className={`arch flex flex-col items-center border-[3px] border-navy bg-cobalt text-center shadow-block ${
        lg ? "w-[230px] px-5 pb-6 pt-12 sm:w-[270px]" : "w-[188px] px-4 pb-5 pt-10"
      }`}
    >
      <span aria-hidden="true" className={`wordmark ${lg ? "text-[2.6rem] sm:text-[3rem]" : "text-[2.1rem]"}`}>
        Yumzo
      </span>
      <span
        aria-hidden="true"
        className={`label-caps mt-2 w-full border-y-2 border-butter py-1 text-butter ${
          lg ? "text-[0.65rem]" : "text-[0.55rem]"
        }`}
      >
        {product.packLabel}
      </span>
      <span
        aria-hidden="true"
        className={`mt-3 flex min-h-[2.1em] items-center font-display leading-[1.05] text-butter ${lg ? "text-[1.7rem]" : "text-[1.3rem]"}`}
      >
        {product.packName}
      </span>
      {showBadge && (
        <ProteinBadge grams={product.proteinGrams} size="sm" decorative className="mt-4" />
      )}
      <span aria-hidden="true" className="label-caps mt-4 text-[0.55rem] text-white">
        Net wt {product.netWeightGrams} g
      </span>
    </div>
  );
}
