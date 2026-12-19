"use client";

import { CheckCircle2, Sparkles, ArrowRight } from "lucide-react";
import { useContent } from "./ContentContext";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { cn } from "@/lib/utils";

/**
 * Секция «Стоимость и абонементы» на главной странице.
 * Настраивается в админке (вкладка «Блоки контента»).
 */
export function Pricing() {
  const content = useContent();
  const plans = content.pricingPlans ?? [];
  const note = content.pricingNote ?? "";

  if (plans.length === 0) return null;

  const handleSelectPlan = (title: string, interest?: string) => {
    const comment = `Интересует формат: ${title}`;
    window.dispatchEvent(
      new CustomEvent("sfera-prefill-enrollment", {
        detail: { interest: interest || "", comment },
      })
    );
    const el = document.querySelector("#enrollment");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="pricing" className="section-padding relative overflow-hidden">
      <div
        className="absolute top-1/4 -right-24 w-80 h-80 rounded-full bg-brand-warm/8 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="container-max relative z-10">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-warm-ink mb-2 sm:mb-3">
            Форматы и стоимость
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-foreground text-balance leading-[1.15] max-w-3xl">
            Прозрачные условия без скрытых доплат
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Начните с бесплатного пробного занятия: ребёнок познакомится с педагогом, а мы поможем подобрать удобный формат.
          </p>
        </Reveal>

        <Stagger className="mt-8 sm:mt-10 grid md:grid-cols-3 gap-5 lg:gap-6">
          {plans.map((plan) => {
            const isWarm = plan.accent === "warm";
            return (
              <StaggerItem key={plan.id}>
                <div
                  className={cn(
                    "glass rounded-3xl p-6 sm:p-7 h-full flex flex-col justify-between border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
                    isWarm
                      ? "border-brand-warm/45 ring-1 ring-brand-warm/20"
                      : "border-border/60"
                  )}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <h3 className="font-display font-extrabold text-xl text-foreground leading-snug">
                        {plan.title}
                      </h3>
                      {plan.badge && (
                        <span
                          className={cn(
                            "shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold",
                            isWarm
                              ? "bg-brand-warm/15 text-brand-warm-ink"
                              : "bg-brand-teal/15 text-brand-teal-ink"
                          )}
                        >
                          <Sparkles className="w-3 h-3" aria-hidden="true" />
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                      {plan.subtitle}
                    </p>

                    <div className="pb-5 mb-5 border-b border-border/60">
                      <span
                        className={cn(
                          "font-display font-extrabold text-2xl sm:text-3xl tracking-tight",
                          isWarm ? "text-brand-warm-ink" : "text-foreground"
                        )}
                      >
                        {plan.price}
                      </span>
                      {plan.period && (
                        <span className="ml-2 text-xs sm:text-sm text-muted-foreground">
                          {plan.period}
                        </span>
                      )}
                    </div>

                    <ul className="space-y-2.5 mb-6">
                      {(plan.features ?? []).map((feat, fi) => (
                        <li key={fi} className="flex items-start gap-2.5 text-sm text-foreground/85 leading-snug">
                          <CheckCircle2
                            className={cn(
                              "w-4 h-4 shrink-0 mt-0.5",
                              isWarm ? "text-brand-warm-ink" : "text-brand-teal-ink"
                            )}
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectPlan(plan.title, plan.interest)}
                    className={cn(
                      "w-full h-11 px-5 rounded-xl font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all",
                      isWarm ? "btn-cta" : "btn-outline hover:border-primary"
                    )}
                  >
                    <span>{plan.ctaText || "Выбрать формат"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>

        {note && (
          <Reveal delay={0.15}>
            <p className="mt-6 text-xs sm:text-sm text-muted-foreground text-center max-w-2xl mx-auto">
              {note}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
