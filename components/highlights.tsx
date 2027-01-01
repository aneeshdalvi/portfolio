import { ArrowDownRight } from "lucide-react";
import { projects } from "@/lib/content";

const highlights = [
  { scene: "parallel", project: "Spark ETL redesign", label: "Annual savings" },
  {
    scene: "versions",
    project: "DataGate",
    label: "Fewer business-reported discrepancies",
  },
  { scene: "config", project: "Helix", label: "Less development time" },
] as const;

export function Highlights() {
  return (
    <div className="border-y bg-card">
      <div className="shell grid divide-y py-1 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:py-8">
        {highlights.map(({ scene, project, label }) => {
          const metric = projects.find((item) => item.scene === scene)?.metric;
          if (!metric) return null;

          return (
            <a
              key={scene}
              href={`#${scene}`}
              className="group grid grid-cols-[28%_1fr_auto] items-center gap-x-3 gap-y-0.5 py-4 sm:grid-cols-[1fr_auto] sm:grid-rows-[auto_1fr_auto] sm:items-start sm:gap-y-2 sm:px-[2.5vw] sm:py-0 sm:first:pl-0 sm:last:pr-0 xl:px-11"
            >
              <span className="row-span-2 text-[clamp(1.625rem,8vw,2.25rem)] leading-none font-semibold tracking-[-.06em] text-primary sm:row-span-1 sm:text-[clamp(2.375rem,4vw,3.625rem)]">
                {metric.value}
              </span>
              <span className="text-sm leading-tight font-medium text-pretty sm:col-span-2 sm:row-start-2 lg:text-base xl:text-[1.0625rem]">
                {label}
              </span>
              <span className="col-start-2 text-sm text-muted-foreground transition-colors group-hover:text-primary sm:col-span-2 sm:row-start-3 sm:col-start-1">
                {project}
              </span>
              <ArrowDownRight
                aria-hidden="true"
                className="col-start-3 row-span-2 row-start-1 size-5 text-muted-foreground group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-primary motion-safe:transition sm:col-start-2 sm:row-span-1 sm:mt-1 lg:size-6"
              />
            </a>
          );
        })}
      </div>
    </div>
  );
}
