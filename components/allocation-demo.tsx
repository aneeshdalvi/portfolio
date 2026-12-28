"use client";

import { PageSpotlight } from "@/components/page-spotlight";
import { ArrowDown, GitPullRequest } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/content";
import styles from "./allocation-demo.module.css";

// Scripted example in thousands of dollars. Neither the data nor the diff
// comes from a live model or Walmart.
const departments = [
  "Grocery",
  "Apparel",
  "Home",
  "Electronics",
  "Pharmacy",
  "Fuel",
];
const profitBefore = [118, 66, 54, 62, 71, 29];
const drivers = [
  { name: "Sales", shares: [38, 14, 12, 16, 13, 7] },
  { name: "Headcount", shares: [30, 22, 14, 10, 20, 4] },
  { name: "Floor space", shares: [34, 24, 20, 11, 6, 5] },
];
const chapters = ["Question", "Impact", "Review"];
// Each chapter owns an equal third of the scroll runway, so the progress
// line lines up with the chapter buttons. The middle two land in the middle
// of their chapter; the last leaves a little runway after it.
const chapterStarts = [1 / 3, 2 / 3];
const jumpTargets = [0, 0.5, 5 / 6];
const animationStart = 0.07;
const clamp = (n: number) => Math.max(0, Math.min(1, n));

// Each ribbon connects a slice of the common pool to the same amount
// on the right, with the gaps between departments spread evenly.
function flows(target: number[], t: number) {
  let source = 28;
  let subtotal = 0;
  return drivers[0].shares.map((base, i) => {
    const cost = base + (target[i] - base) * t;
    const height = cost * 0.44;
    // Fixed row centers keep smaller departments readable on phones.
    const center = ((i + 0.5) * 100) / departments.length;
    const destination = center - height / 2;
    const path = `M0 ${source} C50 ${source} 50 ${destination} 100 ${destination} v${height} C50 ${destination + height} 50 ${source + height} 0 ${source + height}Z`;
    source += height;
    // Round cumulative shares so the displayed costs always total $100K.
    const displayed = Math.round(subtotal + cost) - Math.round(subtotal);
    subtotal += cost;
    return { path, center, cost: displayed };
  });
}

function useStoryProgress() {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  // null before measuring: CSS reserves the runway on first paint so the
  // page doesn't shift once the pinned state is known.
  const [pinned, setPinned] = useState<boolean | null>(null);

  useEffect(() => {
    const container = track.current!;
    const panel = stage.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let offset = 0;
    function update() {
      frame = 0;
      const distance = container.offsetHeight - panel.offsetHeight;
      if (distance > 0) {
        setProgress(
          clamp((offset - container.getBoundingClientRect().top) / distance),
        );
      }
    }
    function scroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function measure() {
      offset = parseFloat(getComputedStyle(panel).top);
      // Never pin a panel that would hide content below a short viewport.
      const fits = panel.offsetHeight + offset <= window.innerHeight + 1;
      const enable = fits && !motion.matches;
      setPinned(enable);
      window.removeEventListener("scroll", scroll);
      if (enable) {
        window.addEventListener("scroll", scroll, { passive: true });
        scroll();
      }
    }
    const observer = new ResizeObserver(measure);
    observer.observe(panel);
    observer.observe(container);
    motion.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    measure();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", measure);
      motion.removeEventListener("change", measure);
    };
  }, []);

  function jump(index: number) {
    const container = track.current!;
    const panel = stage.current!;
    const target = jumpTargets[index];
    if (!pinned) {
      setProgress(target);
      panel.scrollIntoView({ block: "start" });
      return;
    }
    const start =
      container.getBoundingClientRect().top -
      parseFloat(getComputedStyle(panel).top);
    window.scrollBy({
      top: start + (container.offsetHeight - panel.offsetHeight) * target,
      behavior: "smooth",
    });
  }
  return { track, stage, progress, pinned, jump };
}

export function AllocationDemo({ project }: { project: Project }) {
  const { track, stage, progress, pinned, jump } = useStoryProgress();
  const [driver, setDriver] = useState(1);
  const [hover, setHover] = useState<number | null>(null);
  const chapter = progress < chapterStarts[0] ? 0 : progress < chapterStarts[1] ? 1 : 2;
  const target = drivers[driver];
  const basis = target.name.toLowerCase();
  // Finish the chart transition exactly as the first chapter ends.
  const t = clamp((progress - animationStart) / (chapterStarts[0] - animationStart));
  // Before halfway through the transition the chart still shows the baseline
  // (sales), so the segmented control highlights that same basis.
  const shownDriver = t < 0.5 ? 0 : driver;
  const totalLabel =
    t === 0 ? "starting from sales" : t < 1 ? "reallocating…" : `by ${basis}`;
  const ribbons = flows(target.shares, t * t * (3 - 2 * t));
  const changes = target.shares.map((cost, i) => drivers[0].shares[i] - cost);
  const up = changes.indexOf(Math.max(...changes));
  const down = changes.indexOf(Math.min(...changes));
  const titles = [
    `What if we split costs by ${basis}?`,
    "Same cost. Different profits.",
    "From simulation to pull request.",
  ];
  const copy = [
    "I’m building an AI platform for Walmart finance teams. In this example, sales determine how six departments split $100K.",
    `With ${basis} as the basis, ${departments[up]}'s profit rises $${changes[up]}K and ${departments[down]}'s falls $${-changes[down]}K. Total profit stays the same.`,
    "The AI agents create a dbt pull request so engineers can review the rule before it goes live.",
  ];

  return (
    <div ref={track} className={styles.track} data-pinned={pinned}>
      <div ref={stage} className={`isolate ${styles.stage}`}>
        <PageSpotlight />
        <div className={`shell ${styles.layout}`}>
          <div className={styles.copy}>
            <h2 className="flex items-center gap-2.5 text-base font-semibold tracking-tight lg:text-xl">
              <span className="size-3 rounded-xs bg-primary" />
              {project.name}
            </h2>
            <div className="grid" aria-live="polite" aria-atomic="true">
              {titles.map((title, i) => (
                <div
                  key={i}
                  className="col-start-1 row-start-1"
                  style={{ visibility: chapter === i ? "visible" : "hidden" }}
                >
                  <h3 className="display">{title}</h3>
                  <p>{copy[i]}</p>
                </div>
              ))}
            </div>
            <p className="text-xs leading-snug text-muted-foreground md:text-sm">
              {project.date} · {project.tech.join(", ")}
            </p>
          </div>

          <noscript>
            <p>{project.description}</p>
          </noscript>
          <div className={styles.art}>
            <div className="flex items-center justify-between text-sm">
              <span>Shared cost</span>
              <span>Simulation · Sample data</span>
            </div>
            <div className={styles.total}>
              $100K <span>{totalLabel}</span>
            </div>
            {chapter < 2 ? (
              <div
                className={styles.chart}
                onPointerLeave={() => setHover(null)}
              >
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  {ribbons.map(({ path }, i) => (
                    <path
                      key={departments[i]}
                      d={path}
                      onPointerEnter={(event) => {
                        if (event.pointerType === "mouse") setHover(i);
                      }}
                      fill="currentColor"
                      stroke="var(--primary)"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                      opacity={
                        hover !== null
                          ? i === hover
                            ? 1
                            : 0.25
                          : i === up || i === down
                            ? 1
                            : 0.55
                      }
                    />
                  ))}
                </svg>
                <ul className={styles.labels}>
                  {ribbons.map(({ center, cost }, i) => (
                    <li
                      key={departments[i]}
                      style={{ top: `${center}%` }}
                      onPointerEnter={(event) => {
                        if (event.pointerType === "mouse") setHover(i);
                      }}
                    >
                      <span>
                        {departments[i]}
                        <small>pays ${cost}K</small>
                      </span>
                      <strong>
                        <span className="sr-only">Profit </span>$
                        {profitBefore[i] - cost}K
                        {chapter === 1 && (
                          <small>
                            {changes[i] > 0 ? "+" : "−"}${Math.abs(changes[i])}K
                          </small>
                        )}
                      </strong>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className={styles.review}>
                <div>
                  <p className="flex items-center gap-3 border-b p-4 font-semibold sm:p-6">
                    <GitPullRequest size={22} className="text-primary" />{" "}
                    Proposed change
                  </p>
                  <div className="py-4 font-mono text-sm sm:py-6 sm:text-base">
                    <p className="bg-red-50 px-5 py-2 text-red-900">
                      − driver: sales
                    </p>
                    <p className="bg-emerald-50 px-5 py-2 text-emerald-900">
                      + driver: {basis.replace(" ", "_")}
                    </p>
                  </div>
                </div>
              </div>
            )}
            <div
              className={styles.drivers}
              role="group"
              aria-label="Split cost by"
            >
              {drivers.map(({ name }, i) => (
                <button
                  type="button"
                  key={name}
                  aria-pressed={i === shownDriver}
                  onClick={() => {
                    if (i) setDriver(i);
                    jump(i ? 1 : 0);
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.nav}>
            <div className={styles.steps}>
              <div className="h-0.5 bg-border" aria-hidden="true">
                <div
                  className="h-full origin-left bg-primary"
                  style={{ transform: `scaleX(${progress})` }}
                />
              </div>
              <div className={styles.chapterButtons}>
                {chapters.map((label, i) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => jump(i)}
                    aria-pressed={i === chapter}
                  >
                    <span>0{i + 1}</span> {label}
                  </button>
                ))}
              </div>
            </div>
            <a
              href="#more-work"
              aria-label="Skip to more work"
              className="inline-flex shrink-0 items-center gap-1 py-3 text-sm hover:text-primary"
            >
              {chapter === 2 ? "More" : "Skip"} <ArrowDown size={15} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
