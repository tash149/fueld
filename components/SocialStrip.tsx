import { SectionHeading } from "./SectionHeading";

export const INSTAGRAM_HANDLE = "@yumzo";
// PLACEHOLDER: confirm the Instagram profile URL once the handle is live.
export const INSTAGRAM_URL = "https://www.instagram.com/yumzo/";

const posts = [
  { kind: "post", line: "Grandma's taste. Gym's numbers.", bg: "bg-butter", text: "text-cobalt" },
  { kind: "story", line: "Snack o'clock is now protein o'clock.", bg: "bg-tangerine", text: "text-navy" },
  { kind: "post", line: "Desi on the outside. 30g on the inside.", bg: "bg-cobalt", text: "text-butter" },
];

export function SocialStrip() {
  return (
    <section aria-labelledby="social-title" className="border-t-[3px] border-navy bg-white py-16 sm:py-24">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="social-title" eyebrow={`On the gram · ${INSTAGRAM_HANDLE}`} title="Say it with your chest." />
          <a href={INSTAGRAM_URL} className="btn btn-butter" rel="noopener noreferrer" target="_blank">
            Follow {INSTAGRAM_HANDLE}
            <span className="sr-only"> on Instagram (opens in a new tab)</span>
          </a>
        </div>

        <ul className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-6">
          {posts.map((p) => (
            <li
              key={p.line}
              className={`yz-card yz-lift flex aspect-[4/3] flex-col sm:aspect-square justify-between p-6 ${p.bg}`}
            >
              <p className={`text-sm font-bold ${p.bg === "bg-cobalt" ? "text-white" : "text-navy"}`}>
                {INSTAGRAM_HANDLE} · {p.kind}
              </p>
              <p className={`font-display text-[2rem] leading-[1.08] sm:text-[1.7rem] lg:text-[2.3rem] ${p.text}`}>
                {p.line}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
