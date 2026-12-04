type LogoProps = {
  size?: "sm" | "md" | "lg";
  /** "dark" = on Cobalt/Navy grounds (Butter seal); "light" = on Cream/white (Navy seal). */
  tone?: "dark" | "light";
  /** Extra classes for the seal, e.g. to hide it on small screens. */
  sealClassName?: string;
  showSeal?: boolean;
};

const wordSize = {
  sm: "text-[1.9rem] sm:text-[2.2rem]",
  md: "text-[2.6rem] sm:text-[3rem]",
  lg: "text-[3.6rem] sm:text-[5rem]",
};

const sealSize = {
  sm: "text-[0.5rem] px-1.5 py-1",
  md: "text-[0.6rem] px-2 py-1.5",
  lg: "text-[0.7rem] px-3 py-2",
};

export function Logo({
  size = "md",
  tone = "dark",
  sealClassName = "",
  showSeal = true,
}: LogoProps) {
  const sealTone =
    tone === "dark" ? "border-butter text-butter" : "border-navy text-navy";
  return (
    <span className="inline-flex items-center gap-3">
      <span className={`wordmark ${wordSize[size]}`}>Yumzo</span>
      {showSeal && (
        <span
          aria-hidden="true"
          className={`label-caps flex-col items-center border-2 leading-[1.6] ${sealTone} ${sealSize[size]} ${sealClassName || "inline-flex"}`}
        >
          <span>Protein</span>
          <span>Food Co.</span>
          <span>Est. India</span>
        </span>
      )}
    </span>
  );
}
