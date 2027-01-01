"use client";

import { useEffect, useRef } from "react";

const dots = "absolute inset-0 bg-[size:24px_24px]";

// A faint dot grid behind the page that lights up blue around the mouse.
// Touch screens just get the plain grid.
export function PageSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    if (!layer) return;
    // The wrapper ignores the pointer, so listen on the section around it.
    const area = layer.parentElement!.parentElement!;
    let x = 0;
    let y = 0;
    let frame = 0;

    function update() {
      frame = 0;
      const box = area.getBoundingClientRect();
      if (y < box.top || y > box.bottom || x < box.left || x > box.right) {
        leave();
        return;
      }
      const left = x - box.left;
      const top = y - box.top;
      layer!.style.setProperty("--grid-x", `${-left}px`);
      layer!.style.setProperty("--grid-y", `${-top}px`);
      layer!.style.transform = `translate3d(${left}px, ${top}px, 0)`;
      layer!.dataset.lit = "true";
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
      window.addEventListener("scroll", schedule);
      schedule();
    }
    function leave() {
      cancelAnimationFrame(frame);
      frame = 0;
      window.removeEventListener("scroll", schedule);
      delete layer!.dataset.lit;
    }

    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    return () => {
      leave();
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className={`${dots} bg-[radial-gradient(currentColor_1px,transparent_1.2px)] opacity-[.08]`} />
      <div
        ref={ref}
        className="absolute -top-60 -left-60 size-120 text-primary opacity-0 transition-opacity duration-300 data-lit:opacity-100 motion-reduce:hidden dark:text-[#91aaff]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(closest-side,currentColor,transparent)] opacity-10" />
        <div className={`${dots} bg-[radial-gradient(currentColor_1.5px,transparent_1.7px)] opacity-60 [background-position:var(--grid-x)_var(--grid-y)] [mask-image:radial-gradient(closest-side,black,transparent)]`} />
      </div>
    </div>
  );
}
