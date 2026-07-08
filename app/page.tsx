import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/ui/Footer";
import { Hero } from "@/components/sections/Hero";
import { BrandStrip } from "@/components/sections/BrandStrip";
import { Duties } from "@/components/sections/Duties";
import { RouteBuilder } from "@/components/sections/RouteBuilder";
import { BudgetCalculator } from "@/components/sections/BudgetCalculator";
import { Skills } from "@/components/sections/Skills";
import { Career } from "@/components/sections/Career";
import { ToolsAndNorms } from "@/components/sections/ToolsAndNorms";
import { MythQuiz } from "@/components/sections/MythQuiz";
import { Process } from "@/components/sections/Process";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <BrandStrip />
        <Duties />
        <RouteBuilder />
        <BudgetCalculator />
        <Skills />
        <Career />
        <ToolsAndNorms />
        <MythQuiz />
        <Process />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
