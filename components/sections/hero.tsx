import Image from "next/image";
import { HeroSpotlight } from "@/components/hero-spotlight";
import type { CSSProperties } from "react";
import { profile } from "@/lib/content";

export function Hero() {
  const words = profile.name.split(" ");

  return (
    <section
      id="top"
      className="grid scroll-mt-14 md:min-h-[min(46rem,calc(100svh-3.5rem))] md:grid-cols-[minmax(0,1fr)_40%]"
    >
      <div className="intro-portrait relative aspect-[6/5] overflow-hidden md:order-2 md:aspect-auto">
        <Image
          src="/aneesh.jpg"
          alt={`Portrait of ${profile.name}`}
          fill
          preload
          sizes="(min-width: 768px) 40vw, 100vw"
          className="object-cover object-[50%_22%]"
        />
      </div>

      <div className="relative isolate flex flex-col justify-between gap-7 px-5 py-8 md:py-10 md:pr-10 md:pl-[max(clamp(1.25rem,4vw,3.5rem),calc((100vw-84rem)/2+3.5rem))]">
        <HeroSpotlight />
        <h1 className="intro-name display text-[clamp(3.75rem,min(10.5vw,17svh),10rem)]">
          <span className="intro-greeting mb-[0.45em] block text-[max(1.375rem,0.27em)] leading-none font-medium tracking-tight">
            Hi, I&apos;m{" "}
          </span>
          {/* Letters are split only for the animation; read as one name. */}
          <span className="sr-only">{profile.name}</span>
          {words.map((word, w) => (
            <span key={word} aria-hidden="true" className="block">
              {[...word].map((letter, i) => (
                <span
                  key={i}
                  className="intro-letter"
                  style={
                    {
                      "--i": words.slice(0, w).join("").length + i,
                    } as CSSProperties
                  }
                >
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div className="intro-text">
          <p className="flex items-center gap-2.5 text-lg leading-snug font-semibold sm:text-xl">
            <Image
              src={profile.company.logo}
              alt=""
              width={32}
              height={32}
              className="size-8 shrink-0"
            />
            <span>
              {profile.role} at {profile.company.name}
            </span>
          </p>
          <p className="mt-4 max-w-[40ch] text-xl leading-snug font-medium text-pretty sm:text-2xl lg:text-[1.75rem]">
            {profile.tagline}
          </p>
          <ul className="mt-5 space-y-1 text-muted-foreground">
            {profile.degrees.map((degree) => (
              <li key={degree.name} className="flex items-center gap-2.5">
                {/* Same width as the company logo, so the text lines up. */}
                <Image
                  src={degree.logo}
                  alt=""
                  width={32}
                  height={24}
                  className="h-6 w-8 shrink-0 object-contain"
                />
                {degree.name}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a
              href="#projects"
              className="rounded-md bg-primary px-5 py-3 font-medium text-primary-foreground transition-colors hover:bg-foreground"
            >
              See the work
            </a>
            <a
              href="#contact"
              className="py-3 font-medium underline decoration-border decoration-2 underline-offset-6 hover:decoration-primary"
            >
              Get in touch
            </a>
            {profile.availability && (
              <p className="flex items-center gap-2.5 font-medium">
                <span
                  aria-hidden="true"
                  className="size-2.5 rounded-full bg-study"
                />
                {profile.availability}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
