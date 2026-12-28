"use client";

import { ArrowUpRight, Mail, MapPin, X } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { about, profile, skills } from "@/lib/content";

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
        className="about-panel m-0 ml-auto h-dvh max-h-none w-full max-w-[40rem] overflow-hidden bg-background text-foreground backdrop:bg-black/40 backdrop:backdrop-blur-xs"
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

            <div className="mt-5 space-y-3 text-[1rem] leading-[1.5] text-pretty sm:text-[1.0625rem]">
              {about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <h3 className="mt-6 mb-3 text-xl font-semibold tracking-tight">
              Skills &amp; tools
            </h3>
            <dl className="divide-y border-y">
              {skills.map(({ label, items }) => (
                <div
                  key={label}
                  className="grid gap-1 py-2.5 text-[0.9375rem] leading-snug min-[370px]:grid-cols-[6.8rem_1fr] min-[370px]:gap-3 sm:grid-cols-[9.5rem_1fr] sm:gap-4 sm:text-base"
                >
                  <dt className="font-medium text-primary">{label}</dt>
                  <dd className="text-pretty text-muted-foreground">{items}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-t px-5 pt-3 pb-[max(.75rem,env(safe-area-inset-bottom))] sm:px-9 sm:py-5">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 font-medium text-white transition-colors hover:bg-foreground"
            >
              <Mail size={18} /> Email me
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
