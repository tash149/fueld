import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { ProteinGap } from "@/components/ProteinGap";
import { Calculator } from "@/components/Calculator";
import { Menu } from "@/components/Menu";
import { HowItWorks } from "@/components/HowItWorks";
import { WholeLabel } from "@/components/WholeLabel";
import { SocialStrip } from "@/components/SocialStrip";
import { Waitlist } from "@/components/Waitlist";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="label-caps sr-only z-[60] rounded-[10px] border-[3px] border-navy bg-butter px-4 py-3 text-xs focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <ProteinGap />
        <Calculator />
        <Menu />
        <HowItWorks />
        <WholeLabel />
        <SocialStrip />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
