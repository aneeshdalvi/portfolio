"use client";

import { useRef } from "react";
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

// The "About me" link and the side panel it opens.
export function AboutPanel({ linkClassName }: { linkClassName: string }) {
  const ref = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
        className={`cursor-pointer whitespace-nowrap ${linkClassName}`}
      >
        About<span className="max-sm:hidden"> me</span>
      </button>

      <dialog
        ref={ref}
        aria-labelledby="about-title"
        // A click on the dialog element itself is a click on the backdrop.
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="about-panel m-0 ml-auto h-dvh max-h-none w-full max-w-xl overflow-y-auto overscroll-contain bg-background text-foreground backdrop:bg-black/50"
      >
        <div className="min-h-full px-6 py-6 sm:px-10">
          <div className="flex items-center justify-between gap-4">
            <h2 id="about-title" className="display text-4xl">
              About me
            </h2>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="min-h-11 cursor-pointer rounded-md border border-input px-4 font-medium transition-colors hover:bg-foreground hover:text-background"
            >
              Close
            </button>
          </div>

          <div className="mt-8 space-y-5 text-lg leading-relaxed text-pretty">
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
              className="mt-8 inline-block rounded-md bg-primary px-5 py-3 font-medium text-primary-foreground"
            >
              View resume
            </a>
          )}

          <div className="mt-10 grid gap-10 border-t pt-8 pb-6 sm:grid-cols-2">
            <SkillGroup label="Engineering" items={skills.engineering} />
            <SkillGroup label="Business" items={skills.business} />
          </div>
        </div>
      </dialog>
    </>
  );
}
