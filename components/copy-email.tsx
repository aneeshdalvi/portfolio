"use client";

import { useEffect, useRef, useState } from "react";
import { debug } from "@/lib/debug";

const roll =
  "col-start-1 row-start-1 transition-[translate,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const copied = status === "copied";

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      debug("copy-email", "copied");
      setStatus("copied");
    } catch {
      debug("copy-email", "clipboard blocked");
      setStatus("failed");
    }
    timer.current = setTimeout(() => setStatus("idle"), 2400);
  }

  return (
    <div className="mt-10 flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email address"
        className="group relative isolate flex cursor-pointer items-center gap-4 overflow-hidden rounded-lg bg-foreground p-1.5 pr-6 text-lg font-semibold text-background transition-[color,scale] duration-300 hover:text-white active:scale-[0.97] data-copied:text-white motion-reduce:transition-none"
        data-copied={copied || undefined}
      >
        {/* The icon tile's colour floods the button on hover and on copy. */}
        <span
          aria-hidden="true"
          className={`absolute inset-y-1.5 left-1.5 -z-10 w-12 rounded-md transition-[scale,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[14] group-data-copied:scale-[14] motion-reduce:transition-none ${copied ? "bg-study" : "bg-[#1f3df5]"}`}
        />
        <span className="grid size-12 place-items-center text-white">
          <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true" {...stroke}>
            <g
              className={`origin-center transition-[scale,opacity] duration-300 motion-reduce:transition-none ${copied ? "scale-50 opacity-0" : ""}`}
            >
              <rect
                x="8"
                y="8"
                width="12"
                height="12"
                rx="2"
                className="transition-[translate] duration-300 group-hover:translate-x-px group-hover:translate-y-px motion-reduce:transition-none"
              />
              <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
            </g>
            <path
              d="M5 12.5 10 17.5 19.5 7"
              pathLength={1}
              strokeDasharray="1 2"
              className="transition-[stroke-dashoffset] duration-500 ease-out motion-reduce:transition-none"
              style={{ strokeDashoffset: copied ? 0 : 1.2 }}
            />
          </svg>
        </span>
        <span aria-hidden="true" className="grid overflow-hidden py-1 text-left">
          <span className={`${roll} ${copied ? "-translate-y-full opacity-0" : ""}`}>
            Copy email
          </span>
          <span className={`${roll} ${copied ? "" : "translate-y-full opacity-0"}`}>
            Copied
          </span>
        </span>
      </button>
      <p role="status" className={copied ? "sr-only" : ""}>
        {copied && "Email address copied"}
        {status === "failed" && "Your browser blocked copying. Select the address above."}
      </p>
    </div>
  );
}
