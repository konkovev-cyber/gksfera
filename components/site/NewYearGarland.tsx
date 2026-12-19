"use client";

import { useId } from "react";

const TILES = Array.from({ length: 8 }, (_, i) => i);

/**
 * Новогодняя гирлянда в российском стиле: еловые лапы с лёгким инеем,
 * тёплые огоньки «росинка» и классические ёлочные игрушки (рубиновый и
 * морозно-бирюзовый стеклянные шары, золотая шишка, ажурная снежинка, звёздочка).
 *
 * Важно: позиционирование (translate) вынесено во внешний <g>, а CSS-качание
 * (.ny-sway) — во внутренний <g>, чтобы CSS transform не перезаписывал SVG transform.
 */
export function NewYearGarland() {
  const uid = useId().replace(/:/g, "");

  return (
    <div
      className="absolute left-0 right-0 top-full z-0 pointer-events-none select-none overflow-x-hidden overflow-y-visible print:hidden"
      aria-hidden="true"
    >
      <div className="flex flex-nowrap justify-start">
        {TILES.map((idx) => {
          const rubyId = `ny-ruby-${uid}-${idx}`;
          const tealId = `ny-teal-${uid}-${idx}`;
          const coneId = `ny-cone-${uid}-${idx}`;
          const goldId = `ny-gold-${uid}-${idx}`;
          const pineId = `ny-pine-${uid}-${idx}`;

          return (
            <svg
              key={idx}
              width="360"
              height="52"
              viewBox="0 0 360 52"
              className="shrink-0 block"
            >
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

              {/* Тёмно-зелёные еловые лапы (3 ровные дуги на 360px) */}
              <path
                d="M0 0 H360 V5 Q300 15 240 5 Q180 15 120 5 Q60 15 0 5 Z"
                fill={`url(#${pineId})`}
                opacity="0.92"
              />
              {/* Веерные иголочки и лёгкий иней по краю хвои */}
              <path
                d="M14 5 l-3 6 M30 7 l-2 6 M52 9 l2 5 M74 8 l3 5 M96 6 l2 6 M134 6 l-3 6 M156 8 l-1 6 M178 9 l2 5 M202 8 l3 5 M224 6 l2 6 M256 6 l-3 6 M278 8 l-1 6 M300 9 l2 5 M322 8 l3 5 M344 5 l2 6"
                stroke="#1E5845"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <path
                d="M22 6 l-2 5 M62 9 l1 4 M106 6 l2 5 M146 7 l-1 5 M188 9 l2 4 M232 6 l-1 5 M268 7 l2 5 M310 9 l-1 4 M336 6 l2 5"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="1"
                strokeLinecap="round"
              />

              {/* Тёплые огоньки «Росинка» внутри еловых веток */}
              {[
                { x: 18, y: 7, c: "#FFD166", d: "0s" },
                { x: 72, y: 8, c: "#FFF3C4", d: "0.7s" },
                { x: 144, y: 7, c: "#FFD166", d: "1.4s" },
                { x: 216, y: 8, c: "#FFF3C4", d: "0.4s" },
                { x: 288, y: 8, c: "#FFD166", d: "1.1s" },
                { x: 342, y: 7, c: "#FFF3C4", d: "1.7s" },
              ].map((b, bi) => (
                <g key={bi}>
                  <circle cx={b.x} cy={b.y} r="4.5" fill={b.c} opacity="0.22" className="ny-bulb" style={{ animationDelay: b.d }} />
                  <circle cx={b.x} cy={b.y} r="2.2" fill={b.c} className="ny-bulb" style={{ animationDelay: b.d }} />
                </g>
              ))}

              {/* 1. Рубиновый стеклянный шар (x=36) */}
              <g transform="translate(36, 8)">
                <g className="ny-sway" style={{ animationDelay: "0s" }}>
                  <line x1="0" y1="0" x2="0" y2="9" stroke={`url(#${goldId})`} strokeWidth="1" />
                  <rect x="-2.2" y="8" width="4.4" height="3" rx="0.8" fill={`url(#${goldId})`} />
                  <circle cx="0" cy="19.5" r="8.5" fill={`url(#${rubyId})`} />
                  <ellipse cx="-2.8" cy="16" rx="2.2" ry="1.3" transform="rotate(-25 -2.8 16)" fill="#FFFFFF" opacity="0.55" />
                  <path d="M0 17 v5 M-2.1 18.3 l4.2 2.4 M2.1 18.3 l-4.2 2.4" stroke="#FFE8A3" strokeWidth="0.7" opacity="0.85" />
                </g>
              </g>

              {/* 2. Резная ажурная снежинка-вытынанка (x=108) */}
              <g transform="translate(108, 8)">
                <g className="ny-sway" style={{ animationDelay: "1.1s" }}>
                  <line x1="0" y1="0" x2="0" y2="8" stroke="#94A3B8" strokeWidth="0.9" />
                  <g transform="translate(0, 17)" strokeLinecap="round">
                    <circle cx="0" cy="0" r="8.8" fill="rgba(148,185,220,0.18)" />
                    <path d="M0 -8.2 V8.2 M-7.1 -4.1 L7.1 4.1 M7.1 -4.1 L-7.1 4.1" stroke="#7CA8CE" strokeWidth="1.9" />
                    <path d="M0 -8.2 V8.2 M-7.1 -4.1 L7.1 4.1 M7.1 -4.1 L-7.1 4.1" stroke="#FFFFFF" strokeWidth="0.95" />
                    <path d="M-2.1 -5.2 L0 -3.4 L2.1 -5.2 M-2.1 5.2 L0 3.4 L2.1 5.2" fill="none" stroke="#7CA8CE" strokeWidth="1.1" />
                    <circle cx="0" cy="0" r="1.6" fill="#FFFFFF" />
                  </g>
                </g>
              </g>

              {/* 3. Стеклянная золотая шишка (x=180) */}
              <g transform="translate(180, 8)">
                <g className="ny-sway" style={{ animationDelay: "2.2s" }}>
                  <line x1="0" y1="0" x2="0" y2="8" stroke={`url(#${goldId})`} strokeWidth="1" />
                  <rect x="-2" y="7.5" width="4" height="2.6" rx="0.7" fill="#CBD5E1" />
                  <path
                    d="M0 10 C4.3 11 6.2 15.2 5.2 21 C4.3 25.5 2 28.2 0 29.5 C-2 28.2 -4.3 25.5 -5.2 21 C-6.2 15.2 -4.3 11 0 10 Z"
                    fill={`url(#${coneId})`}
                  />
                  <path
                    d="M-3.3 14.8 Q0 17.2 3.3 14.8 M-4.2 19 Q0 21.5 4.2 19 M-3.2 23.4 Q0 25.6 3.2 23.4"
                    fill="none"
                    stroke="#FFF0B8"
                    strokeWidth="0.85"
                    opacity="0.75"
                  />
                  <ellipse cx="-1.8" cy="14.2" rx="1.1" ry="2" fill="#FFFFFF" opacity="0.4" />
                </g>
              </g>

              {/* 4. Морозно-бирюзовый стеклянный шар (x=252) */}
              <g transform="translate(252, 8)">
                <g className="ny-sway" style={{ animationDelay: "0.6s" }}>
                  <line x1="0" y1="0" x2="0" y2="9" stroke={`url(#${goldId})`} strokeWidth="1" />
                  <rect x="-2.2" y="8" width="4.4" height="3" rx="0.8" fill={`url(#${goldId})`} />
                  <circle cx="0" cy="19.5" r="8.5" fill={`url(#${tealId})`} />
                  <path d="M-7.2 20 Q0 22.8 7.2 20" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="1.1" />
                  <ellipse cx="-2.8" cy="16" rx="2.1" ry="1.3" transform="rotate(-25 -2.8 16)" fill="#FFFFFF" opacity="0.55" />
                </g>
              </g>

              {/* 5. Золотая новогодняя звёздочка (x=324) */}
              <g transform="translate(324, 7)">
                <g className="ny-sway" style={{ animationDelay: "1.7s" }}>
                  <line x1="0" y1="0" x2="0" y2="8" stroke={`url(#${goldId})`} strokeWidth="0.9" />
                  <path
                    d="M0 7.5 L2.1 12.6 L7.6 13 L3.4 16.5 L4.7 21.8 L0 18.9 L-4.7 21.8 L-3.4 16.5 L-7.6 13 L-2.1 12.6 Z"
                    fill={`url(#${goldId})`}
                    stroke="#B87314"
                    strokeWidth="0.5"
                  />
                </g>
              </g>
            </svg>
          );
        })}
      </div>
    </div>
  );
}
