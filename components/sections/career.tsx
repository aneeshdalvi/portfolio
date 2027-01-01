import { Download } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { education, experience, profile } from "@/lib/content";

const entries = [...experience, ...education];
const FIRST = Math.min(...entries.map((entry) => entry.from));
const LAST = Math.max(...entries.map((entry) => entry.to));
const years = Array.from({ length: LAST - FIRST }, (_, i) => FIRST + i);

// Grid lines along the year axis. Line 1 starts the header track, so the
// first year starts at line 2.
const lines = (lane: number, from: number, to: number) =>
  ({ "--lane": lane, "--from": from, "--to": to }) as CSSProperties;
const place = (lane: number, from: number, to: number) =>
  lines(lane, from - FIRST + 2, to - FIRST + 2);

const block =
  "bar relative m-px flex flex-col justify-between gap-1 overflow-hidden rounded-sm px-1.5 py-1.5 sm:px-2 text-[0.8125rem] leading-tight max-[359px]:text-xs xl:py-2";
const laneName = "pb-2 font-semibold xl:self-center xl:pb-0";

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
        <h4 className="text-lg font-semibold tracking-tight sm:text-xl">
          {title}
        </h4>
        <p className="text-sm leading-7 text-muted-foreground tabular-nums">
          {period}
        </p>
      </div>
      {children}
    </li>
  );
}

export function Career() {
  return (
    <section id="career" className="border-t bg-card">
      <div className="shell pt-14 pb-10 lg:pt-24 lg:pb-16">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)]">
            Career &amp; education<span className="text-primary">.</span>
          </h2>
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 py-3 font-medium text-primary underline-offset-4 hover:underline"
            >
              Download résumé <Download size={18} />
            </a>
          )}
        </div>

        {/* Hidden from screen readers: the lists below carry the same facts. */}
        <div
          aria-hidden="true"
          className="timeline mt-12"
          style={{ "--years": years.length } as CSSProperties}
        >
          <p style={lines(2, 1, 2)} className={laneName}>
            Work
          </p>
          <p style={lines(3, 1, 2)} className={laneName}>
            Study
          </p>
          {years.map((year) => (
            <p
              key={year}
              style={place(1, year, year + 1)}
              className="border-t border-foreground/25 pt-1 text-[0.8125rem] text-muted-foreground tabular-nums xl:border-t-0 xl:border-l xl:pt-0 xl:pb-3 xl:pl-2"
            >
              {year}
            </p>
          ))}
          {experience.map((entry) => (
            <div
              key={entry.period}
              style={place(2, entry.from, entry.to)}
              className={`${block} bg-primary text-primary-foreground`}
            >
              <span className="font-semibold">{entry.role}</span>
              {/* One-year blocks only have room for the logo, in the corner. */}
              <span
                className={
                  entry.to - entry.from > 1
                    ? "flex flex-wrap items-center gap-x-1 gap-y-0.5 text-xs tracking-tight"
                    : "absolute right-2 bottom-1.5 xl:bottom-2"
                }
              >
                <Image
                  src={entry.logoOnColor ?? entry.logo}
                  alt=""
                  width={18}
                  height={18}
                  className="h-4 w-auto shrink-0"
                />
                {entry.to - entry.from > 1 && entry.org}
              </span>
            </div>
          ))}
          {education.map((entry) => (
            <div
              key={entry.period}
              style={place(3, entry.from, entry.to)}
              className={`${block} bg-study text-white`}
            >
              <span className="font-semibold">{entry.degree}</span>
              <span className="flex items-center gap-1.5 text-xs tracking-tight">
                <Image
                  src={entry.logoOnColor}
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-auto shrink-0"
                />
                {entry.institution}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-10 lg:mt-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">
              Experience
            </h3>
            <ol className="career-path mt-5 [&>li:first-child_h4]:text-primary">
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
            <ol className="mt-5">
              {education.map((entry) => (
                <Entry
                  key={entry.period}
                  title={entry.degree}
                  period={entry.period}
                >
                  <p className="mt-1 flex items-center gap-2">
                    <Image
                      src={entry.logo}
                      alt=""
                      width={28}
                      height={28}
                      className="h-7 w-auto"
                    />
                    {entry.institution}
                  </p>
                  <p className="mt-3 text-pretty text-muted-foreground">
                    {entry.field}
                  </p>
                  {entry.detail && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {entry.detail}
                    </p>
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
