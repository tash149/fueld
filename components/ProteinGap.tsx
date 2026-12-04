// PLACEHOLDER: the stat below is placeholder copy, not a real figure.
// TODO: replace with a real, sourced statistic and cite the source in STAT_SOURCE.
const STAT_VALUE = "7 in 10";
const STAT_TEXT = "urban Indians don't know their daily protein number.";
const STAT_SOURCE = "Placeholder figure. Source to be cited before launch.";

export function ProteinGap() {
  return (
    <section id="protein-gap" aria-labelledby="gap-title" className="bg-cream py-16 sm:py-24">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="label-caps text-xs text-cobalt">The protein gap</p>
          <h2 id="gap-title" className="mt-3 font-display text-[2.3rem] leading-[1.08] sm:text-5xl">
            Quick one: what&apos;s your protein number?
          </h2>
          <p className="mt-5 text-lg leading-relaxed">
            We know our screen time to the minute and our UPI spends to the rupee. Daily protein?
            Blank stare. No number, no tracking, no idea we&apos;re running short.
          </p>
          <p className="mt-4 text-lg font-semibold leading-relaxed">
            That&apos;s not a willpower problem. It&apos;s a nobody-told-you problem.
          </p>
        </div>

        <figure className="yz-card yz-lift bg-butter p-7 sm:p-10">
          <p className="font-display text-[4.2rem] leading-none text-cobalt sm:text-[6rem]">
            {STAT_VALUE}
          </p>
          <p className="mt-4 text-xl font-bold leading-snug sm:text-2xl">{STAT_TEXT}</p>
          <figcaption className="mt-6 border-t-2 border-navy pt-3 text-sm font-medium">
            * {STAT_SOURCE}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
