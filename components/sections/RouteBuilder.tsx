"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, CheckCircle2, Ruler, MousePointerClick } from "lucide-react";
import { ROUTE_NODES, METERS_PER_UNIT } from "@/data/route";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const dist = (a: { x: number; y: number }, b: { x: number; y: number }) =>
  Math.hypot(a.x - b.x, a.y - b.y);

export function RouteBuilder() {
  const [connected, setConnected] = useState(0); // число проложенных сегментов
  const [hint, setHint] = useState<string | null>(null);

  const target = connected + 1; // индекс следующего узла
  const done = connected >= ROUTE_NODES.length - 1;

  const totalMeters = useMemo(() => {
    let sum = 0;
    for (let i = 0; i < connected; i++) {
      sum += dist(ROUTE_NODES[i], ROUTE_NODES[i + 1]);
    }
    return Math.round(sum * METERS_PER_UNIT);
  }, [connected]);

  const handleClick = (i: number) => {
    if (i === target) {
      setConnected((c) => c + 1);
      setHint(null);
    } else if (i > target) {
      setHint(`Сначала подключи узел «${ROUTE_NODES[target].label}»`);
    }
  };

  const reset = () => {
    setConnected(0);
    setHint(null);
  };

  return (
    <section id="route" className="relative py-24 sm:py-32">
      <div
        className="pointer-events-none absolute inset-x-0 top-1/4 mx-auto h-96 max-w-4xl transform-gpu blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--secondary) 14%, transparent), transparent 70%)",
        }}
      />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Интерактив · Проектирование"
          title={
            <>
              Собери <span className="text-gradient">трассу</span> до абонента
            </>
          }
          subtitle="Оптика идёт по строгому порядку узлов. Кликай по светящемуся узлу и проложи маршрут от станции до дома."
        />

        <Reveal className="mt-14">
          <div className="card glow p-4 sm:p-6">
            {/* Панель статуса */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm">
                  <Ruler size={16} className="text-primary" />
                  <span className="font-mono text-lg font-semibold">
                    {totalMeters}
                  </span>
                  <span className="text-muted">м трассы</span>
                </div>
                <div className="hidden items-center gap-1.5 sm:flex">
                  {ROUTE_NODES.slice(1).map((_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 w-8 rounded-full transition-colors ${
                        i < connected ? "bg-primary" : "bg-[var(--surface-2)]"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-muted transition-colors hover:text-text"
              >
                <RotateCcw size={14} />
                Заново
              </button>
            </div>

            {/* Подсказка прокрутки на мобиле */}
            <div className="mb-2 flex justify-center sm:hidden">
              <span className="font-mono text-[11px] text-muted">
                ↔ карту можно прокрутить вбок
              </span>
            </div>

            {/* Карта (горизонтальный скролл на узких экранах) */}
            <div className="rounded-xl bg-[var(--surface-2)]">
              <div className="overflow-x-auto">
                <svg
                  viewBox="0 0 1000 560"
                  className="h-auto w-full min-w-[600px] touch-manipulation"
                  style={{ maxHeight: 520 }}
                >
                  <defs>
                    <pattern
                      id="rgrid"
                      width="40"
                      height="40"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M40 0H0V40"
                        fill="none"
                        stroke="var(--grid-line)"
                        strokeWidth="1"
                      />
                    </pattern>
                    <linearGradient id="rline" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="var(--primary)" />
                      <stop offset="100%" stopColor="var(--secondary)" />
                    </linearGradient>
                  </defs>

                  <rect width="1000" height="560" fill="url(#rgrid)" />

                  {/* Проложенные сегменты */}
                  {ROUTE_NODES.slice(0, connected).map((n, i) => {
                    const a = ROUTE_NODES[i];
                    const b = ROUTE_NODES[i + 1];
                    return (
                      <motion.line
                        key={`seg-${i}`}
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke="url(#rline)"
                        strokeWidth={3}
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                      />
                    );
                  })}

                  {/* Пунктир-подсказка к следующему узлу */}
                  {!done && (
                    <line
                      x1={ROUTE_NODES[connected].x}
                      y1={ROUTE_NODES[connected].y}
                      x2={ROUTE_NODES[target].x}
                      y2={ROUTE_NODES[target].y}
                      stroke="var(--muted)"
                      strokeWidth={1.5}
                      strokeDasharray="2 8"
                      strokeLinecap="round"
                      opacity={0.4}
                    />
                  )}

                  {/* Бегущий сигнал по готовой трассе */}
                  {done && (
                    <motion.circle
                      r={6}
                      fill="var(--primary)"
                      animate={{
                        cx: ROUTE_NODES.map((n) => n.x),
                        cy: ROUTE_NODES.map((n) => n.y),
                      }}
                      transition={{
                        duration: 2.4,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      style={{ filter: "drop-shadow(0 0 6px var(--primary))" }}
                    />
                  )}

                  {/* Узлы */}
                  {ROUTE_NODES.map((n, i) => {
                    const isConnected = i <= connected;
                    const isTarget = i === target && !done;
                    const Icon = n.icon;
                    return (
                      <g
                        key={n.id}
                        onClick={() => handleClick(i)}
                        style={{ cursor: i >= target ? "pointer" : "default" }}
                      >
                        {/* Увеличенная невидимая тач-зона */}
                        <circle
                          cx={n.x}
                          cy={n.y}
                          r={44}
                          fill="transparent"
                          style={{ pointerEvents: "all" }}
                        />
                        {isTarget && (
                          <motion.circle
                            cx={n.x}
                            cy={n.y}
                            r={30}
                            fill="none"
                            stroke="var(--primary)"
                            strokeWidth={2}
                            initial={{ opacity: 0.8, scale: 0.8 }}
                            animate={{
                              opacity: [0.8, 0, 0.8],
                              scale: [0.9, 1.5, 0.9],
                            }}
                            transition={{ duration: 1.6, repeat: Infinity }}
                            style={{ transformOrigin: `${n.x}px ${n.y}px` }}
                          />
                        )}
                        <circle
                          cx={n.x}
                          cy={n.y}
                          r={26}
                          fill="var(--surface)"
                          stroke={
                            isConnected || isTarget
                              ? "var(--primary)"
                              : "var(--line)"
                          }
                          strokeWidth={isConnected || isTarget ? 2.5 : 1.5}
                        />
                        <Icon
                          x={n.x - 12}
                          y={n.y - 12}
                          width={24}
                          height={24}
                          style={{
                            color: isConnected
                              ? "var(--primary)"
                              : "var(--muted)",
                          }}
                        />
                        <text
                          x={n.x}
                          y={n.y + 46}
                          textAnchor="middle"
                          className="font-mono"
                          fill="var(--text)"
                          fontSize={15}
                          fontWeight={600}
                        >
                          {n.label}
                        </text>
                        <text
                          x={n.x}
                          y={n.y + 64}
                          textAnchor="middle"
                          fill="var(--muted)"
                          fontSize={12}
                        >
                          {n.sub}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Подсказка / успех под картой */}
            <div className="mt-3 flex min-h-9 justify-center px-4">
              <AnimatePresence mode="wait">
                {done ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 rounded-full bg-[color-mix(in_srgb,var(--success)_18%,var(--surface))] px-4 py-2 text-center text-sm font-medium text-success"
                  >
                    <CheckCircle2 size={16} className="shrink-0" />
                    Трасса готова · {totalMeters} м · свет дошёл до абонента
                  </motion.div>
                ) : hint ? (
                  <motion.div
                    key="hint"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 rounded-full bg-[color-mix(in_srgb,var(--danger)_16%,var(--surface))] px-4 py-2 text-sm font-medium text-danger"
                  >
                    {hint}
                  </motion.div>
                ) : (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 text-sm text-muted"
                  >
                    <MousePointerClick size={16} className="text-primary" />
                    Кликни по узлу «{ROUTE_NODES[target].label}»
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
