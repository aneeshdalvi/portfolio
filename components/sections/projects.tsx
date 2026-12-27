import { AllocationDemo } from "@/components/allocation-demo";
import { ProjectScene } from "@/components/project-scene";
import { projects, type Project } from "@/lib/content";

function ProjectName({ project }: { project: Project }) {
  // Internal work has no public URL, so it renders as plain text.
  if (!project.href) return project.name;
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline underline-offset-4"
    >
      {project.name}
    </a>
  );
}

function ProjectMeta({ project }: { project: Project }) {
  return (
    <>
      <p>{project.tech.join(", ")}</p>
      <p className="tabular-nums">{project.date}</p>
      {project.repoHref && (
        <a
          href={project.repoHref}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4"
        >
          Source on GitHub
        </a>
      )}
    </>
  );
}

export function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projects" aria-label="Work">
      <div className="bg-primary text-primary-foreground">
        <div className="shell grid gap-12 py-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20 lg:py-24">
          <div className="flex flex-col justify-between gap-8">
            <div>
              <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)]">
                <ProjectName project={featured} />
              </h2>
              <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-pretty">
                {featured.description}
              </p>
            </div>
            <div className="text-white/85">
              <ProjectMeta project={featured} />
            </div>
          </div>
          <AllocationDemo />
        </div>
      </div>

      <div className="shell py-10 lg:py-16">
        {rest.map((project) => (
          <article
            key={project.name}
            className="grid gap-x-10 gap-y-7 border-b py-10 md:grid-cols-2 lg:grid-cols-3 lg:py-12"
          >
            {project.metric && (
              <p>
                <span className="scroll-expand display block text-[clamp(4rem,7.4vw,6.75rem)] text-primary">
                  {project.metric.value}
                </span>
                <span className="mt-3 block font-medium">
                  {project.metric.label}
                </span>
              </p>
            )}
            <div className="md:row-span-2 lg:row-span-1">
              <h3 className="text-2xl font-semibold tracking-tight">
                <ProjectName project={project} />
              </h3>
              <p className="mt-3 max-w-[56ch] leading-relaxed text-pretty text-muted-foreground">
                {project.description}
              </p>
              <div className="mt-5 text-[0.9375rem] text-muted-foreground">
                <ProjectMeta project={project} />
              </div>
            </div>
            {project.scene && (
              <div className="md:col-start-1 md:row-start-2 lg:col-start-3 lg:row-start-1">
                <ProjectScene scene={project.scene} />
              </div>
            )}
          </article>
        ))}
        <p className="pt-8 text-muted-foreground">
          All five are internal Walmart Global Tech systems, so there are no
          public demos or repos to link.
        </p>
      </div>
    </section>
  );
}
