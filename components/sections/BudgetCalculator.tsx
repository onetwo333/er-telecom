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
      <div className="flex items-baseline justify-between">
        <label className="text-sm font-medium">{label}</label>
        <span className="font-mono text-sm text-primary">
          {value} {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="mt-2 w-full accent-[var(--primary)]"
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

  const scaleMax = Math.max(result.total, result.budget) * 1.02;
  const budgetPct = (result.budget / scaleMax) * 100;
  const reservePct = ((result.budget - RESERVE) / scaleMax) * 100;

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

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          {/* Управление */}
          <Reveal>
            <div className="card glow space-y-6 p-6 sm:p-8">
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
                <label className="text-sm font-medium">Длина волны</label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {([1310, 1550] as Wavelength[]).map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setWavelength(w)}
                      className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                        wavelength === w
                          ? "border-primary bg-[color-mix(in_srgb,var(--primary)_14%,transparent)] text-primary"
                          : "border-[var(--line)] text-muted hover:text-text"
                      }`}
                    >
                      {w} нм
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Сплиттер (делитель)</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {SPLITTERS.map((s, i) => (
                    <button
                      key={s.ratio}
                      type="button"
                      onClick={() => setSplitterIdx(i)}
                      className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                        splitterIdx === i
                          ? "border-secondary bg-[color-mix(in_srgb,var(--secondary)_16%,transparent)] text-secondary"
                          : "border-[var(--line)] text-muted hover:text-text"
                      }`}
                    >
                      {s.ratio}
                    </button>
                  ))}
                </div>
              </div>

              <Slider
                label="Сварные соединения"
                value={splices}
                min={0}
                max={24}
                step={1}
                unit="шт"
                onChange={(v) => setSplices(Math.round(v))}
              />
              <Slider
                label="Разъёмные соединения"
                value={connectors}
                min={2}
                max={10}
                step={1}
                unit="шт"
                onChange={(v) => setConnectors(Math.round(v))}
              />

              <div>
                <label className="text-sm font-medium">Класс бюджета GPON</label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {BUDGET_CLASSES.map((b, i) => (
                    <button
                      key={b.name}
                      type="button"
                      onClick={() => setBudgetIdx(i)}
                      className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                        budgetIdx === i
                          ? "border-primary bg-[color-mix(in_srgb,var(--primary)_14%,transparent)] text-primary"
                          : "border-[var(--line)] text-muted hover:text-text"
                      }`}
                    >
                      {b.name} · {b.budget} дБ
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Результат */}
          <Reveal delay={0.1}>
            <div className="card glow flex h-full flex-col p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="eyebrow">
                  <Zap size={14} />
                  Результат
                </span>
                <motion.span
                  key={result.ok ? "ok" : "fail"}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold ${
                    result.ok
                      ? "bg-[color-mix(in_srgb,var(--success)_16%,transparent)] text-success"
                      : "bg-[color-mix(in_srgb,var(--danger)_16%,transparent)] text-danger"
                  }`}
                >
                  {result.ok ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                  {result.ok ? "Бюджет проходит" : "Не проходит"}
                </motion.span>
              </div>

              <div className="mt-6 flex items-end gap-6">
                <div>
                  <div className="font-mono text-5xl font-bold tracking-tight">
                    {round1(result.total)}
                    <span className="text-2xl text-muted"> дБ</span>
                  </div>
                  <div className="mt-1 text-sm text-muted">
                    суммарное затухание из {result.budget} дБ
                  </div>
                </div>
                <div className="pb-1">
                  <div
                    className={`font-mono text-2xl font-semibold ${
                      result.marginWithReserve >= 0 ? "text-success" : "text-danger"
                    }`}
                  >
                    {result.marginWithReserve >= 0 ? "+" : ""}
                    {round1(result.marginWithReserve)} дБ
                  </div>
                  <div className="text-xs text-muted">
                    запас (резерв {RESERVE} дБ)
                  </div>
                </div>
              </div>

              {/* Полоса бюджета */}
              <div className="mt-8">
                <div className="relative h-9 w-full overflow-hidden rounded-lg bg-[var(--surface-2)]">
                  <div className="flex h-full">
                    {result.breakdown.map((b) => (
                      <motion.div
                        key={b.label}
                        className="h-full"
                        animate={{ width: `${(b.value / scaleMax) * 100}%` }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        style={{ background: b.color }}
                        title={`${b.label}: ${round1(b.value)} дБ`}
                      />
                    ))}
                  </div>
                  {/* Порог резерва */}
                  <div
                    className="absolute top-0 h-full border-l border-dashed border-[var(--muted)]"
                    style={{ left: `${reservePct}%` }}
                  />
                  {/* Порог бюджета */}
                  <div
                    className="absolute top-0 h-full border-l-2 border-text"
                    style={{ left: `${budgetPct}%` }}
                  >
                    <span className="absolute -top-0.5 left-1 font-mono text-[10px] text-text">
                      {result.budget} дБ
                    </span>
                  </div>
                </div>

                {/* Легенда */}
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  {result.breakdown.map((b) => (
                    <div key={b.label} className="flex items-center gap-2 text-xs">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ background: b.color }}
                      />
                      <span className="text-muted">{b.label}</span>
                      <span className="font-mono text-text">
                        {round1(b.value)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-auto pt-8 text-sm leading-relaxed text-muted">
                {result.ok ? (
                  <>
                    Сигнал доходит с запасом{" "}
                    <span className="text-success">
                      {round1(result.marginWithReserve)} дБ
                    </span>{" "}
                    сверх эксплуатационного резерва. Трасса рабочая.
                  </>
                ) : (
                  <>
                    Затухание слишком велико: не хватает{" "}
                    <span className="text-danger">
                      {round1(Math.abs(result.marginWithReserve))} дБ
                    </span>
                    . Сократи трассу, убери сварки или возьми сплиттер меньшего
                    деления.
                  </>
                )}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
