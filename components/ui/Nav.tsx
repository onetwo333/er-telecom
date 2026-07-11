"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { Menu, X, Waypoints } from "lucide-react";
import { NAV_ITEMS, SITE } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

export function Nav() {
  const { scrollYProgress, scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  // Начальное состояние (useMotionValueEvent срабатывает только на изменение)
  useEffect(() => {
    setScrolled(window.scrollY > 16);
  }, []);

  // Переиспользуем scroll-трекер Framer вместо отдельного window-слушателя
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 16);
    // В самом верху страницы (в hero) ни один пункт не должен быть активным
    if (latest < window.innerHeight * 0.5) setActive("");
  });

  // Scroll-spy: подсветка активной секции
  useEffect(() => {
    const ids = NAV_ITEMS.map((i) => i.id);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--base)_85%,transparent)] backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="container-x flex h-16 items-center justify-between gap-4">
          <a href="#top" className="group flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary text-[var(--base)] shadow-[0_6px_20px_-6px_var(--glow)]">
              <Waypoints size={18} strokeWidth={2.4} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-sm font-semibold tracking-tight">
                {SITE.name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                {SITE.role}
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active === item.id
                    ? "text-text"
                    : "text-muted hover:text-text"
                }`}
              >
                {active === item.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-lg bg-[color-mix(in_srgb,var(--primary)_12%,transparent)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="hidden text-sm font-medium text-muted transition-colors hover:text-primary md:inline-flex"
            >
              Войти
            </Link>
            <ThemeToggle />
            <a
              href="#cta"
              className="glow-primary hidden rounded-full bg-gradient-to-r from-primary to-secondary px-4 py-2 text-sm font-semibold text-[var(--base)] transition-transform hover:scale-[1.03] sm:inline-flex"
            >
              Пройти тест
            </a>
            <button
              type="button"
              aria-label="Меню"
              onClick={() => setOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] lg:hidden"
            >
              <Menu size={18} />
            </button>
          </div>
        </nav>

        {/* Индикатор прогресса скролла */}
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="h-0.5 origin-left bg-gradient-to-r from-primary via-secondary to-accent"
        />
      </header>

      {/* Мобильное меню */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[color-mix(in_srgb,var(--base)_92%,transparent)] backdrop-blur-xl lg:hidden"
          >
            <div className="container-x flex h-16 items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                Навигация
              </span>
              <button
                type="button"
                aria-label="Закрыть"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)]"
              >
                <X size={18} />
              </button>
            </div>
            <div className="container-x flex flex-col gap-1 pt-6">
              {NAV_ITEMS.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="border-b border-[var(--line)] py-4 text-2xl font-semibold tracking-tight"
                >
                  {item.label}
                </motion.a>
              ))}
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="border-b border-[var(--line)] py-4 text-2xl font-semibold tracking-tight"
              >
                Войти
              </Link>
              <a
                href="#cta"
                onClick={() => setOpen(false)}
                className="mt-6 rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-3 text-center font-semibold text-[var(--base)]"
              >
                Пройти тест профпригодности
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
