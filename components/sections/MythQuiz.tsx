"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, RotateCcw, Trophy, ThumbsUp, HelpCircle } from "lucide-react";
import { MYTHS } from "@/data/myths";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function MythQuiz() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = MYTHS[index];
  const answered = selected !== null;
  const correct = answered && selected === current.isTrue;

  const answer = (choice: boolean) => {
    if (answered) return;
    setSelected(choice);
    if (choice === current.isTrue) setScore((s) => s + 1);
  };

  const next = () => {
    if (index + 1 >= MYTHS.length) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  };

  const restart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <section id="myths" className="band band-line relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          center
          eyebrow="Проверь себя"
          title={
            <>
              Правда или <span className="text-gradient">миф</span>?
            </>
          }
          subtitle="Шесть утверждений о профессии. Угадай, где правда, а где заблуждение."
        />

        <Reveal className="mx-auto mt-12 max-w-2xl">
          <div className="card glow p-6 sm:p-10">
            <AnimatePresence mode="wait">
              {finished ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-6 text-center"
                >
                  <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-[var(--base)]">
                    <Trophy size={30} />
                  </span>
                  <div className="mt-6 font-mono text-5xl font-bold">
                    {score}
                    <span className="text-2xl text-muted">/{MYTHS.length}</span>
                  </div>
                  <p className="mx-auto mt-3 max-w-md text-muted">
                    {score === MYTHS.length
                      ? "Идеально! Ты мыслишь как инженер-проектировщик."
                      : score >= MYTHS.length / 2
                        ? "Хороший результат — база профессии тебе понятна."
                        : "Есть куда расти — но теперь мифов стало меньше."}
                  </p>
                  <button
                    type="button"
                    onClick={restart}
                    className="mt-8 inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
                  >
                    <RotateCcw size={15} />
                    Пройти заново
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Прогресс */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted">
                      Вопрос {index + 1} / {MYTHS.length}
                    </span>
                    <div className="flex gap-1.5">
                      {MYTHS.map((_, i) => (
                        <span
                          key={i}
                          className={`h-1.5 w-1.5 rounded-full ${
                            i === index
                              ? "bg-primary"
                              : i < index
                                ? "bg-[color-mix(in_srgb,var(--primary)_45%,transparent)]"
                                : "bg-[var(--surface-2)]"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex min-h-24 items-center gap-3">
                    <HelpCircle size={22} className="shrink-0 text-primary" />
                    <p className="text-lg font-medium leading-snug sm:text-xl">
                      {current.statement}
                    </p>
                  </div>

                  {/* Кнопки выбора */}
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {[true, false].map((choice) => {
                      const isThis = selected === choice;
                      const showCorrect = answered && choice === current.isTrue;
                      const showWrong = isThis && !correct;
                      return (
                        <button
                          key={String(choice)}
                          type="button"
                          onClick={() => answer(choice)}
                          disabled={answered}
                          className={`rounded-xl border-2 px-4 py-4 text-base font-semibold transition-all ${
                            showCorrect
                              ? "border-success bg-[color-mix(in_srgb,var(--success)_14%,transparent)] text-success"
                              : showWrong
                                ? "border-danger bg-[color-mix(in_srgb,var(--danger)_14%,transparent)] text-danger"
                                : "border-[var(--line)] text-text hover:border-primary hover:bg-[color-mix(in_srgb,var(--primary)_12%,transparent)] hover:text-primary hover:shadow-[0_0_28px_-8px_var(--glow)]"
                          } ${answered && !showCorrect && !showWrong ? "opacity-50" : ""}`}
                        >
                          <span className="inline-flex items-center gap-2">
                            {showCorrect && <Check size={18} />}
                            {showWrong && <X size={18} />}
                            {choice ? "Правда" : "Миф"}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Объяснение */}
                  <AnimatePresence>
                    {answered && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div
                          className={`mt-5 flex items-start gap-2.5 rounded-xl p-4 text-sm leading-relaxed ${
                            correct
                              ? "bg-[color-mix(in_srgb,var(--success)_10%,transparent)]"
                              : "bg-[color-mix(in_srgb,var(--danger)_10%,transparent)]"
                          }`}
                        >
                          {correct ? (
                            <ThumbsUp size={16} className="mt-0.5 shrink-0 text-success" />
                          ) : (
                            <X size={16} className="mt-0.5 shrink-0 text-danger" />
                          )}
                          <span className="text-text/85">{current.explanation}</span>
                        </div>
                        <button
                          type="button"
                          onClick={next}
                          className="mt-5 w-full rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-3 font-semibold text-[var(--base)] transition-transform hover:scale-[1.01]"
                        >
                          {index + 1 >= MYTHS.length ? "Показать результат" : "Далее"}
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
