"use client";

import { useEffect, useRef, useState } from "react";

// Made-up figures: this shows what an allocation engine does, using no real
// company data. Every driver's shares sum to 100.
const departments = [
  "Grocery",
  "Apparel",
  "Home",
  "Electronics",
  "Pharmacy",
  "Fuel",
];
const drivers = [
  { name: "Sales", shares: [38, 14, 12, 16, 13, 7] },
  { name: "Headcount", shares: [30, 22, 14, 10, 20, 4] },
  { name: "Floor space", shares: [34, 24, 20, 11, 6, 5] },
];

const DURATION = 450;
// Percent of the drawing's height given to the flows; the rest is gaps.
const FLOW = 62;
const GAP = (100 - FLOW) / (departments.length - 1);

function layout(shares: number[]) {
  let source = (100 - FLOW) / 2;
  let target = 0;
  return shares.map((share) => {
    const size = (share / 100) * FLOW;
    const flow = { source, target, size, middle: target + size / 2 };
    source += size;
    target += size + GAP;
    return flow;
  });
}

function ribbon({ source, target, size }: ReturnType<typeof layout>[number]) {
  return `M0 ${source}H18C58 ${source} 52 ${target} 100 ${target}V${target + size}C52 ${target + size} 58 ${source + size} 18 ${source + size}H0Z`;
}

export function AllocationDemo() {
  const [selected, setSelected] = useState(0);
  const [shares, setShares] = useState(drivers[0].shares);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function select(index: number) {
    setSelected(index);
    cancelAnimationFrame(frame.current);
    const from = shares;
    const to = drivers[index].shares;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShares(to);
      return;
    }
    let start: number | undefined;
    const step = (now: number) => {
      start ??= now;
      const t = Math.min(1, (now - start) / DURATION);
      const eased = 1 - (1 - t) ** 3;
      setShares(to.map((value, i) => from[i] + (value - from[i]) * eased));
      if (t < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }

  const flows = layout(shares);

  return (
    <figure>
      <div
        role="group"
        aria-label="Split the cost by"
        className="flex flex-wrap items-center gap-2"
      >
        <span className="mr-2 w-full sm:w-auto">Split the cost by</span>
        {drivers.map((driver, index) => (
          <button
            key={driver.name}
            type="button"
            aria-pressed={index === selected}
            onClick={() => select(index)}
            className="min-h-11 cursor-pointer rounded-md border border-white/50 px-3.5 font-medium sm:px-4 transition-colors hover:border-white aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-primary"
          >
            {driver.name}
          </button>
        ))}
      </div>

      <div className="mt-8 flex h-80 gap-3 sm:h-104">
        <div className="relative min-w-0 flex-1">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="size-full"
            aria-hidden="true"
          >
            {flows.map((flow, i) => (
              <path
                key={departments[i]}
                d={ribbon(flow)}
                fill={i % 2 ? "#c3cbff" : "#ffffff"}
              />
            ))}
          </svg>
          <p className="absolute top-1/2 left-3 -translate-y-1/2 rounded-sm bg-primary px-2.5 py-1.5 leading-tight font-semibold sm:left-5">
            $100K
            <br />
            shared cost
          </p>
        </div>
        <ul className="relative w-32 shrink-0 sm:w-40">
          {departments.map((name, i) => (
            <li
              key={name}
              style={{ top: `${flows[i].middle}%` }}
              className="absolute inset-x-0 flex -translate-y-1/2 justify-between gap-2 leading-none"
            >
              {name}
              <span className="font-semibold tabular-nums">
                ${Math.round(shares[i])}K
              </span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-6 text-sm text-white/85">
        A simplified allocation with sample numbers, not company data.
      </figcaption>
    </figure>
  );
}
