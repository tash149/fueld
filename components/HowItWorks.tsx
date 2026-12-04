import { SectionHeading } from "./SectionHeading";

const steps = [
  {
    title: "Know your number.",
    body: "Your weight and your goal give you a daily protein target. Our calculator does it in ten seconds flat.",
  },
  {
    title: "See your gap.",
    body: "The Yumzo tracker (coming soon) shows how many grams you're short today. No spreadsheets, no lectures.",
  },
  {
    title: "Close it with real food, sometimes ours.",
    body: "Dal, paneer, eggs, curd, and on busy days a Yumzo bowl. Whatever gets you there, guilt not included.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="on-dark border-y-[3px] border-navy bg-cobalt py-16 sm:py-24"
    >
      <div className="wrap">
        <SectionHeading id="how-title" eyebrow="How Yumzo works" title="Three steps. Zero boiled chicken." tone="dark" />
        <ol className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
          {steps.map((s, i) => (
            <li key={s.title} className="yz-card yz-lift bg-cream p-6 sm:p-7">
              <span
                aria-hidden="true"
                className="wordmark block text-[4.5rem] [-webkit-text-stroke-width:0.035em]"
              >
                {i + 1}
              </span>
              <h3 className="mt-3 text-2xl font-extrabold leading-tight">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-3 leading-relaxed">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
