"use client";

import { motion } from "framer-motion";
import { RADAR_AXES, HARD_SKILLS, SOFT_SKILLS, type Skill } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const VIEW_W = 380;
const VIEW_H = 380;
const CX = VIEW_W / 2;
const CY = VIEW_H / 2;
const R = 120;

function polar(i: number, n: number, radius: number) {
  const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n;
  return { x: CX + radius * Math.cos(angle), y: CY + radius * Math.sin(angle) };
}

function SkillRadar() {
  const n = RADAR_AXES.length;
  const rings = [0.2, 0.4, 0.6, 0.8, 1];
  const dataPoints = RADAR_AXES.map((a, i) => polar(i, n, (a.level / 100) * R));
  const dataStr = dataPoints.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <svg
      viewBox={`-48 0 ${VIEW_W + 96} ${VIEW_H}`}
      className="mx-auto w-full max-w-md drop-shadow-sm"
    >
      <defs>
        <radialGradient id="radar-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.15} />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="poly-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.4} />
          <stop offset="100%" stopColor="var(--secondary)" stopOpacity={0.1} />
        </linearGradient>
      </defs>

      <circle cx={CX} cy={CY} r={R} fill="url(#radar-glow)" />

      {/* Кольца сетки */}
      {rings.map((r, ri) => {
        const pts = RADAR_AXES.map((_, i) => polar(i, n, r * R))
          .map((p) => `${p.x},${p.y}`)
          .join(" ");
        const isOuter = ri === rings.length - 1;
        return (
          <polygon
            key={ri}
            points={pts}
            fill="none"
            stroke="var(--line)"
            strokeWidth={isOuter ? 1.5 : 1}
            strokeDasharray={isOuter ? "none" : "4 4"}
          />
        );
      })}

      {/* Оси и многострочные подписи */}
      {RADAR_AXES.map((a, i) => {
        const edge = polar(i, n, R);
        const label = polar(i, n, R + 22);

        const isLeft = label.x < CX - 10;
        const isRight = label.x > CX + 10;
        const textAnchor = isLeft ? "end" : isRight ? "start" : "middle";

        const isTop = label.y < CY - 10;
        const isBottom = label.y > CY + 10;
        const baseline = isTop ? "auto" : isBottom ? "hanging" : "middle";

        const words = a.name.split(" ");
        const lines =
          words.length > 2
            ? [words.slice(0, 2).join(" "), words.slice(2).join(" ")]
            : words.length === 2
              ? words
              : [a.name];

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
              textAnchor={textAnchor}
              dominantBaseline={baseline}
              fontSize={12}
              fill="var(--text)"
              className="font-mono font-medium tracking-tight opacity-90"
            >
              {lines.map((line, lineIndex) => (
                <tspan
                  key={lineIndex}
                  x={label.x}
                  dy={lineIndex === 0 ? 0 : "1.2em"}
                >
                  {line}
                </tspan>
              ))}
            </text>
          </g>
        );
      })}

      {/* Полигон данных */}
      <motion.polygon
        points={dataStr}
        fill="url(#poly-grad)"
        stroke="var(--primary)"
        strokeWidth={2}
        strokeLinejoin="round"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: `${CX}px ${CY}px` }}
      />

      {/* Точки данных (узлы) */}
      {dataPoints.map((p, i) => (
        <motion.circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={4.5}
          fill="var(--surface)"
          stroke="var(--primary)"
          strokeWidth={2}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{
            delay: 0.4 + i * 0.05,
            type: "spring",
            stiffness: 300,
            damping: 15,
          }}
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
      <div className="mt-5 space-y-5">
        {skills.map((s, i) => (
          <div key={s.name}>
            <div className="mb-1.5 flex items-baseline justify-between text-sm">
              <span className="font-medium opacity-90">{s.name}</span>
              <span className="font-mono text-xs text-muted">{s.level}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--line)]/50">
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
            <div className="card glow flex justify-center p-6 sm:p-10">
              <SkillRadar />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid gap-10 sm:grid-cols-2">
              <Bars title="Hard skills" skills={HARD_SKILLS} />
              <Bars title="Soft skills" skills={SOFT_SKILLS} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}