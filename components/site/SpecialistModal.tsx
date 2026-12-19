"use client";

import { useEffect, useCallback, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  GraduationCap,
  Sparkles,
  Phone,
  ChevronLeft,
  ChevronRight,
  Award,
  CheckCircle2,
  CalendarCheck,
  FileCheck2,
  ZoomIn,
} from "lucide-react";
import { type TeacherItem, getTeacherMerits, getTeacherCertificates } from "@/lib/teachers";
import { toTelHref } from "@/lib/utils";
import { useContent } from "./ContentContext";

interface SpecialistModalProps {
  specialists: TeacherItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function SpecialistModal({
  specialists,
  currentIndex,
  onClose,
  onNavigate,
}: SpecialistModalProps) {
  const content = useContent();
  const router = useRouter();
  const [activeCert, setActiveCert] = useState<string | null>(null);
  const isOpen = currentIndex !== null && !!specialists[currentIndex];
  const specialist = isOpen ? specialists[currentIndex] : null;
  const total = specialists.length;

  useEffect(() => {
    setActiveCert(null);
  }, [currentIndex, isOpen]);

  const handlePrev = useCallback(() => {
    if (currentIndex === null || total <= 1) return;
    onNavigate((currentIndex - 1 + total) % total);
  }, [currentIndex, total, onNavigate]);

  const handleNext = useCallback(() => {
    if (currentIndex === null || total <= 1) return;
    onNavigate((currentIndex + 1) % total);
  }, [currentIndex, total, onNavigate]);

  // Управление с клавиатуры: Escape — закрыть, Стрелки — листать
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (activeCert) {
          setActiveCert(null);
        } else {
          onClose();
        }
      } else if (e.key === "ArrowLeft" && !activeCert) {
        handlePrev();
      } else if (e.key === "ArrowRight" && !activeCert) {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeCert, onClose, handlePrev, handleNext]);

  const merits = specialist ? getTeacherMerits(specialist) : [];
  const certificates = specialist ? getTeacherCertificates(specialist) : [];
  const badgeText = specialist?.badge?.trim() || "Специалист студии";
  const hasBio = Boolean(specialist?.bio && specialist.bio.trim().length > 0);

  const handleBookOnline = () => {
    if (!specialist) return;
    const comment = `Запись к специалисту: ${specialist.name}${specialist.role ? ` (${specialist.role})` : ""}`;
    onClose();
    const el = document.querySelector("#enrollment");
    if (el) {
      window.dispatchEvent(new CustomEvent("sfera-prefill-enrollment", { detail: { comment } }));
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      router.push(`/?comment=${encodeURIComponent(comment)}#enrollment`);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && specialist && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={specialist.name}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6"
        >
          {/* Полупрозрачный фон с размытием */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/80 backdrop-blur-md"
          />

          {/* Стрелки переключения специалистов слева/справа от окна на десктопе */}
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Предыдущий специалист"
                className="hidden lg:flex absolute left-4 xl:left-8 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-card/90 hover:bg-card border border-border shadow-xl items-center justify-center text-foreground hover:text-primary transition-all hover:scale-110 active:scale-95"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Следующий специалист"
                className="hidden lg:flex absolute right-4 xl:right-8 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-card/90 hover:bg-card border border-border shadow-xl items-center justify-center text-foreground hover:text-primary transition-all hover:scale-110 active:scale-95"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* Карточка-модалка */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative z-10 w-full max-w-2xl bg-card border border-border/80 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Кнопка закрытия */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть"
              className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-background/80 hover:bg-background border border-border/60 text-foreground flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-sm"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Скроллируемая область контента */}
            <div className="overflow-y-auto p-5 sm:p-7 md:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row gap-5 sm:gap-6 items-start">
                {/* Фотография специалиста (object-top — голова никогда не обрезается!) */}
                <div className="relative w-full sm:w-52 aspect-[4/4.8] sm:aspect-[3/4] shrink-0 rounded-2xl overflow-hidden bg-muted border border-border/60 shadow-sm">
                  {specialist.photo ? (
                    <Image
                      src={specialist.photo}
                      alt={specialist.name}
                      fill
                      priority
                      sizes="(max-width: 640px) 100vw, 220px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-brand-warm/10">
                      <GraduationCap className="w-16 h-16 text-brand-warm-ink/30" />
                    </div>
                  )}
                </div>

                {/* Основная информация */}
                <div className="flex-1 min-w-0">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-warm/15 text-brand-warm-ink mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{badgeText}</span>
                  </div>

                  <h3 className="font-display font-extrabold text-xl sm:text-2xl md:text-3xl text-foreground leading-tight text-balance">
                    {specialist.name}
                  </h3>

                  {specialist.role && (
                    <p className="mt-2 text-sm sm:text-base font-semibold text-primary">
                      {specialist.role}
                    </p>
                  )}

                  {/* Заслуги / тезисы специалиста — отображаются только если заполнены в админке */}
                  {merits.length > 0 && (
                    <div className="mt-4 space-y-2 text-xs sm:text-sm text-foreground/80">
                      {merits.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Заслуги, опыт, образование — отображается ТОЛЬКО если поле заполнено в админке */}
              {hasBio && (
                <div className="rounded-2xl bg-muted/40 border border-border/60 p-4 sm:p-5 space-y-2">
                  <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
                    <Award className="w-4 h-4 text-brand-warm-ink" />
                    <span>Заслуги, опыт и информация</span>
                  </div>
                  <div className="text-xs sm:text-sm text-foreground/90 leading-relaxed whitespace-pre-line">
                    {specialist.bio}
                  </div>
                </div>
              )}

              {/* Дипломы и сертификаты — отображается только если добавлены в админке */}
              {certificates.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
                    <FileCheck2 className="w-4 h-4 text-brand-teal-ink" />
                    <span>Дипломы и сертификаты</span>
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                    {certificates.map((src, ci) => (
                      <button
                        key={ci}
                        type="button"
                        onClick={() => setActiveCert(src)}
                        className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-border/70 bg-muted hover:border-primary/60 transition-colors"
                        aria-label={`Открыть диплом или сертификат ${ci + 1}`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={src}
                          alt={`Сертификат специалиста ${specialist.name} — ${ci + 1}`}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                          <ZoomIn className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Кнопки записи и контакты */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-border/60">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleBookOnline}
                    className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm shadow-md hover:bg-primary/90 transition-all"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    <span>Записаться онлайн</span>
                  </button>
                  <a
                    href={toTelHref(content.siteConfig.phoneHref, content.siteConfig.phone)}
                    className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl border border-border bg-card text-foreground font-semibold text-sm hover:border-primary/50 hover:bg-accent/50 transition-all"
                  >
                    <Phone className="w-4 h-4 text-brand-warm-ink" />
                    <span>Позвонить</span>
                  </a>
                </div>

                {total > 1 && (
                  <div className="flex items-center justify-center gap-2 lg:hidden">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="px-3 py-1.5 rounded-lg border border-border text-xs font-medium hover:bg-accent flex items-center gap-1"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>Назад</span>
                    </button>
                    <span className="text-xs text-muted-foreground">
                      {(currentIndex ?? 0) + 1} из {total}
                    </span>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-3 py-1.5 rounded-lg border border-border text-xs font-medium hover:bg-accent flex items-center gap-1"
                    >
                      <span>Вперёд</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Просмотр диплома/сертификата в полном размере */}
          {activeCert && (
            <div
              className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setActiveCert(null)}
            >
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Закрыть просмотр сертификата"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeCert}
                alt="Диплом или сертификат"
                className="max-w-full max-h-[88vh] rounded-xl shadow-2xl object-contain"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          )}
        </div>
      )}
    </AnimatePresence>
  );
}
