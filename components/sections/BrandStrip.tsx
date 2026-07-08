"use client";

import { Waypoints, Cable, Award, CalendarClock } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const FACTS = [
  { icon: Cable, value: "100 000+ км", label: "оптической сети", c: "primary" },
  { icon: Award, value: "2-е место", label: "интернет-провайдер РФ", c: "accent" },
  { icon: CalendarClock, value: "с 2001", label: "года на рынке", c: "secondary" },
];

export function BrandStrip() {
  return (
    <section className="band band-line relative py-16 sm:py-20">
      <div className="container-x">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <div>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-primary to-secondary text-[var(--base)]">
                  <Waypoints size={15} strokeWidth={2.4} />
                </span>
                <span className="text-sm font-semibold tracking-tight">
                  ЭР-Телеком
                </span>
                <span className="font-mono text-xs text-muted">Дом.ру</span>
              </div>
              <h2 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl">
                Профессия, которая строит{" "}
                <span className="text-gradient">связь для страны</span>
              </h2>
              <p className="mt-4 max-w-lg leading-relaxed text-muted">
                Инженеры-проектировщики ЭР-Телеком создают оптические сети в 567
                городах России: FTTB в многоквартирных домах и GPON в частном
                секторе и новостройках. Компания работает с 2001 года (штаб-квартира
                в Перми) — второй по величине интернет-провайдер страны.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {FACTS.map((f) => {
                const Icon = f.icon;
                return (
                  <div
                    key={f.label}
                    className="card glow flex flex-col items-start p-5"
                  >
                    <span
                      className="grid h-10 w-10 place-items-center rounded-xl"
                      style={{
                        color: `var(--${f.c})`,
                        background: `color-mix(in srgb, var(--${f.c}) 12%, transparent)`,
                      }}
                    >
                      <Icon size={20} />
                    </span>
                    <div
                      className="mt-4 font-mono text-2xl font-bold"
                      style={{
                        color: `var(--${f.c})`,
                        textShadow: `0 0 22px color-mix(in srgb, var(--${f.c}) 32%, transparent)`,
                      }}
                    >
                      {f.value}
                    </div>
                    <div className="mt-1 text-sm text-muted">{f.label}</div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
