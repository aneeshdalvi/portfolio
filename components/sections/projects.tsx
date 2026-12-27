import { ArrowUpRight, GitFork } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/lib/content";

export function Projects() {
  return (
    <section id="projects" className="border-b border-border/60">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <h2 className="text-2xl font-semibold tracking-tight">Projects</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <Card key={project.name} className="ring-border/60">
              <CardHeader className="flex-row items-start justify-between gap-2">
                <CardTitle className="text-base">
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-amber-400"
                  >
                    {project.name}
                    <ArrowUpRight className="size-3.5" />
                  </a>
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
              <CardContent className="text-muted-foreground">
                {project.description}
              </CardContent>
              <CardFooter className="flex flex-wrap items-center justify-between gap-2 border-t-0 bg-transparent pt-0">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="font-mono text-[11px]"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  {project.date}
                </span>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
