import { ProjectScene } from "@/components/project-scene";
import { projects } from "@/lib/content";

export function Projects() {
  const featured = projects[0];

  return (
    <section id="projects" aria-label="Work">
      <div className="shell py-14 lg:py-20">
        <h2 className="display text-[clamp(2.2rem,5vw,3.8rem)]">Selected work</h2>
        <p className="mt-4 max-w-[52ch] text-muted-foreground">
          Internal systems at Walmart Global Tech. No public demo or repository.
          Diagrams use illustrative data.
        </p>

        <ol className="mt-10">
          {projects.map((project) => (
            <li
              key={project.name}
              id={project.scene ?? "allocation-platform"}
              className="grid items-start gap-6 border-t py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,18rem)] md:gap-10 lg:py-10"
            >
              <article>
                <p className="text-sm text-muted-foreground tabular-nums">
                  {project.date}
                </p>
                <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="text-2xl font-semibold tracking-tight">
                    {project.href ? (
                      <a className="underline" href={project.href}>
                        {project.name}
                      </a>
                    ) : (
                      project.name
                    )}
                  </h3>
                  {project.metric && (
                    <p className="text-primary">
                      <span className="text-xl font-semibold tracking-tight">
                        {project.metric.value}
                      </span>{" "}
                      <span className="text-sm font-medium">
                        {project.metric.label}
                      </span>
                    </p>
                  )}
                </div>
                <p className="mt-1 text-sm font-medium">{project.summary}</p>
                <p className="mt-3 max-w-[58ch] leading-relaxed text-pretty text-muted-foreground">
                  {project.description}
                </p>
                <p className="mt-4 text-sm text-muted-foreground">
                  {project.tech.join(" · ")}
                </p>
                {project.repoHref && (
                  <a
                    className="mt-3 inline-block underline"
                    href={project.repoHref}
                  >
                    Source on GitHub
                  </a>
                )}
                {project.name === featured.name && (
                  <a
                    href="#allocation"
                    className="mt-4 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline"
                  >
                    Walk through a sample allocation change
                  </a>
                )}
              </article>
              {project.scene && (
                <div className="hidden md:block md:pt-6">
                  <ProjectScene scene={project.scene} />
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
