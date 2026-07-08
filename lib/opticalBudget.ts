/**
 * Расчёт оптического бюджета PON/ВОЛС.
 * Значения затуханий — типовые инженерные (ITU-T G.652, практика GPON).
 */

export type Wavelength = 1310 | 1550;

export const ATTENUATION: Record<Wavelength, number> = {
  1310: 0.35, // дБ/км
  1550: 0.22, // дБ/км
};

export const SPLICE_LOSS = 0.1; // дБ на сварное соединение
export const CONNECTOR_LOSS = 0.5; // дБ на разъёмное соединение

/** Вносимое затухание оптического сплиттера, дБ */
export const SPLITTERS = [
  { ratio: "нет", loss: 0 },
  { ratio: "1:2", loss: 3.6 },
  { ratio: "1:4", loss: 7.2 },
  { ratio: "1:8", loss: 10.5 },
  { ratio: "1:16", loss: 13.5 },
  { ratio: "1:32", loss: 17.5 },
  { ratio: "1:64", loss: 21.5 },
] as const;

/** Бюджеты приёмопередатчиков GPON по классам ONU/OLT */
export const BUDGET_CLASSES = [
  { name: "Class B+", budget: 28 },
  { name: "Class C+", budget: 32 },
] as const;

export const RESERVE = 3; // эксплуатационный запас, дБ

export type BudgetInput = {
  distanceKm: number;
  wavelength: Wavelength;
  splitterLoss: number;
  splices: number;
  connectors: number;
  budget: number;
};

export type BudgetBreakdownItem = {
  label: string;
  value: number;
  color: string;
};

export type BudgetResult = {
  fiber: number;
  splices: number;
  connectors: number;
  splitter: number;
  total: number;
  budget: number;
  margin: number; // запас относительно бюджета (без резерва)
  marginWithReserve: number; // запас с учётом эксплуатационного резерва
  ok: boolean;
  breakdown: BudgetBreakdownItem[];
};

export function computeBudget(input: BudgetInput): BudgetResult {
  const fiber = input.distanceKm * ATTENUATION[input.wavelength];
  const splices = input.splices * SPLICE_LOSS;
  const connectors = input.connectors * CONNECTOR_LOSS;
  const splitter = input.splitterLoss;

  const total = fiber + splices + connectors + splitter;
  const margin = input.budget - total;
  const marginWithReserve = margin - RESERVE;

  return {
    fiber,
    splices,
    connectors,
    splitter,
    total,
    budget: input.budget,
    margin,
    marginWithReserve,
    ok: marginWithReserve >= 0,
    breakdown: [
      { label: "Волокно", value: fiber, color: "var(--primary)" },
      { label: "Сплиттер", value: splitter, color: "var(--secondary)" },
      { label: "Сварки", value: splices, color: "var(--accent)" },
      { label: "Коннекторы", value: connectors, color: "#a855f7" },
    ],
  };
}

export const round1 = (n: number) => Math.round(n * 10) / 10;
