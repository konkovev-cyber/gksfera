"use client";

import { useId } from "react";

const TILES = Array.from({ length: 8 }, (_, i) => i);

/**
 * Новогодняя гирлянда в российском стиле: еловые лапы с лёгким инеем,
 * тёплые огоньки «росинка» и классические ёлочные игрушки (рубиновый и
 * морозно-бирюзовый стеклянные шары, золотая шишка, ажурная снежинка, звёздочка).
 *
 * Рисуется повторяющимися плитками 320×44 без stretch/искажения пропорций,
 * подвешена строго под нижней кромкой шапки (top-full) и не перекрывает клики.
 */
export function NewYearGarland() {
  const uid = useId().replace(/:/g, "");
  const rubyId = `ny-ruby-${uid}`;
  const tealId = `ny-teal-${uid}`;
  const coneId = `ny-cone-${uid}`;
  const goldId = `ny-gold-${uid}`;
  const pineId = `ny-pine-${uid}`;

  return (
    <div
      className="absolute left-0 right-0 top-full z-0 pointer-events-none select-none overflow-hidden print:hidden"
      aria-hidden="true"
    >
      {/* Общие градиенты для всех плиток гирлянды */}
      <svg width="0" height="0" className="absolute" focusable="false">
        <defs>
          <radialGradient id={rubyId} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FF7A85" />
            <stop offset="45%" stopColor="#C81E32" />
            <stop offset="100%" stopColor="#7A0D1C" />
          </radialGradient>
          <radialGradient id={tealId} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#7CE2DD" />
            <stop offset="50%" stopColor="#2A6B6A" />
            <stop offset="100%" stopColor="#143B3C" />
          </radialGradient>
          <linearGradient id={coneId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE194" />
            <stop offset="48%" stopColor="#D98B2B" />
            <stop offset="100%" stopColor="#8B4A14" />
          </linearGradient>
          <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF0B8" />
            <stop offset="55%" stopColor="#F6B954" />
            <stop offset="100%" stopColor="#B87314" />
          </linearGradient>
          <linearGradient id={pineId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#184A3B" />
            <stop offset="65%" stopColor="#22634E" />
            <stop offset="100%" stopColor="#2E7D61" />
          </linearGradient>
        </defs>
      </svg>

      <div className="flex flex-nowrap justify-start">
        {TILES.map((idx) => (
          <svg
            key={idx}
            width="320"
            height="44"
            viewBox="0 0 320 44"
            className="shrink-0 block"
          >
            {/* Тёмно-зелёные еловые лапы (дуги сверху) */}
            <path
              d="M0 0 H320 V4 Q280 14 240 6 Q200 15 160 6 Q120 15 80 6 Q40 14 0 5 Z"
              fill={`url(#${pineId})`}
              opacity="0.92"
            />
            {/* Веерные иголочки и лёгкий иней по краю хвои */}
            <path
              d="M12 4 l-4 6 M24 6 l-3 6 M38 7 l2 6 M52 7 l4 5 M68 5 l3 6 M92 6 l-3 6 M108 8 l1 6 M124 8 l4 5 M144 5 l2 6 M172 6 l-3 6 M190 8 l2 6 M208 7 l4 5 M228 5 l2 6 M256 6 l-3 6 M274 8 l2 6 M292 7 l4 5 M308 4 l2 6"
              stroke="#1E5845"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M18 5 l-2 5 M46 8 l1 5 M84 6 l2 5 M116 9 l-2 4 M154 6 l2 5 M182 8 l-2 5 M218 7 l2 4 M246 6 l-1 5 M282 8 l1 5 M304 5 l-2 4"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="1"
              strokeLinecap="round"
            />

            {/* Тёплые огоньки «Росинка» внутри еловых веток */}
            {[
              { x: 22, y: 6, c: "#FFD166", d: "0s" },
              { x: 76, y: 6, c: "#FFF3C4", d: "0.7s" },
              { x: 138, y: 7, c: "#FFD166", d: "1.4s" },
              { x: 204, y: 7, c: "#FFF3C4", d: "0.4s" },
              { x: 266, y: 7, c: "#FFD166", d: "1.1s" },
            ].map((b, bi) => (
              <g key={bi}>
                <circle cx={b.x} cy={b.y} r="4.5" fill={b.c} opacity="0.22" className="ny-bulb" style={{ animationDelay: b.d }} />
                <circle
                  cx={b.x}
                  cy={b.y}
                  r="2.2"
                  fill={b.c}
                  className="ny-bulb"
                  style={{ animationDelay: b.d }}
                />
              </g>
            ))}

            {/* 1. Рубиновый стеклянный шар (x=46) */}
            <g className="ny-sway" style={{ animationDelay: "0s" }} transform="translate(46, 8)">
              <line x1="0" y1="0" x2="0" y2="9" stroke={`url(#${goldId})`} strokeWidth="1" />
              <rect x="-2.2" y="8" width="4.4" height="3" rx="0.8" fill={`url(#${goldId})`} />
              <circle cx="0" cy="19.5" r="9" fill={`url(#${rubyId})`} />
              {/* Блик на стекле */}
              <ellipse cx="-3" cy="16" rx="2.3" ry="1.4" transform="rotate(-25 -3 16)" fill="#FFFFFF" opacity="0.55" />
              {/* Крошечная золотая снежинка на шаре */}
              <path d="M0 17 v5 M-2.2 18.3 l4.4 2.4 M2.2 18.3 l-4.4 2.4" stroke="#FFE8A3" strokeWidth="0.7" opacity="0.85" />
            </g>

            {/* 2. Резная ажурная снежинка-вытынанка (x=110) */}
            <g className="ny-sway" style={{ animationDelay: "1.1s" }} transform="translate(110, 8)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#CBD5E1" strokeWidth="0.9" />
              <g transform="translate(0, 17)" stroke="#E2E8F0" strokeWidth="1.25" strokeLinecap="round">
                <circle cx="0" cy="0" r="9.2" fill="rgba(255,255,255,0.16)" stroke="none" />
                <path d="M0 -8.5 V8.5 M-7.3 -4.2 L7.3 4.2 M7.3 -4.2 L-7.3 4.2" />
                <path d="M-2.2 -5.5 L0 -3.5 L2.2 -5.5 M-2.2 5.5 L0 3.5 L2.2 5.5" fill="none" strokeWidth="0.9" />
                <circle cx="0" cy="0" r="1.6" fill="#FFFFFF" stroke="none" />
              </g>
            </g>

            {/* 3. Стеклянная золотая шишка (x=176) */}
            <g className="ny-sway" style={{ animationDelay: "2.2s" }} transform="translate(176, 8)">
              <line x1="0" y1="0" x2="0" y2="8" stroke={`url(#${goldId})`} strokeWidth="1" />
              <rect x="-2" y="7.5" width="4" height="2.6" rx="0.7" fill="#CBD5E1" />
              <path
                d="M0 10 C4.5 11 6.5 15.5 5.5 21.5 C4.5 26 2 29 0 30.5 C-2 29 -4.5 26 -5.5 21.5 C-6.5 15.5 -4.5 11 0 10 Z"
                fill={`url(#${coneId})`}
              />
              {/* Чешуйки шишки */}
              <path
                d="M-3.5 15 Q0 17.5 3.5 15 M-4.5 19.5 Q0 22 4.5 19.5 M-3.5 24 Q0 26.2 3.5 24"
                fill="none"
                stroke="#FFF0B8"
                strokeWidth="0.85"
                opacity="0.75"
              />
              <ellipse cx="-2" cy="14.5" rx="1.2" ry="2.2" fill="#FFFFFF" opacity="0.4" />
            </g>

            {/* 4. Морозно-бирюзовый стеклянный шар (x=242) */}
            <g className="ny-sway" style={{ animationDelay: "0.6s" }} transform="translate(242, 8)">
              <line x1="0" y1="0" x2="0" y2="9" stroke={`url(#${goldId})`} strokeWidth="1" />
              <rect x="-2.2" y="8" width="4.4" height="3" rx="0.8" fill={`url(#${goldId})`} />
              <circle cx="0" cy="19.5" r="8.6" fill={`url(#${tealId})`} />
              <path d="M-7.5 20 Q0 22.8 7.5 20" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="1.1" />
              <ellipse cx="-2.8" cy="16" rx="2.1" ry="1.3" transform="rotate(-25 -2.8 16)" fill="#FFFFFF" opacity="0.55" />
            </g>

            {/* 5. Золотая новогодняя звёздочка (x=296) */}
            <g className="ny-sway" style={{ animationDelay: "1.7s" }} transform="translate(296, 7)">
              <line x1="0" y1="0" x2="0" y2="8" stroke={`url(#${goldId})`} strokeWidth="0.9" />
              <path
                d="M0 7 L2.1 12.1 L7.6 12.5 L3.4 16 L4.7 21.3 L0 18.4 L-4.7 21.3 L-3.4 16 L-7.6 12.5 L-2.1 12.1 Z"
                fill={`url(#${goldId})`}
                stroke="#FFF7D6"
                strokeWidth="0.6"
              />
            </g>
          </svg>
        ))}
      </div>
    </div>
  );
}
