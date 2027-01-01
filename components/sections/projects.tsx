import { AllocationDemo } from "@/components/allocation-demo";
import { ProjectScene } from "@/components/project-scene";
import { projects } from "@/lib/content";

export function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projects" aria-label="Work">
      <AllocationDemo project={featured} />
      <div id="more-work" className="shell py-14 lg:py-24">
        <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)]">
          More platform work<span className="text-primary">.</span>
        </h2>
        <p className="mt-4 mb-8 text-pretty text-muted-foreground lg:mb-12 lg:text-lg">
          Systems I built at Walmart Global Tech. Diagrams use illustrative
          data.
        </p>
        <div className="grid gap-x-[5%] gap-y-10 md:grid-cols-2 lg:gap-y-16">
          {rest.map((project) => (
            <article
              key={project.name}
              id={project.scene}
              className="project flex flex-col border-t pt-5 target:border-primary lg:pt-7"
            >
              <div className="mb-5 flex items-baseline justify-between gap-3">
                <h3 className="text-2xl leading-tight font-semibold tracking-[-.04em] lg:text-3xl">
                  {project.href ? (
                    <a className="underline" href={project.href}>
                      {project.name}
                    </a>
                  ) : (
                    project.name
                  )}
                </h3>
                <p className="shrink-0 text-sm text-muted-foreground tabular-nums">
                  {project.date}
                </p>
              </div>
              {project.scene && <ProjectScene scene={project.scene} />}
              {project.metric && (
                <p className="mt-6 flex items-center gap-4 lg:gap-5">
                  <span className="scroll-expand display text-[clamp(2.6rem,4.6vw,4rem)] text-primary">
                    {project.metric.value}
                  </span>
                  <span className="max-w-[24ch] leading-tight font-medium text-pretty lg:text-lg">
                    {project.metric.label}
                  </span>
                </p>
              )}
              <p className="mt-4 mb-5 leading-relaxed text-pretty text-muted-foreground lg:text-[1.0625rem]">
                {project.description}
              </p>
              <ul
                aria-label="Technologies"
                className="mt-auto flex flex-wrap gap-2"
              >
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-foreground/10 px-2 py-1 text-xs font-medium text-muted-foreground sm:px-2.5 sm:text-[.8125rem]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              {project.repoHref && (
                <a className="mt-4 underline" href={project.repoHref}>
                  Source on GitHub
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
