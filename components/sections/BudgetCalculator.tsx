"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle, Zap } from "lucide-react";
import {
  computeBudget,
  SPLITTERS,
  BUDGET_CLASSES,
  RESERVE,
  round1,
  type Wavelength,
} from "@/lib/opticalBudget";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

function Slider({
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <label className="text-sm font-medium text-text">{label}</label>
        <span className="font-mono text-sm font-semibold text-primary">
          {value} <span className="font-normal text-muted">{unit}</span>
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--line)] accent-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}

export function BudgetCalculator() {
  const [distanceKm, setDistanceKm] = useState(3);
  const [wavelength, setWavelength] = useState<Wavelength>(1550);
  const [splitterIdx, setSplitterIdx] = useState(3); // 1:8
  const [splices, setSplices] = useState(6);
  const [connectors, setConnectors] = useState(4);
  const [budgetIdx, setBudgetIdx] = useState(0); // B+

  const result = useMemo(
    () =>
      computeBudget({
        distanceKm,
        wavelength,
        splitterLoss: SPLITTERS[splitterIdx].loss,
        splices,
        connectors,
        budget: BUDGET_CLASSES[budgetIdx].budget,
      }),
    [distanceKm, wavelength, splitterIdx, splices, connectors, budgetIdx]
  );

  const scaleMax = Math.max(result.total, result.budget) * 1.1;
  const budgetPct = Math.min((result.budget / scaleMax) * 100, 100);
  const reservePct = Math.min(((result.budget - RESERVE) / scaleMax) * 100, 100);

  return (
    <section id="calc" className="band band-line relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Интерактив · Расчёт"
          title={
            <>
              Калькулятор{" "}
              <span className="text-gradient">оптического бюджета</span>
            </>
          }
          subtitle="Дойдёт ли свет до абонента? Двигай параметры трассы — и следи, проходит ли сигнал в бюджет приёмника с эксплуатационным запасом."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          {/* Управление */}
          <Reveal>
            <div className="card space-y-8 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
              <Slider
                label="Длина трассы"
                value={distanceKm}
                min={0.1}
                max={20}
                step={0.1}
                unit="км"
                onChange={setDistanceKm}
              />

              <div>
                <label className="mb-3 block text-sm font-medium text-text">
                  Длина волны
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {([1310, 1550] as Wavelength[]).map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setWavelength(w)}
                      className={`rounded-lg border px-4 py-2 text-sm font-medium transition-all ${
                        wavelength === w
                          ? "border-primary bg-[color-mix(in_srgb,var(--primary)_14%,transparent)] text-primary shadow-inner"
                          : "border-[var(--line)] bg-transparent text-muted hover:border-text hover:text-text"
                      }`}
                    >
                      {w} нм
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-3 block text-sm font-medium text-text">
                  Сплиттер (делитель)
                </label>
                <div className="flex flex-wrap gap-2">
                  {SPLITTERS.map((s, i) => (
                    <button
                      key={s.ratio}
                      type="button"
                      onClick={() => setSplitterIdx(i)}
                      className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-all ${
                        splitterIdx === i
                          ? "border-secondary bg-[color-mix(in_srgb,var(--secondary)_16%,transparent)] text-secondary"
                          : "border-[var(--line)] text-muted hover:border-text hover:text-text"
                      }`}
                    >
                      {s.ratio}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <Slider
                  label="Сварки"
                  value={splices}
                  min={0}
                  max={24}
                  step={1}
                  unit="шт"
                  onChange={(v) => setSplices(Math.round(v))}
                />
                <Slider
                  label="Коннекторы"
                  value={connectors}
                  min={2}
                  max={10}
                  step={1}
                  unit="шт"
                  onChange={(v) => setConnectors(Math.round(v))}
                />
              </div>

              <div>
                <label className="mb-3 block text-sm font-medium text-text">
                  Класс бюджета GPON
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {BUDGET_CLASSES.map((b, i) => (
                    <button
                      key={b.name}
                      type="button"
                      onClick={() => setBudgetIdx(i)}
                      className={`rounded-lg border px-4 py-2 text-sm font-medium transition-all ${
                        budgetIdx === i
                          ? "border-primary bg-[color-mix(in_srgb,var(--primary)_14%,transparent)] text-primary shadow-inner"
                          : "border-[var(--line)] bg-transparent text-muted hover:border-text hover:text-text"
                      }`}
                    >
                      {b.name}{" "}
                      <span className="ml-1 text-xs opacity-60">
                        ({b.budget} дБ)
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Результат */}
          <Reveal delay={0.1}>
            <div className="card glow flex h-full flex-col rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-10">
              <div className="flex items-center justify-between border-b border-[var(--line)] pb-5">
                <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
                  <Zap size={14} className="text-primary" />
                  Результат
                </span>
                <motion.div
                  key={result.ok ? "ok" : "fail"}
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                    result.ok
                      ? "border border-[var(--success)]/20 bg-[color-mix(in_srgb,var(--success)_10%,transparent)] text-success"
                      : "border border-[var(--danger)]/20 bg-[color-mix(in_srgb,var(--danger)_10%,transparent)] text-danger"
                  }`}
                >
                  {result.ok ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                  {result.ok ? "Проходит" : "Не проходит"}
                </motion.div>
              </div>

              <div className="mt-8 flex flex-wrap items-end gap-x-10 gap-y-4">
                <div>
                  <div className="mb-1 text-sm font-medium text-muted">
                    Суммарное затухание
                  </div>
                  <div className="font-mono text-5xl font-bold tracking-tight text-text">
                    {round1(result.total)}
                    <span className="ml-1 text-2xl font-normal text-muted">
                      дБ
                    </span>
                  </div>
                </div>
                <div className="pb-1">
                  <div className="mb-1 text-sm font-medium text-muted">
                    Оптический запас
                  </div>
                  <div
                    className={`font-mono text-3xl font-semibold ${
                      result.marginWithReserve >= 0 ? "text-success" : "text-danger"
                    }`}
                  >
                    {result.marginWithReserve >= 0 ? "+" : ""}
                    {round1(result.marginWithReserve)}{" "}
                    <span className="text-lg font-normal text-muted">дБ</span>
                  </div>
                </div>
              </div>

              {/* Шкала бюджета */}
              <div className="relative mb-8 mt-16">
                {/* Сегменты затухания */}
                <div className="relative flex h-6 w-full overflow-hidden rounded-md bg-[var(--line)]/40 shadow-inner">
                  {result.breakdown.map((b) => (
                    <motion.div
                      key={b.label}
                      className="h-full border-r border-[var(--surface)]/20 last:border-0"
                      animate={{ width: `${(b.value / scaleMax) * 100}%` }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      style={{ background: b.color }}
                    />
                  ))}
                </div>

                {/* Маркер бюджета — линия + подпись СВЕРХУ */}
                <div
                  className="pointer-events-none absolute top-0 h-6 border-l-2 border-text transition-all duration-300"
                  style={{ left: `${budgetPct}%` }}
                >
                  <span
                    className={`absolute -top-6 whitespace-nowrap font-mono text-[11px] font-bold text-text ${
                      budgetPct > 88 ? "right-0" : "-translate-x-1/2"
                    }`}
                  >
                    Бюджет {result.budget} дБ
                  </span>
                </div>

                {/* Маркер резерва — линия + подпись СНИЗУ */}
                <div
                  className="pointer-events-none absolute top-0 h-6 border-l border-dashed border-[var(--muted)]/60 transition-all duration-300"
                  style={{ left: `${reservePct}%` }}
                >
                  <span
                    className={`absolute top-7 whitespace-nowrap font-mono text-[10px] text-muted ${
                      reservePct > 88 ? "right-0" : "-translate-x-1/2"
                    }`}
                  >
                    резерв −{RESERVE} дБ
                  </span>
                </div>
              </div>

              {/* Легенда компонентов */}
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
                {result.breakdown.map((b) => (
                  <div key={b.label} className="flex items-center gap-2 text-xs">
                    <span
                      className="h-2.5 w-2.5 rounded-sm"
                      style={{ background: b.color }}
                    />
                    <span className="font-medium text-muted">{b.label}</span>
                    <span className="font-mono text-text opacity-90">
                      {round1(b.value)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-10">
                <p
                  className="border-l-2 py-1 pl-4 text-sm leading-relaxed transition-colors duration-300"
                  style={{
                    borderColor: result.ok ? "var(--success)" : "var(--danger)",
                  }}
                >
                  {result.ok ? (
                    <span className="text-muted">
                      Сигнал доходит с запасом{" "}
                      <strong className="font-mono text-success">
                        {round1(result.marginWithReserve)} дБ
                      </strong>{" "}
                      сверх эксплуатационного резерва. Трасса рабочая.
                    </span>
                  ) : (
                    <span className="text-muted">
                      Затухание слишком велико: не хватает{" "}
                      <strong className="font-mono text-danger">
                        {round1(Math.abs(result.marginWithReserve))} дБ
                      </strong>
                      . Сократи трассу, убери сварки или возьми сплиттер меньшего
                      деления.
                    </span>
                  )}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}