"use client";

import { PageSpotlight } from "@/components/page-spotlight";
import { ArrowDownRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const highlights = [
  {
    value: 750,
    prefix: "$",
    suffix: "K",
    label: "Annual savings",
    href: "#parallel",
  },
  {
    value: 100,
    suffix: "%",
    label: "Fewer business-reported discrepancies",
    href: "#versions",
  },
  { value: 50, suffix: "%", label: "Less development time", href: "#config" },
];

export function Highlights() {
  const row = useRef<HTMLDivElement>(null);
  // Render final values on the server and reserve their width throughout.
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !window.IntersectionObserver) return;

    let frame = 0;
    function finish() {
      observer.disconnect();
      cancelAnimationFrame(frame);
      setProgress(1);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        cancelAnimationFrame(frame);
        const start = performance.now();
        function count(now: number) {
          const t = Math.min(1, Math.max(0, (now - start) / 1200));
          setProgress(1 - (1 - t) ** 3);
          if (t < 1) frame = requestAnimationFrame(count);
        }
        frame = requestAnimationFrame(count);
      },
      { threshold: 0.35 },
    );
    frame = requestAnimationFrame(() => setProgress(0));
    observer.observe(row.current!);
    motion.addEventListener("change", finish);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", finish);
    };
  }, []);

  return (
    <div className="relative isolate border-y" ref={row}>
        <PageSpotlight />
      <div className="shell grid grid-cols-3 gap-3 py-6 md:gap-10 md:py-9">
        {highlights.map(({ value, prefix, suffix, label, href }) => (
          <a
            key={href}
            href={href}
            className="group flex flex-col gap-2 sm:border-l sm:pl-6 sm:first:border-0 sm:first:pl-0 md:pl-10"
          >
            <span className="flex items-center gap-2 text-[clamp(1.6rem,6.8vw,3.5rem)] leading-none font-semibold tracking-[-.05em] text-primary">
              <span className="grid tabular-nums">
                <span className="col-start-1 row-start-1 opacity-0">
                  {prefix}
                  {value}
                  {suffix}
                </span>
                <span aria-hidden="true" className="col-start-1 row-start-1">
                  {prefix}
                  {Math.round(value * progress)}
                  {suffix}
                </span>
              </span>
              <ArrowDownRight className="hidden size-5 transition-transform group-hover:translate-x-1 group-hover:translate-y-1 sm:block" />
            </span>
            <span className="text-sm leading-tight font-medium text-pretty max-[359px]:text-xs md:text-lg">
              {label}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
