import { ArrowDown, ArrowDownRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { HeroSpotlight } from "@/components/hero-spotlight";
import { profile } from "@/lib/content";

const highlights = [
  { value: "$750K", label: "Annual savings", href: "#parallel" },
  {
    value: "100%",
    label: "Fewer business-reported discrepancies",
    href: "#versions",
  },
  { value: "50%", label: "Less development time", href: "#config" },
];

const greeting = "Hi, I’m";
const pause = 3;

function TypedText({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <span aria-hidden="true">
      {Array.from(text).map((letter, index, letters) =>
        letter === " " ? (
          " "
        ) : (
          <span
            key={index}
            className="name-letter"
            style={
              {
                "--index": start + index,
                "--beats":
                  index === letters.length - 1
                    ? pause
                    : letters[index + 1] === " "
                      ? 2
                      : 1,
              } as CSSProperties
            }
          >
            {letter}
          </span>
        ),
      )}
    </span>
  );
}

export function Hero() {
  return (
    <section id="top" aria-label="Introduction">
      <div className="relative isolate">
        <HeroSpotlight />
        <div className="shell hero-layout">
          <div className="intro-portrait relative">
            <div className="absolute inset-0 overflow-hidden rounded-2xl">
              <Image
                src="/aneesh.jpg"
                alt={`Portrait of ${profile.name}`}
                fill
                preload
                sizes="(min-width: 768px) 34vw, 104px"
                className="object-cover object-[50%_24%]"
              />
            </div>
          </div>
          <div className="hero-identity">
            {profile.availability && (
              <p className="mb-4 flex items-center gap-2 text-sm font-medium md:mb-8 md:text-base">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-study ring-4 ring-study/10"
                />
                {profile.availability}
              </p>
            )}
            <p className="mb-2 text-xl leading-none font-medium tracking-tight md:mb-3 md:text-[min(2.25vw,1.875rem)]">
              <span className="sr-only">{greeting}</span>
              <TypedText text={greeting} />
            </p>
            <h1
              aria-label={profile.name}
              className="intro-name font-bold tracking-[-0.06em]"
            >
              <TypedText
                text={profile.name + "."}
                start={greeting.length + pause - 1}
              />
            </h1>
          </div>
          <div className="hero-details">
            <p className="flex items-center gap-2.5 text-lg leading-snug font-semibold tracking-tight lg:text-2xl">
              <Image src={profile.company.logo} alt="" width={28} height={28} />
              <span>
                {profile.role} at {profile.company.name}
              </span>
            </p>
            <p className="mt-4 max-w-[42ch] text-lg leading-snug text-pretty text-muted-foreground lg:text-2xl">
              {profile.tagline}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 font-medium lg:mt-9">
              <a
                href="#projects"
                className="inline-flex items-center gap-4 rounded-lg bg-primary px-5 py-3.5 text-white transition-colors hover:bg-foreground"
              >
                See the work <ArrowDown size={18} />
              </a>
              <a
                href={profile.resumeUrl || profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-3 hover:text-primary"
              >
                {profile.resumeUrl ? "View résumé" : "LinkedIn"}{" "}
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-y">
        <div className="shell grid grid-cols-3 gap-3 py-6 md:gap-10 md:py-9">
          {highlights.map(({ value, label, href }) => (
            <a
              key={value}
              href={href}
              className="group flex flex-col gap-2 sm:border-l sm:pl-6 sm:first:border-0 sm:first:pl-0 md:pl-10"
            >
              <span className="flex items-center gap-2 text-[clamp(1.6rem,6.8vw,3.5rem)] leading-none font-semibold tracking-[-.05em] text-primary">
                {value}
                <ArrowDownRight className="hidden size-5 transition-transform group-hover:translate-x-1 group-hover:translate-y-1 sm:block" />
              </span>
              <span className="text-sm leading-tight font-medium text-pretty max-[359px]:text-xs md:text-lg">
                {label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
