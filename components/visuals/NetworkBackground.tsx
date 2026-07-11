"use client";

/**
 * Живой фон: сеть узлов и оптических линий.
 * Позиции детерминированы (без Math.random) — нет расхождений SSR/CSR.
 * Оптимизация производительности:
 *  - анимации ставятся на паузу, когда фон уходит за экран (IntersectionObserver);
 *  - при prefers-reduced-motion анимированные элементы не рендерятся вовсе;
 *  - svg вынесен на отдельный GPU-слой (translateZ) — его перерисовка не задевает
 *    соседние секции.
 */

import { useEffect, useRef, useState } from "react";

const W = 1200;
const H = 760;
const COLS = 5;
const ROWS = 3;

type P = { x: number; y: number; hub: boolean };

const NODES: P[] = (() => {
  const pts: P[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const x =
        110 + (c * (W - 220)) / (COLS - 1) + 30 * Math.sin(r * 1.7 + c * 0.9);
      const y =
        90 + (r * (H - 180)) / (ROWS - 1) + 26 * Math.cos(c * 1.3 + r * 0.7);
      pts.push({ x, y, hub: (r + c) % 3 === 0 });
    }
  }
  return pts;
})();

const idx = (r: number, c: number) => r * COLS + c;

const EDGES: [number, number][] = (() => {
  const e: [number, number][] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (c < COLS - 1) e.push([idx(r, c), idx(r, c + 1)]);
      if (r < ROWS - 1) e.push([idx(r, c), idx(r + 1, c)]);
    }
  }
  return e;
})();

export function NetworkBackground({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  // Уважаем prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Пауза анимаций, когда фон вне экрана
  useEffect(() => {
    if (reduced) {
      setPaused(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setPaused(!entry.isIntersecting),
      { threshold: 0.01 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [reduced]);

  const anim = !reduced;

  return (
    <svg
      ref={ref}
      className={`${className} ${paused ? "network-paused" : ""}`}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      style={{ transform: "translateZ(0)" }}
    >
      <defs>
        <linearGradient id="edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.7" />
          <stop offset="100%" stopColor="var(--secondary)" stopOpacity="0.7" />
        </linearGradient>
        <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.8" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Статичные тонкие линии сети */}
      {EDGES.map(([a, b], i) => {
        const p1 = NODES[a];
        const p2 = NODES[b];
        return (
          <line
            key={`base-${i}`}
            x1={p1.x}
            y1={p1.y}
            x2={p2.x}
            y2={p2.y}
            stroke="var(--grid-line)"
            strokeWidth={1}
          />
        );
      })}

      {/* «Свет» бежит по каждой третьей линии — только если анимации разрешены */}
      {anim &&
        EDGES.filter((_, i) => i % 3 === 0).map(([a, b], i) => {
          const p1 = NODES[a];
          const p2 = NODES[b];
          return (
            <line
              key={`flow-${i}`}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke="url(#edge)"
              strokeWidth={1.4}
              strokeDasharray="4 18"
              strokeLinecap="round"
              className="dash-line"
              style={{ animationDuration: `${11 + (i % 5)}s`, opacity: 0.5 }}
            />
          );
        })}

      {/* Узлы: свечение + точка, у хабов — пульсация (если анимации разрешены) */}
      {NODES.map((n, i) => (
        <g key={`n-${i}`}>
          <circle
            cx={n.x}
            cy={n.y}
            r={n.hub ? 24 : 15}
            fill="url(#nodeGlow)"
            className={anim && n.hub ? "pulse-hub" : ""}
            style={
              anim && n.hub
                ? { animationDuration: `${4 + (i % 3)}s` }
                : { opacity: n.hub ? 0.5 : 0.35 }
            }
          />
          <circle
            cx={n.x}
            cy={n.y}
            r={n.hub ? 4 : 2.4}
            fill={n.hub ? "var(--primary)" : "var(--secondary)"}
          />
        </g>
      ))}
    </svg>
  );
}