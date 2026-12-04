type ProteinBadgeProps = {
  grams: number | null;
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Hide from screen readers when the parent already describes it. */
  decorative?: boolean;
};

const sizes = {
  sm: { box: "h-16 w-16", num: "text-xl", cap: "text-[0.5rem]" },
  md: { box: "h-24 w-24", num: "text-[2rem]", cap: "text-[0.6rem]" },
  lg: { box: "h-28 w-28 sm:h-36 sm:w-36", num: "text-[2.4rem] sm:text-[3rem]", cap: "text-[0.65rem] sm:text-xs" },
};

/** Round Butter "20g / PROTEIN" badge. */
export function ProteinBadge({
  grams,
  size = "md",
  className = "",
  decorative = false,
}: ProteinBadgeProps) {
  const s = sizes[size];
  const label =
    grams == null ? "Protein grams to be announced" : `${grams} grams of protein`;
  const a11y = decorative
    ? { "aria-hidden": true as const }
    : { role: "img", "aria-label": label };
  return (
    <div {...a11y} className={`badge wobble ${s.box} ${className}`}>
      <span aria-hidden="true" className={`font-display leading-none ${s.num}`}>
        {grams ?? "?"}g
      </span>
      <span aria-hidden="true" className={`label-caps mt-0.5 ${s.cap}`}>
        Protein
      </span>
    </div>
  );
}
