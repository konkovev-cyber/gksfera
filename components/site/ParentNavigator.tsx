"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Compass, ArrowRight, ArrowLeft, RotateCcw, Sparkles, CheckCircle2 } from "lucide-react";
import { useContent } from "./ContentContext";
import { Reveal } from "./Reveal";
import { cn, slugify } from "@/lib/utils";
import type { Program } from "@/data/site";

type AgeChoice = { id: string; label: string; ageValue: string; keywords: string[] };
type GoalChoice = { id: string; label: string; keywords: string[]; interest: string };

const AGE_OPTIONS: AgeChoice[] = [
  { id: "5-6", label: "5–6 лет (дошкольник)", ageValue: "5–6 лет", keywords: ["подготовк", "школ", "чистопис", "декор", "театр"] },
  { id: "7-10", label: "7–10 лет (1–4 класс)", ageValue: "7–10 лет", keywords: ["начальн", "английск", "чистопис", "нейро", "театр", "ритор", "декор"] },
  { id: "11-15", label: "11–15 лет (5–9 класс)", ageValue: "11–15 лет", keywords: ["средн", "английск", "ритор", "театр", "психолог", "декор"] },
];

const GOAL_OPTIONS: GoalChoice[] = [
  { id: "school-prep", label: "Подготовиться к 1 классу", keywords: ["подготовк", "чтен", "счёт", "чистопис"], interest: "Подготовка к школе" },
  { id: "homework", label: "Помощь с уроками и оценками", keywords: ["начальн", "средн", "школьн", "матем", "русск"], interest: "Помощь школьникам (1–9 класс)" },
  { id: "english", label: "Английский язык", keywords: ["английск", "english"], interest: "Английский язык" },
  { id: "focus", label: "Почерк, внимание и память", keywords: ["чистопис", "нейро", "каллиграф"], interest: "Чистописание / каллиграфия" },
  { id: "creative", label: "Речь, уверенность, театр и творчество", keywords: ["театр", "ритор", "декор", "творч", "психолог"], interest: "Театральное направление" },
  { id: "consult", label: "Пока не знаю — нужен совет педагога", keywords: [], interest: "Нужна консультация / не определились" },
];

function matchPrograms(programs: Program[], age: AgeChoice | null, goal: GoalChoice | null): Program[] {
  if (!programs.length) return [];
  const scored = programs.map((p) => {
    const hay = `${p.title} ${p.description} ${p.ageRange}`.toLowerCase();
    let score = 0;
    if (goal && goal.keywords.length > 0) {
      for (const kw of goal.keywords) {
        if (hay.includes(kw)) score += 4;
      }
    }
    if (age) {
      for (const kw of age.keywords) {
        if (hay.includes(kw)) score += 1;
      }
    }
    if (p.featured) score += 0.5;
    return { p, score };
  });
  scored.sort((a, b) => b.score - a.score);
  const top = scored.filter((s) => s.score > 0).slice(0, 3).map((s) => s.p);
  return top.length > 0 ? top : programs.slice(0, 3);
}

export function ParentNavigator() {
  const content = useContent();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [age, setAge] = useState<AgeChoice | null>(null);
  const [goal, setGoal] = useState<GoalChoice | null>(null);

  const recommended = useMemo(
    () => matchPrograms(content.programs ?? [], age, goal),
    [content.programs, age, goal]
  );

  const goEnroll = (programTitle?: string) => {
    const commentParts = [
      "Подобрано через мини-квиз на сайте",
      age ? `возраст: ${age.label}` : "",
      goal ? `задача: ${goal.label}` : "",
      programTitle ? `интересует: ${programTitle}` : "",
    ].filter(Boolean);
    window.dispatchEvent(
      new CustomEvent("sfera-prefill-enrollment", {
        detail: {
          interest: programTitle || goal?.interest || "",
          childAge: age?.ageValue || "",
          comment: commentParts.join("; "),
        },
      })
    );
    const el = document.querySelector("#enrollment");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const reset = () => {
    setStep(1);
    setAge(null);
    setGoal(null);
  };

  return (
    <section id="quiz" className="section-padding relative overflow-hidden">
      <div
        className="absolute top-1/3 right-0 w-72 h-72 rounded-full bg-brand-teal/5 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="container-max relative z-10">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-teal/10 border border-brand-teal/20 text-brand-teal-ink text-sm font-semibold mb-5">
              <Compass className="w-4 h-4" />
              Быстрый подбор за 30 секунд
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-foreground text-balance leading-[1.15]">
              Не знаете, с чего начать?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              Ответьте на 2 коротких вопроса — подскажем подходящие направления для вашего ребёнка.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 sm:mt-10 max-w-3xl mx-auto glass rounded-3xl p-5 sm:p-8 border border-border/60 shadow-lg">
            {/* Прогресс-бар квиза */}
            <div className="flex items-center justify-between gap-4 mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-warm-ink">
                {step === 1 && "Шаг 1 из 2 · Возраст ребёнка"}
                {step === 2 && "Шаг 2 из 2 · Главная задача"}
                {step === 3 && "Готово · Рекомендации для вас"}
              </span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3].map((s) => (
                  <span
                    key={s}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      step >= s ? "w-7 bg-primary" : "w-3 bg-border"
                    )}
                  />
                ))}
              </div>
            </div>

            {step === 1 && (
              <div className="grid sm:grid-cols-3 gap-3">
                {AGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setAge(opt);
                      setStep(2);
                    }}
                    className={cn(
                      "p-4 sm:p-5 rounded-2xl border text-left transition-all hover:border-primary hover:bg-brand-warm/5 group",
                      age?.id === opt.id ? "border-primary bg-brand-warm/10" : "border-border/70 bg-card/60"
                    )}
                  >
                    <p className="font-display font-bold text-base text-foreground group-hover:text-primary transition-colors">
                      {opt.label}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground group-hover:text-primary">
                      Выбрать <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                ))}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-3">
                  {GOAL_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setGoal(opt);
                        setStep(3);
                      }}
                      className={cn(
                        "p-4 rounded-2xl border text-left transition-all hover:border-primary hover:bg-brand-warm/5 group flex items-center justify-between gap-2",
                        goal?.id === opt.id ? "border-primary bg-brand-warm/10" : "border-border/70 bg-card/60"
                      )}
                    >
                      <span className="font-medium text-sm sm:text-base text-foreground group-hover:text-primary transition-colors">
                        {opt.label}
                      </span>
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0" />
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Назад к возрасту
                </button>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground bg-muted/40 rounded-xl px-3.5 py-2.5">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal-ink" />
                    Подобрано для: <strong className="text-foreground">{age?.label}</strong> · <strong className="text-foreground">{goal?.label}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Пройти заново
                  </button>
                </div>

                <div className="grid sm:grid-cols-3 gap-3.5">
                  {recommended.map((prog) => (
                    <div
                      key={prog.id}
                      className="rounded-2xl border border-border/70 bg-card/80 p-4 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <span className="inline-block text-[11px] font-semibold text-brand-teal-ink bg-brand-teal/10 px-2.5 py-0.5 rounded-full mb-2">
                          {prog.ageRange}
                        </span>
                        <h3 className="font-display font-bold text-base text-foreground leading-snug">
                          {prog.title}
                        </h3>
                        <p className="mt-1.5 text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                          {prog.description}
                        </p>
                      </div>
                      <div className="flex flex-col gap-2 pt-2 border-t border-border/50">
                        <button
                          type="button"
                          onClick={() => goEnroll(prog.title)}
                          className="w-full h-9 px-3 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors inline-flex items-center justify-center gap-1.5"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          Записаться на пробное
                        </button>
                        <Link
                          href={`/programs/${slugify(prog.title)}`}
                          className="w-full text-center text-xs font-medium text-muted-foreground hover:text-primary transition-colors py-1"
                        >
                          Подробнее о программе →
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
