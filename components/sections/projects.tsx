import { PageSpotlight } from "@/components/page-spotlight";
import { AllocationDemo } from "@/components/allocation-demo";
import { ProjectScene } from "@/components/project-scene";
import { projects } from "@/lib/content";

export function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projects" aria-label="Work">
      <AllocationDemo project={featured} />
      <div id="more-work" className="relative isolate pt-12 pb-16 lg:pt-20">
        <PageSpotlight />
        <div className="shell">
        <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)]">
          More platform work
        </h2>
        <p className="mt-4 mb-8 text-muted-foreground">
          Internal systems at Walmart Global Tech. Diagrams use illustrative
          data.
        </p>
        {rest.map((project) => (
          <article
            key={project.name}
            id={project.scene}
            className="grid items-center gap-x-[6%] gap-y-7 border-t py-10 md:grid-cols-[40%_54%] lg:py-16"
          >
            <div>
              {project.metric && (
                <p className="mb-6">
                  <span className="scroll-expand display block text-[clamp(3.8rem,6vw,6rem)] text-primary">
                    {project.metric.value}
                  </span>
                  <span className="mt-2 block font-medium">
                    {project.metric.label}
                  </span>
                </p>
              )}
              <h3 className="text-2xl font-semibold tracking-tight lg:text-3xl">
                {project.href ? (
                  <a className="underline" href={project.href}>
                    {project.name}
                  </a>
                ) : (
                  project.name
                )}
              </h3>
              <p className="mt-3 max-w-[50ch] leading-relaxed text-pretty text-muted-foreground lg:text-lg">
                {project.description}
              </p>
              <p className="mt-5 text-sm text-muted-foreground">
                {project.date} · {project.tech.join(", ")}
              </p>
              {project.repoHref && (
                <a className="underline" href={project.repoHref}>
                  Source on GitHub
                </a>
              )}
            </div>
            {project.scene && <ProjectScene scene={project.scene} />}
          </article>
        ))}
        </div>
      </div>
    </section>
  );
}
