import {
  Binoculars,
  Spline,
  Calculator,
  FileStack,
  Stamp,
  HardHat,
  type LucideIcon,
} from "lucide-react";

export type ProcessStep = {
  icon: LucideIcon;
  title: string;
  desc: string;
};

export const PROCESS: ProcessStep[] = [
  { icon: Binoculars, title: "Изыскания", desc: "Обследование района и существующей инфраструктуры." },
  { icon: Spline, title: "Трассировка", desc: "Выбор оптимального маршрута ВОЛС по карте." },
  { icon: Calculator, title: "Расчёты", desc: "Оптический бюджет, объёмы, спецификации." },
  { icon: FileStack, title: "Документация", desc: "Рабочая документация по ГОСТ (СПДС)." },
  { icon: Stamp, title: "Согласование", desc: "Защита проекта и получение разрешений." },
  { icon: HardHat, title: "Авторский надзор", desc: "Контроль соответствия при строительстве." },
];
