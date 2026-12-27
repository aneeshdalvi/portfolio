import { about, profile, skills } from "@/lib/content";

function SkillGroup({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-lg font-semibold">{label}</h3>
      <ul className="mt-3 space-y-1.5 text-muted-foreground">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export function About() {
  return (
    <section id="about" aria-label="About">
      <div className="shell grid gap-14 py-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20 lg:py-28">
        <div>
          <div className="max-w-[46ch] space-y-6 text-xl leading-normal text-pretty lg:text-2xl lg:leading-normal">
            {about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {/* Hidden until a real hosted URL exists, so there is no dead link. */}
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-md bg-primary px-5 py-3 font-medium text-primary-foreground transition-colors hover:bg-foreground"
            >
              View resume
            </a>
          )}
        </div>
        <div className="grid content-start gap-10 sm:grid-cols-2 lg:pt-1.5">
          <SkillGroup label="Engineering" items={skills.engineering} />
          <SkillGroup label="Business" items={skills.business} />
        </div>
      </div>
    </section>
  );
}
