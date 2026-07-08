import { Waypoints } from "lucide-react";
import { NAV_ITEMS, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] py-12">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 sm:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary text-[var(--base)]">
                <Waypoints size={18} strokeWidth={2.4} />
              </span>
              <span className="text-sm font-semibold">
                {SITE.name} {SITE.role}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Интерактивный гид по профессии. Проект создан для хакатона
              ЭР-Телеком. Данные — демонстрационные, часть цифр носит
              оценочный характер.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm text-muted transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--line)] pt-6 text-xs text-muted sm:flex-row">
          <span>© 2026 · Хакатон ЭР-Телеком</span>
          <span className="font-mono">Next.js · Tailwind · Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
