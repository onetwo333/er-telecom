"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { GRADES, SALARY_SCALE_MAX } from "@/data/career";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Career() {
  return (
    <section id="career" className="band band-line relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Карьера и рост"
          title={
            <>
              Путь от чертежей до{" "}
              <span className="text-gradient">главного инженера</span>
            </>
          }
          subtitle="Профессия с прозрачной вертикалью роста. Вилки — ориентировочные оценки по рынку РФ; уточним точными цифрами."
        />

        <div className="relative mt-14 pl-6 sm:pl-8">
          {/* Вертикальная линия */}
          <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-secondary to-transparent sm:left-2" />

          <div className="space-y-6">
            {GRADES.map((g, i) => (
              <Reveal key={g.level} delay={i * 0.06}>
                <div className="relative">
                  {/* Точка на линии */}
                  <span className="absolute -left-6 top-6 grid h-4 w-4 -translate-x-1/2 place-items-center sm:-left-6">
                    <span className="h-3 w-3 rounded-full bg-primary shadow-[0_0_12px_var(--glow)]" />
                  </span>

                  <div className="card glow p-6 transition-transform hover:-translate-y-0.5 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-muted">
                            {g.level}
                          </span>
                          <span className="rounded-full bg-[color-mix(in_srgb,var(--secondary)_14%,transparent)] px-2.5 py-0.5 font-mono text-[11px] text-secondary">
                            {g.exp}
                          </span>
                        </div>
                        <h3 className="mt-2 text-lg font-semibold tracking-tight sm:text-xl">
                          {g.title}
                        </h3>
                      </div>
                      <div className="text-right">
                        <div className="font-mono text-xl font-bold sm:text-2xl">
                          {g.min}–{g.max}
                          <span className="text-sm font-normal text-muted">
                            {" "}
                            тыс ₽
                          </span>
                        </div>
                        <div className="flex items-center justify-end gap-1 text-xs text-success">
                          <TrendingUp size={12} />в месяц
                        </div>
                      </div>
                    </div>

                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                      {g.note}
                    </p>

                    {/* Полоса вилки */}
                    <div className="relative mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-2)]">
                      <motion.div
                        className="absolute h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                        initial={{ width: 0, left: `${(g.min / SALARY_SCALE_MAX) * 100}%` }}
                        whileInView={{
                          width: `${((g.max - g.min) / SALARY_SCALE_MAX) * 100}%`,
                        }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
