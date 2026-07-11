"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Waypoints,
  Eye,
  EyeOff,
  ArrowLeft,
  LogIn,
  CheckCircle2,
} from "lucide-react";
import { NetworkBackground } from "@/components/visuals/NetworkBackground";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export default function LoginPage() {
  const [showPw, setShowPw] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (status !== "idle") return;
    setStatus("loading");
    setTimeout(() => setStatus("done"), 1200);
  };

  return (
    <main className="relative flex min-h-[100svh] items-center justify-center overflow-hidden p-5">
      {/* Аврора-градиент */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(-45deg, var(--base), color-mix(in srgb, var(--secondary) 22%, var(--base)), var(--base), color-mix(in srgb, var(--primary) 22%, var(--base)))",
          backgroundSize: "400% 400%",
          animation: "aurora 18s ease infinite",
        }}
      />
      {/* Волны */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -left-1/2 top-0 h-full w-[200%]"
          style={{
            background:
              "linear-gradient(90deg, transparent, color-mix(in srgb, var(--primary) 8%, transparent), transparent)",
            animation: "wave-move 22s linear infinite",
          }}
        />
        <div
          className="absolute -left-1/2 top-0 h-full w-[200%]"
          style={{
            background:
              "linear-gradient(90deg, transparent, color-mix(in srgb, var(--secondary) 7%, transparent), transparent)",
            animation: "wave-move 30s linear infinite reverse",
          }}
        />
      </div>
      {/* Сеть */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          maskImage:
            "radial-gradient(70% 70% at 50% 50%, #000 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(70% 70% at 50% 50%, #000 30%, transparent 75%)",
        }}
      >
        <NetworkBackground className="h-full w-full" />
      </div>

      {/* Верхняя панель */}
      <div className="absolute inset-x-0 top-0 z-20">
        <div className="container-x flex h-16 items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-text"
          >
            <ArrowLeft size={16} />
            На главную
          </Link>
          <ThemeToggle />
        </div>
      </div>

      {/* Карточка */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="card glow overflow-hidden p-8 sm:p-10">
          {/* Шапка */}
          <div className="text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-[var(--base)] shadow-[0_10px_30px_-8px_var(--glow)]">
              <Waypoints size={30} strokeWidth={2.2} />
            </span>
            <h1 className="mt-6 text-2xl font-bold tracking-tight">
              Система проектирования
            </h1>
            <p className="mt-1.5 text-sm text-muted">
              ЭР-Телеком · вход для инженера
            </p>
          </div>

          <AnimatePresence mode="wait">
            {status === "done" ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center"
              >
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[color-mix(in_srgb,var(--success)_18%,transparent)] text-success">
                  <CheckCircle2 size={28} />
                </span>
                <h2 className="mt-5 text-lg font-semibold">Вход выполнен</h2>
                <p className="mx-auto mt-2 max-w-xs text-sm text-muted">
                  Это демо-страница хакатона — реальной авторизации нет.
                </p>
                <Link
                  href="/"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                  Вернуться на лендинг
                </Link>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={submit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-8 space-y-5"
              >
                {/* Email */}
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder=" "
                    className="peer w-full rounded-xl border border-[var(--line)] bg-[var(--surface-2)] px-4 pb-2.5 pt-5 text-sm outline-none transition-colors focus:border-primary"
                  />
                  <label
                    htmlFor="email"
                    className="pointer-events-none absolute left-4 top-4 text-sm text-muted transition-all peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[11px]"
                  >
                    Рабочая почта
                  </label>
                </div>

                {/* Пароль */}
                <div className="relative">
                  <input
                    id="password"
                    type={showPw ? "text" : "password"}
                    required
                    placeholder=" "
                    className="peer w-full rounded-xl border border-[var(--line)] bg-[var(--surface-2)] px-4 pb-2.5 pt-5 pr-12 text-sm outline-none transition-colors focus:border-primary"
                  />
                  <label
                    htmlFor="password"
                    className="pointer-events-none absolute left-4 top-4 text-sm text-muted transition-all peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[11px]"
                  >
                    Пароль
                  </label>
                  <button
                    type="button"
                    aria-label={showPw ? "Скрыть пароль" : "Показать пароль"}
                    onClick={() => setShowPw((s) => !s)}
                    className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-muted transition-colors hover:text-text"
                  >
                    {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="flex cursor-pointer items-center gap-2 text-muted">
                    <input
                      type="checkbox"
                      className="h-4 w-4 accent-[var(--primary)]"
                    />
                    Запомнить меня
                  </label>
                  <a href="#" className="font-medium text-primary hover:underline">
                    Забыли пароль?
                  </a>
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3.5 font-semibold text-[var(--base)] transition-transform hover:scale-[1.01] disabled:opacity-70"
                >
                  {status === "loading" ? (
                    <motion.span
                      className="flex gap-1"
                      aria-label="Загрузка"
                    >
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="h-2 w-2 rounded-full bg-[var(--base)]"
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            delay: i * 0.15,
                          }}
                        />
                      ))}
                    </motion.span>
                  ) : (
                    <>
                      <LogIn size={18} />
                      Войти в систему
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-muted">
                  Нет доступа?{" "}
                  <a
                    href="#"
                    className="font-medium text-text transition-colors hover:text-primary"
                  >
                    Запросить у администратора
                  </a>
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </main>
  );
}
