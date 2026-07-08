export const SITE = {
  name: "Инженер-проектировщик",
  role: "сетей связи",
  tagline: "Профессия, где рождается интернет",
} as const;

/** Секции-якоря для навигации и smooth-scroll */
export const NAV_ITEMS = [
  { id: "duties", label: "Профессия" },
  { id: "route", label: "Трасса" },
  { id: "calc", label: "Оптбюджет" },
  { id: "skills", label: "Навыки" },
  { id: "career", label: "Карьера" },
  { id: "myths", label: "Мифы" },
] as const;

export type NavItem = (typeof NAV_ITEMS)[number];
