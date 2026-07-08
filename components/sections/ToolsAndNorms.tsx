"use client";

import { motion } from "framer-motion";
import { FileCheck2, ExternalLink } from "lucide-react";
import { TOOLS, NORMS, DATA_SOURCES } from "@/data/tools";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ToolsAndNorms() {
  return (
    <section id="tools" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Инструменты и правила"
          title={
            <>
              Чем и по каким{" "}
              <span className="text-gradient">правилам</span> проектируют
            </>
          }
          subtitle="Инженер работает в связке САПР + ГИС и опирается на строгую нормативную базу."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          {/* Инструменты */}
          <Reveal>
            <div className="card glow h-full p-6 sm:p-8">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
                Программное обеспечение
              </h3>
              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {TOOLS.map((t, i) => (
                  <motion.div
                    key={t.name}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04 }}
                    className="flex flex-col gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-3.5 transition-colors hover:border-primary"
                  >
                    <span className="text-[15px] font-semibold tracking-tight">
                      {t.name}
                    </span>
                    <span className="w-fit rounded-full bg-[color-mix(in_srgb,var(--primary)_12%,transparent)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-primary">
                      {t.kind}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Нормативы */}
          <Reveal delay={0.1}>
            <div className="card glow h-full p-6 sm:p-8">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-secondary">
                Нормативная база
              </h3>
              <div className="mt-5 space-y-3">
                {NORMS.map((n, i) => (
                  <motion.div
                    key={n.code}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex gap-3 rounded-xl border border-[var(--line)] p-3.5"
                  >
                    <FileCheck2
                      size={18}
                      className="mt-0.5 shrink-0 text-secondary"
                    />
                    <div className="min-w-0">
                      {n.url ? (
                        <a
                          href={n.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold transition-colors hover:text-secondary"
                        >
                          {n.code}
                          <ExternalLink size={12} className="text-muted" />
                        </a>
                      ) : (
                        <span className="font-mono text-sm font-semibold">
                          {n.code}
                        </span>
                      )}
                      <div className="text-sm">{n.title}</div>
                      <div className="mt-0.5 text-xs text-muted">{n.about}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <p className="mt-5 border-t border-[var(--line)] pt-4 font-mono text-[11px] leading-relaxed text-muted">
                Источники: {DATA_SOURCES}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
