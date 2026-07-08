"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, Rocket } from "lucide-react";
import { NetworkBackground } from "@/components/visuals/NetworkBackground";
import { Reveal } from "@/components/ui/Reveal";

export function CTA() {
  const [form, setForm] = useState({ name: "", email: "", city: "" });
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <section id="cta" className="relative overflow-hidden py-24 sm:py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          maskImage:
            "radial-gradient(80% 80% at 50% 50%, #000 20%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(80% 80% at 50% 50%, #000 20%, transparent 75%)",
        }}
      >
        <NetworkBackground className="h-full w-full" />
      </div>

      <div className="container-x relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow justify-center">
            <Rocket size={14} />
            Готов начать?
          </span>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-5xl">
            Спроектируй сеть, по которой{" "}
            <span className="text-gradient">город выйдет в интернет</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
            Оставь заявку на тест профпригодности — узнаешь, насколько тебе
            подходит профессия инженера-проектировщика.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-10 max-w-lg">
          <div className="card glow p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center"
                >
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[color-mix(in_srgb,var(--success)_16%,transparent)] text-success">
                    <CheckCircle2 size={28} />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">
                    Заявка принята{form.name ? `, ${form.name}` : ""}!
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    Это демо-форма хакатона — данные никуда не отправляются.
                    В реальном продукте здесь бы стартовал тест.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setForm({ name: "", email: "", city: "" });
                    }}
                    className="mt-6 text-sm font-medium text-primary hover:underline"
                  >
                    Отправить ещё раз
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-4 text-left"
                >
                  {[
                    { k: "name" as const, label: "Как тебя зовут", type: "text", ph: "Иван" },
                    { k: "email" as const, label: "Email", type: "email", ph: "ivan@mail.ru" },
                    { k: "city" as const, label: "Город", type: "text", ph: "Пермь" },
                  ].map((f) => (
                    <div key={f.k}>
                      <label className="text-sm font-medium">{f.label}</label>
                      <input
                        required
                        type={f.type}
                        value={form[f.k]}
                        onChange={set(f.k)}
                        placeholder={f.ph}
                        className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-[var(--surface-2)] px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted focus:border-primary"
                      />
                    </div>
                  ))}
                  <button
                    type="submit"
                    className="glow-primary mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3.5 font-semibold text-[var(--base)] transition-transform hover:scale-[1.01]"
                  >
                    <Send size={17} />
                    Пройти тест профпригодности
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
