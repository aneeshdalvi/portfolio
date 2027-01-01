import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { profile, proof } from "@/lib/content";

// First screen: level, employer, domain, and named outcomes. No typing delay.
export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="border-b">
      <div className="shell grid items-end gap-8 py-8 md:grid-cols-[minmax(0,1fr)_16rem] md:gap-14 md:py-16 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div>
          {profile.availability && (
            <p className="mb-4 flex items-center gap-2 text-sm font-medium md:mb-5">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-available"
              />
              {profile.availability}
            </p>
          )}
          <div className="flex items-start justify-between gap-4 md:block">
            <div>
              <p className="text-base font-semibold tracking-tight md:text-lg">
                {profile.role}
                <span className="font-medium text-muted-foreground">
                  {" "}
                  at {profile.company.name}
                </span>
              </p>
              <h1 className="display mt-3 text-[clamp(2.4rem,8vw,5.4rem)]">
                {profile.name}
              </h1>
            </div>
            {/* Small portrait on phones so the proof row stays in the first screen. */}
            <div className="relative w-[4.75rem] shrink-0 md:hidden">
              <Image
                src="/aneesh.jpg"
                alt={`Portrait of ${profile.name}`}
                width={576}
                height={720}
                preload
                sizes="76px"
                className="aspect-[4/5] w-full rounded-sm object-cover object-[50%_18%]"
              />
            </div>
          </div>
          <p className="mt-4 max-w-[38ch] text-lg leading-snug text-pretty text-muted-foreground md:mt-5 md:text-xl">
            {profile.tagline}
          </p>
          <p className="mt-3 text-sm text-muted-foreground">{profile.location}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 font-medium md:mt-7">
            <a
              href="#projects"
              className="inline-flex items-center gap-3 rounded-lg bg-primary px-5 py-3.5 text-white transition-colors hover:bg-foreground"
            >
              See the work <ArrowDown size={18} />
            </a>
            {profile.resumeUrl ? (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-3 hover:text-primary"
              >
                View résumé <ArrowUpRight size={17} />
              </a>
            ) : (
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-3 hover:text-primary"
              >
                LinkedIn <ArrowUpRight size={17} />
              </a>
            )}
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 py-3 hover:text-primary"
            >
              Email
            </a>
          </div>
        </div>
        <div className="relative hidden md:mx-0 md:block md:w-full">
          <Image
            src="/aneesh.jpg"
            alt={`Portrait of ${profile.name}`}
            width={576}
            height={720}
            preload
            sizes="18rem"
            className="aspect-[4/5] w-full rounded-sm object-cover object-[50%_18%]"
          />
        </div>
      </div>

      {/* Named proof so the figures are not orphan claims. */}
      <div className="border-t">
        <div className="shell grid grid-cols-2 gap-x-6 gap-y-6 py-6 md:grid-cols-4 md:gap-8 md:py-8">
          {proof.map((item) => (
            <a key={item.href} href={item.href} className="group block">
              <span className="block text-[clamp(1.7rem,4vw,2.6rem)] leading-none font-semibold tracking-[-0.04em] text-primary">
                {item.value}
              </span>
              <span className="mt-2 block text-sm leading-snug font-medium">
                {item.label}
              </span>
              <span className="mt-1 block text-sm text-muted-foreground group-hover:text-primary">
                {item.project}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
