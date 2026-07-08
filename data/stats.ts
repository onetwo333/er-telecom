/**
 * Крупные цифры для Hero.
 * Источники: TAdviser, ТМТ Консалтинг, ComNews, rb.ru (2023–2026).
 */
export type Stat = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  hint?: string;
};

export const HERO_STATS: Stat[] = [
  { value: 567, suffix: "", label: "городов присутствия", hint: "ЭР-Телеком" },
  { value: 4.5, suffix: " млн", label: "абонентов интернета", hint: "2-й провайдер РФ" },
  { value: 0.22, suffix: " дБ/км", label: "затухание оптики", hint: "1550 нм" },
  { value: 28, suffix: " дБ", label: "бюджет GPON B+", hint: "норматив" },
];
