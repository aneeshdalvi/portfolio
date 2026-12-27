import { ArrowUpRight, GitFork } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { projects, type Project } from "@/lib/content";

function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <Card className="h-full ring-border/60 transition-all duration-200 hover:-translate-y-1 hover:ring-amber-400/40 hover:shadow-[0_8px_30px_-12px_rgba(245,158,11,0.25)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <CardHeader className="flex-row items-start justify-between gap-2">
        <CardTitle className={featured ? "text-xl" : "text-base"}>
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-amber-400"
            >
              {project.name}
              <ArrowUpRight className={featured ? "size-4" : "size-3.5"} />
            </a>
          ) : (
            // Internal/proprietary work — render plain rather than linking nowhere.
            project.name
          )}
        </CardTitle>
        {project.repoHref && (
          <a
            href={project.repoHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} source on GitHub`}
            className="text-muted-foreground hover:text-foreground"
          >
            <GitFork className="size-4" />
          </a>
        )}
      </CardHeader>
      <CardContent
        className={
          featured
            ? "max-w-2xl text-base text-muted-foreground"
            : "text-muted-foreground"
        }
      >
        {project.description}
      </CardContent>
      <CardFooter className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t-0 bg-transparent pt-0">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <Badge key={tech} variant="outline" className="font-mono text-[11px]">
              {tech}
            </Badge>
          ))}
        </div>
        <span className="font-mono text-xs text-muted-foreground">
          {project.date}
        </span>
      </CardFooter>
    </Card>
  );
}

export function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="border-b border-border/60">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <SectionHeading index="01" label="Projects">
            Projects
          </SectionHeading>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
            Platform work at Walmart Global Tech. These are internal systems,
            so there are no public repos or demos to link.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-col gap-6">
          {featured && (
            <Reveal>
              <ProjectCard project={featured} featured />
            </Reveal>
          )}

          {rest.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2">
              {rest.map((project, index) => (
                <Reveal
                  key={project.name}
                  delay={(index + 1) * 0.08}
                  className="h-full"
                >
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
