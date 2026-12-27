import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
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
      <ul className="flex flex-col gap-1.5">
        {items.map((item) => (
          <li key={item} className="text-sm text-muted-foreground">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="border-b border-border/60">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <Reveal>
          <SectionHeading index="02" label="About">
            About
          </SectionHeading>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mt-6 max-w-2xl text-muted-foreground">{about}</p>
        </Reveal>

        <Reveal delay={0.12} className="mt-12 flex flex-col gap-5">
          <SectionLabel>Experience</SectionLabel>
          <div className="flex flex-col gap-6">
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
                <p className="text-base text-muted-foreground">
                  {entry.summary}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.16} className="mt-12 flex flex-col gap-5">
          <SectionLabel>Education</SectionLabel>
          <div className="grid gap-6 sm:grid-cols-2">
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
                <p className="text-sm text-amber-400/90">{entry.institution}</p>
                {entry.detail && (
                  <p className="text-sm text-muted-foreground">
                    {entry.detail}
                  </p>
                )}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mt-12 flex flex-col gap-8">
          <div className="grid gap-8 sm:grid-cols-2">
            <SkillGroup label="Engineering" items={skills.engineering} />
            <SkillGroup label="Business" items={skills.business} />
          </div>

          {/* Hidden until a real hosted URL exists — no dead links. */}
          {profile.resumeUrl && (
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
          )}
        </Reveal>
      </div>
    </section>
  );
}
