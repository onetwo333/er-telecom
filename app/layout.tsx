import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const jbMono = JetBrains_Mono({
  variable: "--font-jbmono",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Инженер-проектировщик сетей связи — профессия, где рождается интернет",
  description:
    "Профессия инженера-проектировщика сетей связи: проектирование ВОЛС и FTTB/GPON, расчёт оптического бюджета, трассировка, нормативы и карьера. Интерактивный гид.",
  keywords: [
    "инженер-проектировщик",
    "сети связи",
    "ВОЛС",
    "GPON",
    "FTTB",
    "проектирование",
    "оптический бюджет",
    "ЭР-Телеком",
  ],
  authors: [{ name: "ER-Telecom Hackathon" }],
  openGraph: {
    title: "Инженер-проектировщик сетей связи",
    description:
      "Интерактивный гид по профессии: спроектируй трассу, рассчитай оптический бюджет, узнай о карьере.",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ru"
      suppressHydrationWarning
      className={`${inter.variable} ${jbMono.variable}`}
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          themes={["light", "dark"]}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
