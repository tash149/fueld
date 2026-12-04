type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  tone = "light",
  align = "left",
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className={`label-caps text-xs ${dark ? "text-butter" : "text-cobalt"}`}>{eyebrow}</p>
      <h2
        id={id}
        className={`mt-3 font-display text-[2.3rem] leading-[1.08] sm:text-5xl ${
          dark ? "text-butter" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-white" : "text-navy"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
