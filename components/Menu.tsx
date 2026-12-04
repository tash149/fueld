import { products } from "@/data/products";
import { ArchPack } from "./ArchPack";
import { SectionHeading } from "./SectionHeading";

export function Menu() {
  return (
    <section id="products" aria-labelledby="menu-title" className="bg-cream py-16 sm:py-24">
      <div className="wrap">
        <SectionHeading
          id="menu-title"
          eyebrow="The menu"
          title="Desi on the outside. Protein on the inside."
          intro="We're still in the kitchen. Tap Notify me and you'll hear the second a pack is ready."
        />

        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {products.map((p) => (
            <li key={p.id} className="yz-card yz-lift flex flex-col overflow-hidden">
              <div className="stripes relative flex justify-center border-b-[3px] border-navy px-4 pb-8 pt-8">
                <ArchPack product={p} />
                {p.flagship && (
                  <span className="tag tag-navy absolute left-3 top-3">Flagship</span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-extrabold leading-tight">{p.name}</h3>
                {p.callout && (
                  <p className="callout mt-3 self-start text-base">{p.callout}</p>
                )}
                <ul className="mt-3 flex flex-wrap gap-2" aria-label="Tags">
                  {p.tags.map((t, i) => (
                    <li key={t} className={`tag ${i === 0 ? "tag-navy" : ""}`}>
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 flex-1 leading-relaxed">{p.description}</p>
                <a
                  href="#waitlist"
                  className="btn btn-cobalt mt-5 w-full"
                  aria-label={`Notify me when ${p.name} launches`}
                >
                  Notify me
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
