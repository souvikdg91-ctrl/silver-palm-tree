import { SkipLink } from "@/components/accessibility/SkipLink";
import { Providers } from "@/components/Providers";
import { Hero } from "@/components/sections/Hero";
import { Opportunity } from "@/components/sections/Opportunity";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { PerfectPour } from "@/components/sections/PerfectPour";
import { PourAI } from "@/components/sections/PourAI";
import { EasySip } from "@/components/sections/EasySip";
import { ValueLoop } from "@/components/sections/ValueLoop";
import { Where } from "@/components/sections/Where";
import { Revenue } from "@/components/sections/Revenue";
import { Trust } from "@/components/sections/Trust";
import { Roadmap } from "@/components/sections/Roadmap";
import { Team } from "@/components/sections/Team";
import { Investors } from "@/components/sections/Investors";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <SkipLink />
      <Providers>
        <main id="main">
          <Hero />
          <Opportunity />
          <Ecosystem />
          <PerfectPour />
          <PourAI />
          <EasySip />
          <ValueLoop />
          <Where />
          <Revenue />
          <Trust />
          <Roadmap />
          <Team />
          <Investors />
          <FinalCta />
        </main>
        <Footer />
      </Providers>
    </>
  );
}
