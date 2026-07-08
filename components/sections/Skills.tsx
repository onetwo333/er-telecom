"use client";

import { motion } from "framer-motion";
import { RADAR_AXES, HARD_SKILLS, SOFT_SKILLS, type Skill } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const CX = 160;
const CY = 160;
const R = 120;

function polar(i: number, n: number, radius: number) {
  const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n;
  return { x: CX + radius * Math.cos(angle), y: CY + radius * Math.sin(angle) };
}

function SkillRadar() {
  const n = RADAR_AXES.length;
  const rings = [0.25, 0.5, 0.75, 1];
  const dataPoints = RADAR_AXES.map((a, i) =>
    polar(i, n, (a.level / 100) * R)
  );
  const dataStr = dataPoints.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <svg viewBox="0 0 320 320" className="mx-auto w-full max-w-sm">
      {/* Кольца */}
      {rings.map((r, ri) => {
        const pts = RADAR_AXES.map((_, i) => polar(i, n, r * R))
          .map((p) => `${p.x},${p.y}`)
          .join(" ");
        return (
          <polygon
            key={ri}
            points={pts}
            fill="none"
            stroke="var(--line)"
            strokeWidth={1}
          />
        );
      })}

      {/* Оси + подписи */}
      {RADAR_AXES.map((a, i) => {
        const edge = polar(i, n, R);
        const label = polar(i, n, R + 26);
        return (
          <g key={a.name}>
            <line
              x1={CX}
              y1={CY}
              x2={edge.x}
              y2={edge.y}
              stroke="var(--line)"
              strokeWidth={1}
            />
            <text
              x={label.x}
              y={label.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={10}
              fill="var(--muted)"
              className="font-mono"
            >
              {a.name}
            </text>
          </g>
        );
      })}

      {/* Данные */}
      <motion.polygon
        points={dataStr}
        fill="color-mix(in srgb, var(--primary) 22%, transparent)"
        stroke="var(--primary)"
        strokeWidth={2}
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: `${CX}px ${CY}px` }}
      />
      {dataPoints.map((p, i) => (
        <motion.circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={3.5}
          fill="var(--primary)"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 + i * 0.05 }}
        />
      ))}
    </svg>
  );
}

function Bars({ title, skills }: { title: string; skills: Skill[] }) {
  return (
    <div>
      <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
        {title}
      </h3>
      <div className="mt-4 space-y-4">
        {skills.map((s, i) => (
          <div key={s.name}>
            <div className="flex items-baseline justify-between text-sm">
              <span>{s.name}</span>
              <span className="font-mono text-xs text-muted">{s.level}%</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-2)]">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                initial={{ width: 0 }}
                whileInView={{ width: `${s.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: i * 0.08, ease: "easeOut" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Профиль компетенций"
          title={
            <>
              Что должен <span className="text-gradient">уметь</span> инженер
            </>
          }
          subtitle="Профессия на стыке инженерии, САПР и внимательности. Вот из чего складывается компетентность."
        />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="card glow p-6 sm:p-8">
              <SkillRadar />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid gap-8 sm:grid-cols-2">
              <Bars title="Hard skills" skills={HARD_SKILLS} />
              <Bars title="Soft skills" skills={SOFT_SKILLS} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
