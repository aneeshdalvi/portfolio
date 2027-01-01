import { about, recognition, skills, writing } from "@/lib/content";

// Staff narrative on the page, not behind a drawer.
export function About() {
  return (
    <section id="about" className="border-t bg-secondary">
      <div className="shell grid gap-12 py-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-20 lg:py-20">
        <div>
          <h2 className="display text-[clamp(2.2rem,5vw,3.8rem)]">About</h2>
          <div className="mt-6 max-w-[58ch] space-y-4 text-lg leading-relaxed text-pretty">
            {about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <h3 className="mt-10 text-lg font-semibold tracking-tight">
            Recognition
          </h3>
          <ul className="mt-4 space-y-3">
            {recognition.map((item) => (
              <li key={item.title}>
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.detail}</p>
              </li>
            ))}
          </ul>

          <h3 className="mt-10 text-lg font-semibold tracking-tight">Writing</h3>
          <p className="mt-3 max-w-[52ch]">
            <a
              href={writing.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline-offset-4 hover:text-primary hover:underline"
            >
              {writing.title}
            </a>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {writing.outlet} · {writing.date}
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold tracking-tight">Skills</h3>
          <dl className="mt-4 divide-y border-y">
            {skills.map(({ label, items }) => (
              <div
                key={label}
                className="grid gap-1 py-3 sm:grid-cols-[8.5rem_1fr] sm:gap-4"
              >
                <dt className="text-sm font-medium">{label}</dt>
                <dd className="text-sm leading-snug text-muted-foreground">
                  {items}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
