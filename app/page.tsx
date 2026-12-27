import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Career } from "@/components/sections/career";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Projects />
        <Career />
      </main>
      <Contact />
    </>
  );
}
