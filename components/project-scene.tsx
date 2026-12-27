"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Scene } from "@/lib/content";

// Small drawings of what each project does. The markup is the finished
// picture; the scene-* classes in globals.css animate up to it.

const at = (delay: number, duration?: number) =>
  ({
    "--delay": `${delay}s`,
    ...(duration && { "--duration": `${duration}s` }),
  }) as CSSProperties;

const text = "fill-foreground text-[13px] font-medium";
const quiet = "#b5b2a8";

/** Each line of one config file generates a whole pipeline. */
function ConfigScene() {
  return (
    <>
      <text x="16" y="24" className={text}>
        One config
      </text>
      <text x="172" y="24" className={text}>
        Many pipelines
      </text>
      <rect x="16" y="38" width="96" height="126" rx="5" fill="#fff" />
      {[59, 101, 143].map((y, row) => {
        const start = 0.2 + row * 0.65;
        return (
          <g key={y}>
            <rect x="28" y={y - 4} width="26" height="8" rx="2" fill={quiet} />
            <rect
              x="60"
              y={y - 4}
              width="40"
              height="8"
              rx="2"
              className="scene-grow fill-primary"
              style={at(start, 0.3)}
            />
            <path
              d={`M112 ${y}H296`}
              pathLength={1}
              className="scene-draw stroke-primary"
              strokeWidth="2"
              style={at(start + 0.25, 0.6)}
            />
            {[182, 239, 296].map((x, i) => (
              <circle
                key={x}
                cx={x}
                cy={y}
                r="10"
                className="scene-pop fill-primary"
                style={at(start + 0.42 + i * 0.13, 0.4)}
              />
            ))}
          </g>
        );
      })}
    </>
  );
}

/** Every change makes a new version, and can be traced back to the first. */
function VersionsScene() {
  const sheets = [
    { x: 16, changed: -1 },
    { x: 118, changed: 1 },
    { x: 220, changed: 3 },
  ];
  return (
    <>
      {sheets.map(({ x, changed }, i) => (
        <g key={x} className="scene-pop" style={at(0.1 + i * 0.5, 0.5)}>
          <text x={x} y="24" className={text}>
            v{i + 1}
          </text>
          <rect x={x} y="34" width="84" height="96" rx="5" fill="#fff" />
          {[50, 70, 90, 110].map((y, row) => (
            <rect
              key={y}
              x={x + 12}
              y={y}
              width={[60, 48, 56, 40][row]}
              height="8"
              rx="2"
              fill={row === changed ? "var(--primary)" : quiet}
            />
          ))}
        </g>
      ))}
      <path
        d="M262 130V152H58V130"
        pathLength={1}
        className="scene-draw stroke-primary"
        strokeWidth="2"
        style={at(1.6, 0.9)}
      />
      {[262, 160, 58].map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={i === 1 ? 152 : 130}
          r="5"
          className="scene-pop fill-primary"
          style={at(1.55 + i * 0.42, 0.3)}
        />
      ))}
    </>
  );
}

/** Both runs share a clock: the redesign finishes in half the time. */
function ParallelScene() {
  return (
    <>
      <text x="16" y="28" className={text}>
        Before
      </text>
      <rect
        x="16"
        y="38"
        width="288"
        height="26"
        rx="3"
        fill={quiet}
        className="scene-run"
        style={at(0.2, 2.4)}
      />
      <text x="16" y="98" className={text}>
        After
      </text>
      {[108, 123, 138, 153].map((y) => (
        <rect
          key={y}
          x="16"
          y={y}
          width="144"
          height="11"
          rx="3"
          className="scene-run fill-primary"
          style={at(0.2, 1.2)}
        />
      ))}
      <text
        x="174"
        y="141"
        className={`scene-pop ${text}`}
        style={at(1.4, 0.4)}
      >
        Half the time
      </text>
    </>
  );
}

/** Daily values against their expected range, with the outlier flagged. */
function ForecastScene() {
  return (
    <>
      <path
        d="M16 96C60 74 92 74 130 90S214 118 250 98S290 74 304 72V112C290 114 286 118 250 138S168 146 130 130S60 114 16 136Z"
        fill="#fff"
      />
      <text x="16" y="168" className={text}>
        Expected range
      </text>
      <path
        d="M16 118 40 104 64 98 88 90 112 104 136 106 160 120 184 118 208 40 232 124 256 112 280 100 304 90"
        pathLength={1}
        className="scene-draw stroke-primary"
        strokeWidth="2.5"
        strokeLinejoin="round"
        style={at(0.2, 1.8)}
      />
      <circle
        cx="208"
        cy="40"
        r="6"
        className="scene-pop fill-primary"
        style={at(1.35, 0.35)}
      />
      <circle
        cx="208"
        cy="40"
        r="14"
        fill="none"
        className="scene-pop stroke-primary"
        strokeWidth="2"
        style={at(1.5, 0.6)}
      />
      <text
        x="230"
        y="44"
        className={`scene-pop ${text}`}
        style={at(1.7, 0.4)}
      >
        Outlier
      </text>
    </>
  );
}

const scenes: Record<Scene, () => React.ReactNode> = {
  config: ConfigScene,
  versions: VersionsScene,
  parallel: ParallelScene,
  forecast: ForecastScene,
};

// Longest scene, so a replay never cuts one short.
const LENGTH = 2800;

export function ProjectScene({ scene }: { scene: Scene }) {
  const ref = useRef<HTMLDivElement>(null);
  const startedAt = useRef(0);
  // 0 is waiting for the first view; each later number is one playthrough.
  const [run, setRun] = useState(0);
  const Drawing = scenes[scene];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        startedAt.current = Date.now();
        setRun(1);
      },
      { threshold: 0.6 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  function replay() {
    if (run === 0 || Date.now() - startedAt.current < LENGTH) return;
    startedAt.current = Date.now();
    setRun(run + 1);
  }

  return (
    <div
      ref={ref}
      aria-hidden="true"
      onPointerEnter={replay}
      onClick={replay}
      className="rounded-md bg-secondary p-3"
    >
      <svg
        key={run}
        viewBox="0 0 320 180"
        fill="none"
        className="scene w-full"
        data-playing={run > 0 || undefined}
      >
        <Drawing />
      </svg>
    </div>
  );
}
