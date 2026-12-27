"use client";

import { useEffect, useRef } from "react";

const dots = "absolute inset-0 bg-[size:24px_24px]";

// A faint dot grid behind the hero text that lights up blue around the mouse.
// Touch screens just get the plain grid.
export function HeroSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const area = layer?.parentElement;
    if (!layer || !area) return;

    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const box = area!.getBoundingClientRect();
      layer!.style.setProperty("--x", `${event.clientX - box.left}px`);
      layer!.style.setProperty("--y", `${event.clientY - box.top}px`);
      layer!.dataset.lit = "true";
    }
    function leave() {
      delete layer!.dataset.lit;
    }

    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    return () => {
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="group pointer-events-none absolute inset-0 -z-10"
    >
      <div
        className={`${dots} bg-[radial-gradient(rgb(10_10_11/0.14)_1.2px,transparent_1.3px)]`}
      />
      <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-data-lit:opacity-100">
        <div className="absolute inset-0 bg-[radial-gradient(260px_at_var(--x)_var(--y),rgb(31_61_245/0.10),transparent)]" />
        <div
          className={`${dots} bg-[radial-gradient(#1f3df5_1.8px,transparent_1.9px)] [mask-image:radial-gradient(220px_at_var(--x)_var(--y),black,transparent)]`}
        />
      </div>
    </div>
  );
}
