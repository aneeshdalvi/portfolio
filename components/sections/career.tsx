import Image from "next/image";
import { education, experience } from "@/lib/content";

function Entry({
  title,
  period,
  children,
}: {
  title: string;
  period: string;
  children: React.ReactNode;
}) {
  return (
    <li className="border-t py-6">
      <div className="flex flex-wrap justify-between gap-x-6">
        <h4 className="text-lg font-semibold">{title}</h4>
        <p className="text-muted-foreground tabular-nums">{period}</p>
      </div>
      {children}
    </li>
  );
}

// Readable role list. The previous Gantt timeline hid titles on short blocks.
export function Career() {
  return (
    <section id="career" className="border-t">
      <div className="shell py-14 lg:py-20">
        <h2 className="display text-[clamp(2.2rem,5vw,3.8rem)]">
          Career &amp; education
        </h2>

        <div className="mt-10 grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">Experience</h3>
            <ol className="mt-6">
              {experience.map((entry) => (
                <Entry
                  key={entry.period}
                  title={entry.role}
                  period={entry.period}
                >
                  <p className="mt-1 flex items-center gap-2">
                    <Image
                      src={entry.logo}
                      alt=""
                      width={24}
                      height={24}
                      className="h-6 w-auto"
                    />
                    {entry.org}
                    {entry.orgNote && ` (${entry.orgNote})`}
                  </p>
                  <div className="mt-3 max-w-[62ch] space-y-2 leading-relaxed text-pretty text-muted-foreground">
                    <p>{entry.summary}</p>
                    {entry.detail && <p>{entry.detail}</p>}
                  </div>
                </Entry>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">Education</h3>
            <ol className="mt-6">
              {education.map((entry) => (
                <Entry
                  key={entry.period}
                  title={entry.degree}
                  period={entry.period}
                >
                  <p>{entry.field}</p>
                  <p className="mt-3 flex items-center gap-2 text-muted-foreground">
                    <Image
                      src={entry.logo}
                      alt=""
                      width={28}
                      height={28}
                      className="h-7 w-auto"
                    />
                    {entry.institution}
                  </p>
                  {entry.detail && (
                    <p className="text-muted-foreground">{entry.detail}</p>
                  )}
                </Entry>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
