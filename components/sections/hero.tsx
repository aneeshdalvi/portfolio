import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { HeroPortrait } from "@/components/hero-portrait";
import { PageSpotlight } from "@/components/page-spotlight";
import { profile } from "@/lib/content";
import { Highlights } from "@/components/highlights";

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
        <PageSpotlight />
        <div className="shell hero-layout">
          <HeroPortrait name={profile.name} />
          <div className="hero-status flex items-center gap-5 text-sm font-medium">
            {profile.availability && (
              <a
                href="#contact"
                className="flex items-center gap-2.5 py-2 hover:underline underline-offset-4"
              >
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-available ring-4 ring-available/10"
                />
                {profile.availability}
              </a>
            )}
            <span className="hidden items-center gap-1.5 text-muted-foreground sm:flex">
              <MapPin size={15} /> {profile.location}
            </span>
          </div>
          <div className="hero-identity">
            <p className="mb-2 text-xl leading-none font-medium tracking-tight md:text-[clamp(1.375rem,2.2vw,2rem)]">
              <span className="sr-only">{greeting}</span>
              <TypedText text={greeting} />
            </p>
            <h1
              aria-label={profile.name}
              className="intro-name font-bold tracking-[-0.057em]"
            >
              <TypedText
                text={profile.name + "."}
                start={greeting.length + pause - 1}
              />
            </h1>
          </div>
          <div className="hero-details">
            <p className="flex items-center gap-2.5 text-lg leading-snug font-semibold tracking-tight lg:text-[clamp(1.25rem,1.8vw,1.625rem)]">
              <Image
                src={profile.company.logo}
                alt=""
                width={28}
                height={28}
                className="size-6 lg:size-7"
              />
              <span>
                {profile.role} at{" "}
                <span className="whitespace-nowrap">
                  {profile.company.name}
                </span>
              </span>
            </p>
            <p className="mt-3 max-w-[46ch] text-lg leading-[1.45] text-pretty text-muted-foreground lg:text-[clamp(1.25rem,1.6vw,1.4375rem)]">
              {profile.tagline}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 font-medium sm:gap-x-8 lg:mt-8">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-xl bg-primary px-5 py-3.5 text-white transition-colors hover:bg-foreground max-[360px]:px-3 sm:gap-5 sm:px-6"
              >
                View work{" "}
                <ArrowDown
                  size={18}
                  className="motion-safe:transition-transform group-hover:translate-y-0.5"
                />
              </a>
              <a
                href={profile.resumeUrl || profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 py-3 hover:text-primary"
              >
                {profile.resumeUrl ? "View résumé" : "LinkedIn"}{" "}
                <ArrowUpRight
                  size={18}
                  className="motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
      <Highlights />
    </section>
  );
}
