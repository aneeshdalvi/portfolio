import { AllocationDemo } from "@/components/allocation-demo";
import { projects } from "@/lib/content";

// Optional depth after the work scan and About. Sample numbers only.
export function Allocation() {
  const featured = projects[0];

  return (
    <section id="allocation" aria-label="Allocation walkthrough" className="border-t">
      <div className="shell pt-12 lg:pt-16">
        <h2 className="display text-[clamp(2rem,4vw,3.2rem)]">
          Allocation walkthrough
        </h2>
        <p className="mt-3 max-w-[52ch] text-muted-foreground">
          A scripted example of the Allocation Platform. Sample numbers only. No
          live model and no company data.
        </p>
      </div>
      <AllocationDemo project={featured} />
    </section>
  );
}
