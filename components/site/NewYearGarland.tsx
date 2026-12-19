"use client";

/**
 * Тонкая тёплая гирлянда по нижней кромке шапки сайта.
 * Цвета огоньков согласованы с палитрой «Сферы» (янтарь, золото, бирюза, мягкий рубин).
 */
const BULBS = [
  { x: 42, y: 12, color: "#F6B954", delay: "0s" },
  { x: 118, y: 14, color: "#38B2AC", delay: "0.6s" },
  { x: 196, y: 11, color: "#F28C28", delay: "1.2s" },
  { x: 274, y: 14, color: "#E56B6F", delay: "1.8s" },
  { x: 352, y: 12, color: "#F6B954", delay: "0.4s" },
  { x: 430, y: 14, color: "#38B2AC", delay: "1.0s" },
  { x: 508, y: 11, color: "#F28C28", delay: "1.6s" },
  { x: 586, y: 14, color: "#E56B6F", delay: "0.2s" },
  { x: 664, y: 12, color: "#F6B954", delay: "0.9s" },
  { x: 742, y: 14, color: "#38B2AC", delay: "1.5s" },
  { x: 820, y: 11, color: "#F28C28", delay: "0.5s" },
  { x: 898, y: 14, color: "#E56B6F", delay: "1.1s" },
  { x: 976, y: 12, color: "#F6B954", delay: "1.7s" },
  { x: 1054, y: 14, color: "#38B2AC", delay: "0.3s" },
  { x: 1132, y: 11, color: "#F28C28", delay: "0.8s" },
  { x: 1210, y: 14, color: "#E56B6F", delay: "1.4s" },
  { x: 1288, y: 12, color: "#F6B954", delay: "0.7s" },
  { x: 1366, y: 14, color: "#38B2AC", delay: "1.3s" },
];

export function NewYearGarland() {
  return (
    <div
      className="w-full h-[18px] pointer-events-none select-none overflow-hidden print:hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 20"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <path
          d="M0 2 Q 90 16 180 4 T 360 4 T 540 4 T 720 4 T 900 4 T 1080 4 T 1260 4 T 1440 4"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.16"
          strokeWidth="1.2"
        />
        {BULBS.map((b, i) => (
          <g key={i} transform={`translate(${b.x}, ${b.y})`}>
            <rect
              x="-1.5"
              y="-3.5"
              width="3"
              height="2.5"
              rx="0.6"
              fill="currentColor"
              fillOpacity="0.35"
            />
            <circle
              cx="0"
              cy="1.2"
              r="3.1"
              fill={b.color}
              className="ny-bulb"
              style={{
                animationDelay: b.delay,
                filter: `drop-shadow(0 0 4px ${b.color})`,
              }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
