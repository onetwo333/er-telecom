"use client";

import { motion } from "framer-motion";
import { PROCESS } from "@/data/process";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          center
          eyebrow="Как рождается проект"
          title={
            <>
              Путь проекта — от{" "}
              <span className="text-gradient">поля до сдачи</span>
            </>
          }
          subtitle="Шесть этапов, через которые проходит каждый проект сети связи."
        />

        <div className="relative mt-16">
          {/* Соединительная линия (desktop) */}
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-[var(--line)] to-transparent lg:block" />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
            {PROCESS.map((step, i) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={i * 0.08} className="text-center">
                  <div className="flex flex-col items-center">
                    <div className="relative">
                      <motion.span
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          type: "spring",
                          stiffness: 260,
                          damping: 18,
                          delay: i * 0.08,
                        }}
                        className="grid h-16 w-16 place-items-center rounded-2xl border border-[var(--line)] bg-[var(--surface)] text-primary glow"
                      >
                        <Icon size={26} />
                      </motion.span>
                      <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-2 font-mono text-xs font-bold text-[var(--base)] shadow-[0_4px_14px_-2px_color-mix(in_srgb,var(--accent)_60%,transparent)]">
                        {i + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 font-semibold tracking-tight">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-snug text-muted">
                      {step.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
