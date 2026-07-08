"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { DUTIES } from "@/data/duties";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Duties() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="duties" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Что делает инженер"
          title={
            <>
              Шесть зон ответственности —{" "}
              <span className="text-gradient">от карты до сигнала</span>
            </>
          }
          subtitle="Профессия соединяет поле, чертёж и точный расчёт. Нажми на карточку, чтобы раскрыть суть."
        />

        <div className="mt-14 grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DUTIES.map((duty, i) => {
            const isActive = active === i;
            const Icon = duty.icon;
            return (
              <Reveal key={duty.title} delay={i * 0.06}>
                <button
                  type="button"
                  onClick={() => setActive(isActive ? null : i)}
                  className={`group card glow flex w-full flex-col p-6 text-left transition-all duration-300 hover:-translate-y-1 ${
                    isActive ? "border-primary/50" : ""
                  }`}
                  style={
                    isActive
                      ? { borderColor: "color-mix(in srgb, var(--primary) 45%, transparent)" }
                      : undefined
                  }
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--primary)_12%,transparent)] text-primary transition-colors group-hover:bg-[color-mix(in_srgb,var(--primary)_20%,transparent)]">
                      <Icon size={22} />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      {duty.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-tight">
                    {duty.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {duty.short}
                  </p>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="mt-4 border-t border-[var(--line)] pt-4 text-sm leading-relaxed text-text/80">
                          {duty.detail}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                    <Plus
                      size={14}
                      className={`transition-transform duration-300 ${
                        isActive ? "rotate-45" : ""
                      }`}
                    />
                    {isActive ? "свернуть" : "подробнее"}
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
