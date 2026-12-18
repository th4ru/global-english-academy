"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Check, Sparkle } from "@/components/icons";
import { resources } from "@/lib/content";

const quiz = resources.quiz;

export function LevelCheck() {
  const [answers, setAnswers] = useState<(number | null)[]>(
    Array.from({ length: quiz.questions.length }, () => null),
  );
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = answers.filter((answer) => answer !== null).length;
  const score = useMemo(
    () =>
      answers.reduce<number>(
        (total, answer, index) => (answer === quiz.questions[index].answer ? total + 1 : total),
        0,
      ),
    [answers],
  );
  const band = quiz.bands.find((item) => score >= item.min && score <= item.max) ?? quiz.bands[0];

  function choose(questionIndex: number, optionIndex: number) {
    if (submitted) return;
    setAnswers((current) => {
      const next = [...current];
      next[questionIndex] = optionIndex;
      return next;
    });
  }

  function reset() {
    setAnswers(Array.from({ length: quiz.questions.length }, () => null));
    setSubmitted(false);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem] lg:items-start">
      <div className="card p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold-light text-[#7a5312]">
            <Sparkle className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-[1.6rem] font-medium text-spruce">{quiz.title}</h3>
            <p className="mt-1 max-w-2xl text-[0.84rem] leading-relaxed text-ink-soft">
              {quiz.description}
            </p>
          </div>
        </div>

        <div className="mt-7 grid gap-7">
          {quiz.questions.map((question, questionIndex) => (
            <fieldset key={question.prompt}>
              <legend className="flex gap-2.5 text-[0.95rem] font-bold text-spruce">
                <span className="text-gold">{String(questionIndex + 1).padStart(2, "0")}</span>
                {question.prompt}
              </legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {question.options.map((option, optionIndex) => {
                  const selected = answers[questionIndex] === optionIndex;
                  const isCorrect = question.answer === optionIndex;
                  const showCorrect = submitted && isCorrect;
                  const showWrong = submitted && selected && !isCorrect;
                  return (
                    <label
                      key={option}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-[0.84rem] transition focus-within:ring-2 focus-within:ring-gold/60 ${
                        showCorrect
                          ? "border-moss/50 bg-sage-light text-spruce"
                          : showWrong
                            ? "border-[#b4462f]/40 bg-[#f8e7e2] text-[#8f3521]"
                            : selected
                              ? "border-spruce bg-spruce/5 text-spruce"
                              : "border-spruce/12 bg-paper text-ink-soft hover:border-spruce/30"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`question-${questionIndex}`}
                        value={optionIndex}
                        checked={selected}
                        onChange={() => choose(questionIndex, optionIndex)}
                        disabled={submitted}
                        className="sr-only"
                      />
                      <span
                        className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[0.58rem] font-extrabold ${
                          showCorrect
                            ? "border-moss bg-moss text-paper"
                            : selected
                              ? "border-spruce bg-spruce text-cream"
                              : "border-spruce/20"
                        }`}
                      >
                        {showCorrect ? (
                          <Check className="h-3 w-3" />
                        ) : (
                          String.fromCharCode(65 + optionIndex)
                        )}
                      </span>
                      {option}
                    </label>
                  );
                })}
              </div>
              {submitted ? (
                <p className="mt-2 rounded-lg bg-cream px-3 py-2 text-[0.75rem] leading-relaxed text-ink-soft">
                  <span className="font-bold text-spruce">Why:</span> {question.explanation}
                </p>
              ) : null}
            </fieldset>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-spruce/10 pt-6">
          {!submitted ? (
            <>
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                disabled={answeredCount !== quiz.questions.length}
                className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-45"
              >
                Check my answers
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-[0.75rem] font-semibold text-ink-soft" aria-live="polite">
                {answeredCount} of {quiz.questions.length} answered
              </p>
            </>
          ) : (
            <button type="button" onClick={reset} className="btn btn-outline">
              Try again
            </button>
          )}
        </div>
      </div>

      <aside className="rounded-3xl bg-spruce p-7 text-cream lg:sticky lg:top-28">
        <p className="eyebrow text-cream/55">Your result</p>
        {submitted ? (
          <>
            <p className="mt-4 font-display text-[3rem] leading-none text-gold">
              {score}
              <span className="text-[1.2rem] text-cream/50">/{quiz.questions.length}</span>
            </p>
            <p className="mt-3 font-display text-[1.35rem] text-cream">{band.label}</p>
            <p className="mt-2 text-[0.82rem] leading-relaxed text-cream/65">{band.advice}</p>
          </>
        ) : (
          <>
            <p className="mt-4 font-display text-[1.5rem] leading-tight text-cream">
              An indication, not a label.
            </p>
            <p className="mt-2 text-[0.82rem] leading-relaxed text-cream/65">
              Answer all eight questions to see an indicative level and a suggested next step. A
              placement test gives us the full picture.
            </p>
          </>
        )}

        <div className="mt-6 rounded-2xl border border-cream/12 bg-cream/[0.06] p-4">
          <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-gold">
            Want a real assessment?
          </p>
          <p className="mt-2 text-[0.8rem] leading-relaxed text-cream/60">
            Book a free 20-minute placement test with a teacher — in person or online.
          </p>
          <Link href="/fees#register" className="btn btn-gold btn-sm mt-4 w-full">
            Book a placement test
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </aside>
    </div>
  );
}
