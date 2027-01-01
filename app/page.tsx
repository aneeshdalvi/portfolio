import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { About } from "@/components/sections/about";
import { Allocation } from "@/components/sections/allocation";
import { Career } from "@/components/sections/career";
import { Contact } from "@/components/sections/contact";

// Single-page staff brief: identity, proof, work, about, optional demo, career.
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Projects />
        <About />
        <Allocation />
        <Career />
      </main>
      <Contact />
    </>
  );
}
