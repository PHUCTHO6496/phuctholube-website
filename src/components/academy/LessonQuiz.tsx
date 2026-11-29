"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { completeLesson } from "@/lib/actions/academy";
import type { QuizQuestion } from "@/content/academy";

/** Quiz at the end of a lesson; finishing it (or "mark as done") records progress. */
export function LessonQuiz({
  courseSlug,
  lessonSlug,
  quiz,
  alreadyDone,
}: {
  courseSlug: string;
  lessonSlug: string;
  quiz: QuizQuestion[];
  alreadyDone: boolean;
}) {
  const t = useTranslations("academy.lesson");
  const [answers, setAnswers] = useState<(number | null)[]>(() => quiz.map(() => null));
  const [submitted, setSubmitted] = useState(false);
  const [missing, setMissing] = useState(false);
  const [done, setDone] = useState(alreadyDone);
  const [pending, startTransition] = useTransition();

  const correct = answers.filter((a, i) => a === quiz[i].answer).length;

  const record = (score: number | null) =>
    startTransition(async () => {
      const result = await completeLesson(courseSlug, lessonSlug, score);
      if (result.saved) setDone(true);
    });

  if (quiz.length === 0) {
    return done ? (
      <p className="text-sm font-semibold text-emerald-700">{t("doneSaved")}</p>
    ) : (
      <button
        type="button"
        disabled={pending}
        onClick={() => record(null)}
        className="rounded-md bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
      >
        {t("markDone")}
      </button>
    );
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-slate-50 p-5">
      <h2 className="text-lg font-bold text-slate-900">{t("quizTitle")}</h2>
      <ol className="mt-4 space-y-5">
        {quiz.map((q, i) => (
          <li key={q.question}>
            <p id={`${lessonSlug}-q${i}`} className="text-sm font-semibold text-slate-900">
              {i + 1}. {q.question}
            </p>
            <div role="radiogroup" aria-labelledby={`${lessonSlug}-q${i}`} className="mt-2 space-y-1.5">
              {q.options.map((option, j) => {
                const chosen = answers[i] === j;
                const right = submitted && j === q.answer;
                const wrongChoice = submitted && chosen && j !== q.answer;
                return (
                  <label
                    key={option}
                    className={cn(
                      "flex cursor-pointer items-start gap-2 rounded-md border bg-white px-3 py-2 text-sm",
                      right ? "border-emerald-500 bg-emerald-50" : wrongChoice ? "border-red-400 bg-red-50" : "border-slate-200",
                      submitted && "cursor-default"
                    )}
                  >
                    <input
                      type="radio"
                      name={`q${i}`}
                      checked={chosen}
                      disabled={submitted}
                      onChange={() => setAnswers((a) => a.map((v, k) => (k === i ? j : v)))}
                      className="mt-1"
                    />
                    <span>{option}</span>
                  </label>
                );
              })}
            </div>
            {submitted && (
              <p className={cn("mt-2 flex items-start gap-1.5 text-xs", answers[i] === q.answer ? "text-emerald-700" : "text-red-700")}>
                {answers[i] === q.answer ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <XCircle className="h-4 w-4 shrink-0" />}
                <span>
                  <strong>{answers[i] === q.answer ? t("correct") : t("wrong")}.</strong> {q.explanation}
                </span>
              </p>
            )}
          </li>
        ))}
      </ol>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {!submitted ? (
          <button
            type="button"
            onClick={() => {
              if (answers.some((a) => a === null)) return setMissing(true);
              setMissing(false);
              setSubmitted(true);
              record(Math.round((answers.filter((a, i) => a === quiz[i].answer).length / quiz.length) * 100));
            }}
            className="rounded-md bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            {t("submitQuiz")}
          </button>
        ) : (
          <>
            <p className="text-sm font-semibold text-slate-900">{t("score", { correct, total: quiz.length })}</p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setAnswers(quiz.map(() => null));
              }}
              className="text-sm font-semibold text-blue-900 hover:text-amber-600"
            >
              {t("retry")}
            </button>
          </>
        )}
        {missing && <p className="text-xs text-red-600">{t("chooseAll")}</p>}
        {done && <p className="text-xs font-semibold text-emerald-700">{t("doneSaved")}</p>}
      </div>
    </section>
  );
}
