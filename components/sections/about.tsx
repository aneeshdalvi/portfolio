import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";
import { about, experience, profile, skills } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="border-b border-border/60">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <Reveal>
          <h2 className="text-2xl font-semibold tracking-tight">About</h2>
        </Reveal>

        <div className="mt-8 grid gap-12 sm:grid-cols-[1.4fr_1fr]">
          <Reveal delay={0.08} className="flex flex-col gap-6">
            <p className="text-muted-foreground">{about}</p>

            <div className="flex flex-col gap-4">
              {experience.map((entry) => (
                <div
                  key={`${entry.org}-${entry.period}`}
                  className="flex flex-col gap-0.5 border-l border-border/60 pl-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <p className="text-sm font-medium">
                      {entry.role} · {entry.org}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                      {entry.period}
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {entry.summary}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.16} className="flex flex-col gap-6">
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="outline"
                  className="font-mono text-[11px]"
                >
                  {skill}
                </Badge>
              ))}
            </div>
            <Button
              variant="outline"
              className="w-fit"
              render={
                <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                  View resume
                </a>
              }
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
