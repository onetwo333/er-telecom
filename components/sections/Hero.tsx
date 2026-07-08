"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles, Route } from "lucide-react";
import { NetworkBackground } from "@/components/visuals/NetworkBackground";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { HERO_STATS } from "@/data/stats";

function decimalsFor(v: number) {
  if (Number.isInteger(v)) return 0;
  return v < 1 ? 2 : 1;
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-16"
    >
      {/* Живой фон-сеть */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          maskImage:
            "radial-gradient(120% 90% at 50% 30%, #000 40%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(120% 90% at 50% 30%, #000 40%, transparent 78%)",
        }}
      >
        <NetworkBackground className="h-full w-full" />
      </div>

      {/* Свечение за заголовком */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 transform-gpu rounded-full blur-[100px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--primary) 22%, transparent), transparent 70%)",
        }}
      />

      <div className="container-x relative z-10 py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow mb-6"
        >
          <Sparkles size={14} />
          Профессия · Сети связи · ЭР-Телеком
        </motion.div>

        <h1 className="max-w-4xl text-balance text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="block"
          >
            Проектируй сети,
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="block"
          >
            по которым бежит{" "}
            <span className="text-gradient">свет</span>
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
        >
          Инженер-проектировщик сетей связи превращает пустую карту района в
          оптическую магистраль: трассы ВОЛС, узлы GPON, расчёты до децибела.
          Разберём профессию изнутри — с живыми интерактивами.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <a
            href="#cta"
            className="group glow-primary inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-7 py-3.5 font-semibold text-[var(--base)] transition-transform hover:scale-[1.03]"
          >
            Пройти тест профпригодности
          </a>
          <a
            href="#route"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-7 py-3.5 font-semibold transition-colors hover:border-primary hover:text-primary"
          >
            <Route size={18} />
            Собрать трассу
          </a>
        </motion.div>

        {/* Статистика */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4"
        >
          {HERO_STATS.map((s, i) => (
            <div key={s.label}>
              <div
                className={`font-mono text-2xl font-semibold sm:text-3xl ${
                  i >= 2 ? "text-accent text-glow-accent" : "text-text"
                }`}
              >
                {s.prefix}
                <AnimatedNumber
                  value={s.value}
                  decimals={decimalsFor(s.value)}
                  immediate
                />
                {s.suffix}
              </div>
              <div className="mt-1 text-xs leading-snug text-muted">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Скролл-подсказка */}
      <motion.a
        href="#duties"
        aria-label="Листайте вниз"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="block"
        >
          <ArrowDown size={22} />
        </motion.span>
      </motion.a>
    </section>
  );
}
