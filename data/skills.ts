/**
 * Навыки инженера-проектировщика.
 * Уточнить составом из research/03-vacancy-requirements.md.
 */
export type Skill = { name: string; level: number };

export const RADAR_AXES: Skill[] = [
  { name: "Оптика и ВОЛС", level: 90 },
  { name: "ГОСТ / СПДС", level: 85 },
  { name: "САПР (nanoCAD)", level: 80 },
  { name: "ГИС и карты", level: 70 },
  { name: "Расчёты", level: 78 },
  { name: "Внимательность", level: 95 },
];

export const HARD_SKILLS: Skill[] = [
  { name: "nanoCAD / AutoCAD", level: 90 },
  { name: "Чтение чертежей и схем", level: 85 },
  { name: "Расчёт оптического бюджета", level: 80 },
  { name: "Сметы и спецификации", level: 70 },
  { name: "ГИС (QGIS / MapInfo)", level: 65 },
];

export const SOFT_SKILLS: Skill[] = [
  { name: "Внимательность к деталям", level: 95 },
  { name: "Пространственное мышление", level: 85 },
  { name: "Защита решений и коммуникация", level: 80 },
  { name: "Многозадачность (дедлайны, SLA)", level: 78 },
];
