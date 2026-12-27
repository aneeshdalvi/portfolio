"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";

// A scripted walkthrough of the platform: a question leads to an impact
// analysis, a simulation and a pull request. No model runs here, and the
// figures are made up. Every driver's shares sum to 100, so a share is also $K.
const departments = [
  "Grocery",
  "Apparel",
  "Home",
  "Electronics",
  "Pharmacy",
  "Fuel",
];
// Each department's profit in $K before its share of the cost.
const profitBefore = [118, 66, 54, 62, 71, 29];
const drivers = [
  { name: "Sales", shares: [38, 14, 12, 16, 13, 7] },
  { name: "Headcount", shares: [30, 22, 14, 10, 20, 4] },
  { name: "Floor space", shares: [34, 24, 20, 11, 6, 5] },
];

const steps = [
  "Analyzes the impact",
  "Simulates the new P&L",
  "Creates the pull request",
];
// How long each step shows as running, in ms. The chart moves during the
// simulation, so that step lasts as long as the chart's animation.
const IMPACT_TIME = 1000;
const PULL_REQUEST_TIME = 800;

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

// Paying less of the shared cost means more profit, dollar for dollar.
function compare(selected: number, previous: number) {
  const changes = drivers[selected].shares.map(
    (share, i) => drivers[previous].shares[i] - share,
  );
  return {
    changes,
    up: changes.indexOf(Math.max(...changes)),
    down: changes.indexOf(Math.min(...changes)),
  };
}

function describe(selected: number, previous: number | null) {
  const { name, shares } = drivers[selected];
  if (previous === null) {
    const top = shares.indexOf(Math.max(...shares));
    return `Split by ${name.toLowerCase()}, ${departments[top]} carries the most at $${shares[top]}K.`;
  }
  const { up, down, changes } = compare(selected, previous);
  return `${departments[up]}'s profit rises $${changes[up]}K and ${departments[down]}'s falls $${-changes[down]}K. The total stays the same.`;
}

export function AllocationDemo({ children }: { children: React.ReactNode }) {
  const [selected, setSelected] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [shares, setShares] = useState(drivers[0].shares);
  const [active, setActive] = useState<number | null>(null);
  // Steps finished so far; null until the first question is asked.
  const [done, setDone] = useState<number | null>(null);
  const [touched, setTouched] = useState(false);
  const chat = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  function stop() {
    cancelAnimationFrame(frame.current);
    clearTimeout(timer.current);
  }
  useEffect(() => stop, []);

  // Plays the first question by itself, so the story needs no click.
  const playIntro = useEffectEvent(() => {
    if (!touched) select(1);
  });
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        playIntro();
      },
      { threshold: 0.75 },
    );
    if (chat.current) observer.observe(chat.current);
    return () => observer.disconnect();
  }, []);

  function select(index: number) {
    if (index === selected) return;
    setPrevious(selected);
    setSelected(index);
    stop();
    const to = drivers[index].shares;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShares(to);
      setDone(steps.length);
      return;
    }
    setDone(0);
    timer.current = setTimeout(() => {
      setDone(1);
      simulate(shares, to);
    }, IMPACT_TIME);
  }

  function simulate(from: number[], to: number[]) {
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
      } else {
        setDone(2);
        timer.current = setTimeout(() => setDone(3), PULL_REQUEST_TIME);
      }
    };
    frame.current = requestAnimationFrame(step);
  }

  const flows = layout(shares);
  const analysing = done === 0;
  const result =
    previous === null || analysing ? null : compare(selected, previous);

  // The two departments named in the answer stand out in the chart.
  function opacity(i: number) {
    if (active !== null) return active === i ? 1 : 0.25;
    if (!result) return 0.6;
    return i === result.up || i === result.down ? 0.95 : 0.4;
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
      <div>
        {children}

        <div ref={chat} className="mt-10 max-w-md">
          <p
            key={selected}
            className="chat-bubble w-fit rounded-xl rounded-bl-none bg-white px-4 py-3 text-lg leading-snug font-medium text-primary max-[359px]:px-3 max-[359px]:text-[0.9375rem]"
          >
            {previous === null
              ? "How is the cost split today?"
              : `What if we split it by ${drivers[selected].name.toLowerCase()}?`}
          </p>

          <ol className="mt-5 space-y-3">
            {steps.map((step, i) => {
              const finished = done !== null && i < done;
              const running = done === i;
              return (
                <li key={step} className="flex items-center gap-3 text-lg">
                  <svg
                    viewBox="0 0 24 24"
                    className="size-7 shrink-0"
                    fill="none"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      className={`stroke-white transition-[fill,stroke-opacity] duration-300 ${finished ? "fill-white" : "fill-transparent [stroke-opacity:0.35]"}`}
                    />
                    {running && (
                      <path
                        d="M12 2a10 10 0 0 1 10 10"
                        className="origin-center animate-spin stroke-white motion-reduce:animate-none"
                      />
                    )}
                    {finished && (
                      <path
                        d="M7.5 12.5 10.8 15.8 16.5 9"
                        pathLength={1}
                        className="tick stroke-primary"
                      />
                    )}
                  </svg>
                  <span
                    className={`transition-opacity duration-300 ${finished || running ? "font-medium" : "opacity-75"}`}
                  >
                    {step}
                  </span>
                </li>
              );
            })}
          </ol>

          <div
            role="group"
            aria-label="Ask about splitting the cost by"
            className="relative mt-7 grid grid-cols-3 rounded-md bg-black/20 p-1"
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
                onClick={() => {
                  setTouched(true);
                  select(index);
                }}
                className="relative min-h-11 cursor-pointer rounded-sm px-1 font-medium transition-colors duration-300 aria-pressed:text-primary"
              >
                {driver.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <figure>
      {/* Announced only once the visitor asks something themselves. */}
      <p
        aria-live={touched ? "polite" : "off"}
        className="min-h-[4.2em] max-w-[44ch] text-xl leading-snug font-medium text-pretty sm:min-h-[4.2em] md:min-h-[2.8em] lg:min-h-[4.2em] xl:min-h-[2.8em] sm:text-2xl"
      >
        {analysing
          ? `Finding what a split by ${drivers[selected].name.toLowerCase()} would change.`
          : describe(selected, previous)}
      </p>

      <div className="mt-12 flex h-88 gap-3 sm:h-104 sm:gap-4">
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
          <li
            aria-hidden="true"
            className="absolute right-0 -top-7 text-sm leading-none"
          >
            Profit
          </li>
          {departments.map((name, i) => {
            const change = result?.changes[i] ?? 0;
            return (
              <li
                key={name}
                style={{ top: `${flows[i].target + flows[i].size / 2}%` }}
                onPointerEnter={() => setActive(i)}
                onPointerLeave={() => setActive(null)}
                className="absolute inset-x-0 flex -translate-y-1/2 justify-between gap-1 leading-none"
              >
                <span>
                  {name}
                  <span className="mt-0.5 block text-[0.8125rem]">
                    pays ${Math.round(shares[i])}K
                  </span>
                </span>
                <span className="text-right font-semibold tabular-nums">
                  <span className="sr-only">, profit </span>$
                  {Math.round(profitBefore[i] - shares[i])}K
                  {change !== 0 && (
                    <span className="mt-0.5 block text-[0.8125rem]">
                      {change > 0 ? "+" : "−"}${Math.abs(change)}K
                    </span>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <figcaption className="mt-8 text-sm text-white/85">
        A scripted walkthrough with sample numbers, not live AI or company data.
      </figcaption>
      </figure>
    </div>
  );
}
