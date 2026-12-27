"use client";

import { useEffect, useRef, useState } from "react";

// Made-up figures: this shows what an allocation engine does, using no real
// company data. Every driver's shares sum to 100, so a share is also $K.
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

const DURATION = 650;
const STAGGER = 45;

// Vertical layout, in percent of the drawing's height. The source sits low to
// leave room for its label above.
const FLOW = 62;
const SOURCE_TOP = 31;
const GAP = (100 - FLOW) / (departments.length - 1);

function layout(shares: number[]) {
  // Mid-animation the shares don't quite sum to 100; normalise so the source
  // keeps a constant height.
  const total = shares.reduce((sum, share) => sum + share, 0);
  let source = SOURCE_TOP;
  let target = 0;
  return shares.map((share) => {
    const size = (share / total) * FLOW;
    const flow = { source, target, size };
    source += size;
    target += size + GAP;
    return flow;
  });
}

function ribbon({ source, target, size }: ReturnType<typeof layout>[number]) {
  return `M0 ${source}C50 ${source} 50 ${target} 100 ${target}V${target + size}C50 ${target + size} 50 ${source + size} 0 ${source + size}Z`;
}

function describe(selected: number, previous: number | null) {
  const { name, shares } = drivers[selected];
  if (previous === null) {
    const top = shares.indexOf(Math.max(...shares));
    return `Split by ${name.toLowerCase()}, ${departments[top]} carries the most at $${shares[top]}K.`;
  }
  const changes = shares.map((s, i) => s - drivers[previous].shares[i]);
  const up = changes.indexOf(Math.max(...changes));
  const down = changes.indexOf(Math.min(...changes));
  return `Moving from ${drivers[previous].name.toLowerCase()} to ${name.toLowerCase()}, ${departments[up]} pays $${changes[up]}K more and ${departments[down]} $${-changes[down]}K less.`;
}

export function AllocationDemo() {
  const [selected, setSelected] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [shares, setShares] = useState(drivers[0].shares);
  const [active, setActive] = useState<number | null>(null);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function select(index: number) {
    if (index === selected) return;
    setPrevious(selected);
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
      const elapsed = now - start;
      setShares(
        to.map((value, i) => {
          const t = Math.min(1, Math.max(0, (elapsed - i * STAGGER) / DURATION));
          return from[i] + (value - from[i]) * (1 - (1 - t) ** 4);
        }),
      );
      if (elapsed < DURATION + STAGGER * to.length) {
        frame.current = requestAnimationFrame(step);
      }
    };
    frame.current = requestAnimationFrame(step);
  }

  const flows = layout(shares);
  const changes = drivers[selected].shares.map((share, i) =>
    previous === null ? 0 : share - drivers[previous].shares[i],
  );

  // Brightness carries meaning: departments that now pay more are brightest.
  function opacity(i: number) {
    if (active !== null) return active === i ? 1 : 0.2;
    if (previous === null) return 0.6;
    return changes[i] > 0 ? 0.92 : 0.32;
  }

  return (
    <figure>
      <p id="driver-label" className="font-medium">
        What if we split the cost by
      </p>
      <div
        role="group"
        aria-labelledby="driver-label"
        className="relative mt-3 grid max-w-md grid-cols-3 rounded-md bg-black/20 p-1"
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-sm bg-white transition-transform duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(${selected * 100}%)` }}
        />
        {drivers.map((driver, index) => (
          <button
            key={driver.name}
            type="button"
            aria-pressed={index === selected}
            onClick={() => select(index)}
            className="relative min-h-11 cursor-pointer rounded-sm px-1 font-medium transition-colors duration-300 aria-pressed:text-primary"
          >
            {driver.name}
          </button>
        ))}
      </div>

      <p
        aria-live="polite"
        className="mt-6 min-h-[4.2em] max-w-[36ch] text-xl leading-snug font-medium text-pretty sm:min-h-[2.8em] sm:text-2xl"
      >
        {describe(selected, previous)}
      </p>

      <div className="mt-6 flex h-88 gap-3 sm:h-104 sm:gap-4">
        <div className="relative min-w-0 flex-1">
          <p className="absolute top-0 left-0 leading-tight">
            <span className="text-2xl font-semibold tracking-tight">$100K</span>
            <br />
            shared cost
          </p>
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="flow-draw size-full overflow-visible"
            aria-hidden="true"
          >
            {flows.map((flow, i) => (
              <g
                key={departments[i]}
                onPointerEnter={() => setActive(i)}
                onPointerLeave={() => setActive(null)}
              >
                <path
                  d={ribbon(flow)}
                  fill="#fff"
                  style={{ fillOpacity: opacity(i) }}
                  className="stroke-primary transition-[fill-opacity] duration-300"
                  strokeWidth={1.5}
                  vectorEffect="non-scaling-stroke"
                />
                <rect
                  x={98.5}
                  y={flow.target}
                  width={1.5}
                  height={flow.size}
                  fill="#fff"
                />
              </g>
            ))}
            <rect x={0} y={SOURCE_TOP} width={1.5} height={FLOW} fill="#fff" />
          </svg>
        </div>
        <ul className="flow-labels relative w-32 shrink-0 sm:w-40">
          {departments.map((name, i) => (
            <li
              key={name}
              style={{ top: `${flows[i].target + flows[i].size / 2}%` }}
              onPointerEnter={() => setActive(i)}
              onPointerLeave={() => setActive(null)}
              className="absolute inset-x-0 flex -translate-y-1/2 items-center justify-between gap-2 leading-none"
            >
              {name}
              <span className="text-right font-semibold tabular-nums">
                ${Math.round(shares[i])}K
                {changes[i] !== 0 && (
                  <span className="mt-0.5 block text-[0.8125rem] font-normal">
                    {changes[i] > 0 ? "+" : "−"}${Math.abs(changes[i])}K
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-8 text-sm text-white/85">
        A simplified allocation with sample numbers, not company data.
      </figcaption>
    </figure>
  );
}
