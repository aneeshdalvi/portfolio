"use client";

import { ArrowUpRight, Mail, MapPin, Plus, X } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { about, profile, recognition, skills, writing } from "@/lib/content";

export function AboutPanel({ linkClassName }: { linkClassName: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const content = useRef<HTMLDivElement>(null);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          ref.current?.showModal();
          content.current?.scrollTo(0, 0);
        }}
        className={`cursor-pointer whitespace-nowrap ${linkClassName}`}
      >
        About<span className="max-sm:hidden"> me</span>
      </button>

      <dialog
        ref={ref}
        aria-labelledby="about-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="about-panel m-0 ml-auto h-dvh max-h-none w-full max-w-[40rem] overflow-hidden bg-background text-foreground shadow-2xl backdrop:bg-black/40 backdrop:backdrop-blur-xs"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b px-5 py-2 sm:px-9 sm:py-3">
            <h2
              id="about-title"
              className="text-lg font-semibold tracking-tight"
            >
              About me
            </h2>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close About me"
              className="-mr-2 grid size-11 cursor-pointer place-items-center rounded-full transition-colors hover:bg-secondary"
            >
              <X size={22} />
            </button>
          </div>

          <div
            ref={content}
            role="region"
            aria-label="Profile and skills"
            tabIndex={0}
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:px-9 sm:py-6"
          >
            <div className="flex items-center gap-4 sm:gap-6">
              <Image
                src="/aneesh.jpg"
                alt=""
                width={96}
                height={96}
                className="size-18 shrink-0 rounded-full object-cover object-[50%_23%] sm:size-24"
              />
              <div>
                <h3 className="text-3xl leading-none font-bold tracking-[-.05em] sm:text-[2.75rem]">
                  {profile.name}
                  <span aria-hidden="true" className="text-primary">
                    .
                  </span>
                </h3>
                <p className="mt-2 text-sm leading-snug font-medium text-pretty sm:text-base">
                  {profile.role} at {profile.company.name}
                </p>
                <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin size={14} /> {profile.location}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3 leading-relaxed text-pretty sm:text-[1.0625rem] sm:leading-normal">
              <p className="text-[1.375rem] leading-[1.15] font-semibold tracking-[-.035em] text-balance sm:text-[1.625rem]">
                {about.headline}
              </p>
              <p>{about.background}</p>
              <p>{about.approach}</p>
              <p>{about.goal}</p>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t pt-2">
              <h3 className="text-lg font-semibold tracking-tight">
                Recognition
              </h3>
              <a
                href={profile.social.honors}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 py-3 text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                <span className="sr-only">View awards on </span>LinkedIn{" "}
                <ArrowUpRight size={15} />
              </a>
            </div>
            <ul className="space-y-2 text-[.9375rem] sm:text-base">
              {recognition.map((item) => (
                <li
                  key={item.title}
                  className="flex items-baseline justify-between gap-2 leading-snug"
                >
                  <span className="font-medium">{item.title}</span>
                  <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
                    {item.date}
                  </span>
                </li>
              ))}
            </ul>

            <h3 className="mt-5 mb-2 border-t pt-4 text-lg font-semibold tracking-tight">
              Writing
            </h3>
            <a
              href={writing.href}
              target="_blank"
              rel="noopener noreferrer"
              title={writing.title}
              className="font-medium text-pretty text-primary underline-offset-4 hover:underline"
            >
              {writing.label}{" "}
              <ArrowUpRight size={16} className="inline align-text-bottom" />
            </a>
            <p className="mt-1 text-sm text-muted-foreground">
              {writing.outlet} · {writing.date}
            </p>

            <details
              className="group mt-5 scroll-mt-4 border-t"
              onToggle={({ currentTarget }) => {
                if (currentTarget.open)
                  currentTarget.scrollIntoView({ block: "start" });
              }}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 pt-4 pb-1 text-lg font-semibold tracking-tight hover:text-primary [&::-webkit-details-marker]:hidden">
                Skills &amp; tools
                <Plus
                  size={19}
                  className="text-primary group-open:rotate-45 motion-safe:transition-transform"
                />
              </summary>
              <dl className="mt-2 divide-y">
                {skills.map(({ label, items }) => (
                  <div
                    key={label}
                    className="grid gap-1 py-2.5 text-[0.9375rem] leading-snug min-[370px]:grid-cols-[6.8rem_1fr] min-[370px]:gap-3 sm:grid-cols-[9.5rem_1fr] sm:gap-4 sm:text-base"
                  >
                    <dt className="font-medium">{label}</dt>
                    <dd className="text-pretty text-muted-foreground">
                      {items}
                    </dd>
                  </div>
                ))}
              </dl>
            </details>

            <div className="mt-5 flex items-center justify-between gap-3 border-t pt-2">
              <h3 className="text-lg font-semibold tracking-tight">
                Recommendations
              </h3>
              <a
                href={profile.social.recommendations}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 py-3 text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                <span className="sr-only">Read recommendations on </span>LinkedIn{" "}
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t px-5 pt-3 pb-[max(.75rem,env(safe-area-inset-bottom))] text-sm sm:justify-start sm:gap-x-7 sm:px-9 sm:py-5 sm:text-base">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-3 font-medium text-white transition-colors hover:bg-foreground sm:px-5"
            >
              <Mail size={18} className="max-[360px]:hidden" /> Email me
            </a>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 font-medium hover:text-primary"
            >
              LinkedIn <ArrowUpRight size={17} />
            </a>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 font-medium hover:text-primary"
              >
                Résumé <ArrowUpRight size={17} />
              </a>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
