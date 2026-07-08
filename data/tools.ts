/** ПО инженера-проектировщика (по частоте в вакансиях, hh.ru 2026). */
export type Tool = { name: string; kind: string };

export const TOOLS: Tool[] = [
  { name: "AutoCAD", kind: "очень часто" },
  { name: "nanoCAD", kind: "очень часто" },
  { name: "MS Visio", kind: "часто" },
  { name: "MS Excel", kind: "часто" },
  { name: "QGIS", kind: "ГИС" },
  { name: "MapInfo", kind: "ГИС" },
  { name: "ZuluGIS", kind: "ГИС сетей" },
  { name: "Google Earth", kind: "спутник" },
  { name: "Гранд-Смета", kind: "сметы" },
];

/** Нормативная база (действующие документы, docs.cntd.ru, 2024–2026). */
export type Norm = {
  code: string;
  title: string;
  about: string;
  url?: string;
};

export const NORMS: Norm[] = [
  {
    code: "ГОСТ Р 21.101-2020",
    title: "СПДС. Основные требования к проектной и рабочей документации",
    about: "Состав, комплектование и оформление томов ПД и РД.",
    url: "https://docs.cntd.ru/document/1200173797",
  },
  {
    code: "ГОСТ Р 21.703-2020",
    title: "Правила выполнения рабочей документации проводных средств связи",
    about: "Условные обозначения, схемы и планы трасс связи.",
    url: "https://docs.cntd.ru/document/566395781",
  },
  {
    code: "СП 134.13330.2022",
    title: "Системы электросвязи зданий и сооружений",
    about: "Нормы проектирования сетей ШПД (FTTB, GPON) внутри объектов.",
    url: "https://docs.cntd.ru/document/1300886564",
  },
  {
    code: "ПП РФ № 87",
    title: "О составе разделов проектной документации",
    about: "Обязательный состав подраздела «Сети связи».",
    url: "https://docs.cntd.ru/document/902087164",
  },
  {
    code: "Приказ Минцифры № 984",
    title: "Требования к проектированию сетей электросвязи",
    about: "Отраслевые требования к разделам ПД для сетей связи.",
    url: "https://docs.cntd.ru/document/727092661",
  },
  {
    code: "Приказ № 47 (2006)",
    title: "Правила применения оптических кабелей, муфт и сплиттеров",
    about: "Технические требования к ВОК, муфтам, кроссам ВОЛС.",
    url: "https://docs.cntd.ru/document/901979373",
  },
  {
    code: "СО 153-34.48.519-2002",
    title: "ВОЛС на воздушных линиях электропередачи 0,4–35 кВ",
    about: "Подвес ОКСН, расчёт стрел провеса и прочности.",
    url: "https://docs.cntd.ru/document/1200036893",
  },
  {
    code: "ПУЭ, 7-е изд.",
    title: "Правила устройства электроустановок",
    about: "Заземление узлов связи, подвес ВОЛС на опорах ЛЭП.",
    url: "https://docs.cntd.ru/document/1200030216",
  },
];

export const DATA_SOURCES = "hh.ru · ТМТ Консалтинг · TAdviser · docs.cntd.ru (2024–2026)";
