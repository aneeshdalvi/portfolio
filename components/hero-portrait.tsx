"use client";

import Image from "next/image";
import type { PointerEvent } from "react";

// The cutout stands in front of a blue block, head breaking out of the top.
// A mouse tilts the pair; touch screens and reduced motion get them still.
export function HeroPortrait({ name }: { name: string }) {
  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    const { style } = event.currentTarget;
    style.setProperty("--tilt-x", `${(event.clientX - box.left) / box.width - 0.5}`);
    style.setProperty("--tilt-y", `${(event.clientY - box.top) / box.height - 0.5}`);
  }
  function reset(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty("--tilt-x");
    event.currentTarget.style.removeProperty("--tilt-y");
  }

  return (
    <div
      className="intro-portrait relative"
      onPointerMove={tilt}
      onPointerLeave={reset}
    >
      <div className="portrait-tilt absolute inset-0">
        <div className="portrait-block" />
        <div className="portrait-figure">
          <Image
            src="/aneesh-cutout.webp"
            alt={`Portrait of ${name}`}
            width={786}
            height={1000}
            preload
            sizes="(min-width: 768px) 34vw, 104px"
            className="absolute bottom-0 left-0 h-auto w-full"
          />
        </div>
      </div>
    </div>
  );
}
