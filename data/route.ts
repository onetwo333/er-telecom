import {
  Server,
  Warehouse,
  GitCommitHorizontal,
  Split,
  Home,
  type LucideIcon,
} from "lucide-react";

export type RouteNode = {
  id: string;
  label: string;
  sub: string;
  icon: LucideIcon;
  x: number;
  y: number;
};

/** viewBox 1000 x 560. Порядок = порядок подключения оптической трассы. */
export const ROUTE_NODES: RouteNode[] = [
  { id: "ols", label: "АТС / OLT", sub: "станция", icon: Server, x: 95, y: 300 },
  { id: "ors", label: "ОРШ", sub: "оптич. шкаф", icon: Warehouse, x: 320, y: 130 },
  { id: "mufta", label: "Муфта", sub: "сварка", icon: GitCommitHorizontal, x: 520, y: 400 },
  { id: "split", label: "Сплиттер 1:8", sub: "делитель", icon: Split, x: 735, y: 210 },
  { id: "home", label: "Дом", sub: "абонент ONT", icon: Home, x: 915, y: 430 },
];

/** Метров реального маршрута на единицу viewBox */
export const METERS_PER_UNIT = 0.85;
