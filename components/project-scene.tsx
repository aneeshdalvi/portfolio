import type { CSSProperties } from "react";
import type { Scene } from "@/lib/content";

// All drawings are complete without animation. Each interval is a fraction
// of the same scroll timeline, so reversing direction unwinds the drawing.
function interval(start: number, end: number) {
  return { "--start": start + "%", "--end": end + "%" } as CSSProperties;
}

function ConfigScene() {
  return (
    <>
      <text x="18" y="30">
        One config
      </text>
      <text x="170" y="30">
        Market pipelines
      </text>
      <rect x="18" y="48" width="103" height="136" rx="7" fill="white" />
      {["A", "B", "C"].map((id, i) => {
        const y = 75 + i * 41;
        return (
          <g key={id}>
            <text x="31" y={y + 4} className="scene-code">
              market_{id}
            </text>
            <path
              d={`M121 ${y}H306`}
              className="scene-draw"
              pathLength={1}
              style={interval(4 + i * 9, 24 + i * 9)}
            />
            {[185, 243, 301].map((x, j) => (
              <g
                key={x}
                className="scene-pop"
                style={interval(9 + i * 9 + j * 6, 16 + i * 9 + j * 6)}
              >
                <rect
                  x={x - 12}
                  y={y - 12}
                  width="24"
                  height="24"
                  rx="6"
                  fill="var(--primary)"
                />
                <path
                  d={`M${x - 5} ${y} l3 3 7 -7`}
                  stroke="white"
                  strokeWidth="2"
                />
              </g>
            ))}
          </g>
        );
      })}
    </>
  );
}

function VersionsScene() {
  return (
    <>
      <text x="18" y="30">
        Financial record history
      </text>
      {[18, 128, 238].map((x, i) => (
        <g key={x} className="scene-pop" style={interval(i * 10, i * 10 + 10)}>
          <rect x={x} y="50" width="84" height="100" rx="6" fill="white" />
          <text x={x + 12} y="72">
            v{i + 1}
          </text>
          {[0, 1, 2].map((row) => (
            <rect
              key={row}
              x={x + 12}
              y={86 + row * 18}
              width={[46, 60, 35][row]}
              height="8"
              rx="2"
              fill={row === i - 1 ? "var(--primary)" : "#cfcdc6"}
            />
          ))}
        </g>
      ))}
      <path
        d="M280 150v19q0 8 -8 8H68q-8 0 -8 -8v-17m-5 6 5-6 5 6"
        className="scene-draw"
        pathLength={1}
        style={interval(29, 48)}
      />
      <circle cx="280" cy="150" r="4" fill="var(--primary)" />
      <text x="170" y="198" textAnchor="middle" className="scene-code">
        Trace to source
      </text>
    </>
  );
}

function ParallelScene() {
  return (
    <>
      <text x="18" y="32">
        Original pipeline
      </text>
      <rect x="18" y="48" width="304" height="28" rx="4" fill="white" />
      <rect
        x="18"
        y="48"
        width="304"
        height="28"
        rx="4"
        fill="#93918a"
        className="scene-run"
        style={interval(1, 47)}
      />
      <text x="18" y="111">
        Serverless Spark + GPU
      </text>
      {[128, 144, 160, 176].map((y) => (
        <rect
          key={y}
          x="18"
          y={y}
          width="176"
          height="10"
          rx="3"
          fill="var(--primary)"
          className="scene-run"
          style={interval(1, 28)}
        />
      ))}
      <g className="scene-pop" style={interval(28, 39)}>
        <text x="214" y="153" className="scene-number">
          ~20 hrs
        </text>
        <text x="215" y="174">
          saved daily
        </text>
      </g>
    </>
  );
}

function ForecastScene() {
  return (
    <>
      <text x="18" y="31">
        Pipeline completion time
      </text>
      <path d="M18 90H322" stroke="#706d67" strokeDasharray="4 4" />
      <text x="18" y="79" className="scene-code">
        SLA deadline
      </text>
      <path
        d="M18 156L46 142 73 156 100 119 127 140 154 128 181 138 208 111"
        className="scene-draw"
        pathLength={1}
        style={interval(0, 27)}
      />
      <g className="scene-run" style={interval(27, 40)}>
        <path
          d="M208 111L235 118 262 105 289 59 316 108"
          stroke="var(--primary)"
          strokeWidth="2.5"
          strokeDasharray="5 3"
        />
      </g>
      <g className="scene-pop" style={interval(36, 48)}>
        <circle cx="289" cy="59" r="13" fill="var(--primary)" opacity=".16" />
        <circle cx="289" cy="59" r="5" fill="var(--primary)" />
        <text x="268" y="64" textAnchor="end">
          Miss predicted
        </text>
      </g>
      <text x="18" y="189" className="scene-code">
        Actual
      </text>
      <text x="316" y="189" textAnchor="end" className="scene-code">
        Forecast
      </text>
    </>
  );
}

const scenes = {
  config: ConfigScene,
  versions: VersionsScene,
  parallel: ParallelScene,
  forecast: ForecastScene,
};

export function ProjectScene({ scene }: { scene: Scene }) {
  const Drawing = scenes[scene];
  return (
    <div aria-hidden="true" className="scene rounded-2xl">
      <svg viewBox="0 0 340 212" fill="none" className="w-full">
        <Drawing />
      </svg>
    </div>
  );
}
