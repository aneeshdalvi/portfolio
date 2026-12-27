import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";
import { about, education, experience, profile, skills } from "@/lib/content";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
      {children}
    </h3>
  );
}

function SkillGroup({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-3">
      <SectionLabel>{label}</SectionLabel>
      <div className="flex flex-wrap gap-1.5">
        {items.map((item) => (
          <Badge key={item} variant="outline" className="font-mono text-[11px]">
            {item}
          </Badge>
        ))}
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="border-b border-border/60">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <Reveal>
          <h2 className="text-2xl font-semibold tracking-tight">About</h2>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mt-6 max-w-2xl text-muted-foreground">{about}</p>
        </Reveal>

        <div className="mt-12 grid gap-12 sm:grid-cols-2">
          <Reveal delay={0.12} className="flex flex-col gap-5">
            <SectionLabel>Experience</SectionLabel>
            <div className="flex flex-col gap-5">
              {experience.map((entry) => (
                <div
                  key={`${entry.org}-${entry.period}`}
                  className="flex flex-col gap-1 border-l border-border/60 pl-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <p className="text-sm font-medium">{entry.role}</p>
                    <p className="font-mono text-xs text-muted-foreground">
                      {entry.period}
                    </p>
                  </div>
                  <p className="text-sm text-amber-400/90">{entry.org}</p>
                  <p className="text-sm text-muted-foreground">
                    {entry.summary}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.16} className="flex flex-col gap-5">
            <SectionLabel>Education</SectionLabel>
            <div className="flex flex-col gap-5">
              {education.map((entry) => (
                <div
                  key={`${entry.institution}-${entry.degree}`}
                  className="flex flex-col gap-1 border-l border-border/60 pl-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <p className="text-sm font-medium">
                      {entry.degree}
                      <span className="text-muted-foreground">
                        {" "}
                        · {entry.field}
                      </span>
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                      {entry.period}
                    </p>
                  </div>
                  <p className="text-sm text-amber-400/90">
                    {entry.institution}
                  </p>
                  {entry.detail && (
                    <p className="text-sm text-muted-foreground">
                      {entry.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mt-12 flex flex-col gap-8">
          <div className="grid gap-8 sm:grid-cols-2">
            <SkillGroup label="Engineering" items={skills.engineering} />
            <SkillGroup label="Business" items={skills.business} />
          </div>

          <Button
            variant="outline"
            className="w-fit"
            render={
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View resume
              </a>
            }
          />
        </Reveal>
      </div>
    </section>
  );
}
