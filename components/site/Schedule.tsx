"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Printer, ImageDown, CalendarDays, Share2, CalendarCheck } from "lucide-react";
import type { ScheduleGroup, ScheduleLesson } from "@/data/site";
import { SharePopup } from "./SharePopup";
import { cn } from "@/lib/utils";

function LessonRow({ lesson }: { lesson: ScheduleLesson }) {
  return (
    <li className="flex items-baseline gap-3 py-1.5 border-b border-border/40 last:border-0">
      <span
        className="shrink-0 tabular-nums text-sm font-bold text-brand-warm-ink min-w-[52px]"
        title={lesson.end ? `${lesson.time} — до ${lesson.end}` : lesson.time}
      >
        {lesson.time}
      </span>
      <span className="text-sm text-foreground leading-snug">{lesson.subject}</span>
    </li>
  );
}

/**
 * Время окончания уроков дня: берётся из последнего урока с указанным «до».
 * Показывается отдельной строкой и жирным — чтобы родители знали, во сколько
 * забирать ребёнка.
 */
function PickupLine({ time }: { time?: string }) {
  if (!time) return null;
  return (
    <p className="mt-2 pt-2 border-t border-primary/25 flex items-baseline justify-between gap-2">
      <span className="text-xs uppercase tracking-wide text-muted-foreground">
        Окончание уроков
      </span>
      <span className="font-display font-extrabold text-base tabular-nums text-foreground">
        {time}
      </span>
    </p>
  );
}

function GroupCard({ group, selectedDay }: { group: ScheduleGroup; selectedDay: string }) {
  const days = (group.days ?? []).filter((d) => !selectedDay || d.day === selectedDay);
  const enrollHref = `/?comment=${encodeURIComponent(
    `Запись в группу: ${group.title}${group.note ? ` (${group.note})` : ""}`
  )}#enrollment`;
  return (
    <section className="glass rounded-3xl p-5 sm:p-8 ">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="font-display font-extrabold text-xl sm:text-2xl text-foreground">
            {group.title}
          </h2>
          {group.note && (
            <p className="text-sm text-muted-foreground mt-0.5">{group.note}</p>
          )}
        </div>
        <Link
          href={enrollHref}
          className="print:hidden inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-brand-warm/12 text-brand-warm-ink border border-brand-warm/25 text-xs font-semibold hover:bg-brand-warm/20 transition-colors"
        >
          <CalendarCheck className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Записаться в группу</span>
        </Link>
      </div>

      {days.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          {selectedDay ? `В день «${selectedDay}» занятий у этой группы нет.` : "Уроки ещё не добавлены."}
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {days.map((d, di) => {
            const pickup = [...d.lessons].reverse().find((l) => l.end)?.end;
            return (
              <div key={di} className="rounded-2xl border border-border/50 bg-background/60 p-4">
                <div className="flex items-center gap-1.5 mb-2 pb-2 border-b-2 border-primary/30">
                  <CalendarDays className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span className="font-display font-bold text-sm text-foreground">{d.day}</span>
                </div>
                {d.lessons.length === 0 ? (
                  <p className="text-xs text-muted-foreground">Выходной</p>
                ) : (
                  <>
                    <ul>
                      {d.lessons.map((l, li) => (
                        <LessonRow key={li} lesson={l} />
                      ))}
                    </ul>
                    <PickupLine time={pickup} />
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}

      {group.image && (
        <div className="mt-6 print:hidden">
          <a
            href={group.image}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-2xl border border-border/60 overflow-hidden bg-background hover:border-primary/60 transition-colors"
            title="Открыть картинку-расписание в полном размере (можно скачать и распечатать)"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={group.image}
              alt={`Расписание — ${group.title}`}
              className="w-full h-auto"
              loading="lazy"
              decoding="async"
            />
          </a>
          <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
            <ImageDown className="w-3.5 h-3.5" />
            <span>Картинка для печати — нажмите, чтобы открыть в новой вкладке и распечатать.</span>
          </div>
        </div>
      )}
    </section>
  );
}

const DAY_ORDER = [
  "понедельник", "вторник", "среда", "четверг", "пятница", "суббота", "воскресенье",
];

export function Schedule({ groups }: { groups: ScheduleGroup[] }) {
  const [selectedGroup, setSelectedGroup] = useState<string>("");
  const [selectedDay, setSelectedDay] = useState<string>("");
  const [shareOpen, setShareOpen] = useState(false);

  const allDays = useMemo(() => {
    const set = new Set<string>();
    for (const g of groups) {
      for (const d of g.days ?? []) {
        if (d.day?.trim()) set.add(d.day.trim());
      }
    }
    return Array.from(set).sort((a, b) => {
      const ia = DAY_ORDER.indexOf(a.toLowerCase());
      const ib = DAY_ORDER.indexOf(b.toLowerCase());
      if (ia === -1 && ib === -1) return a.localeCompare(b, "ru");
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });
  }, [groups]);

  const visibleGroups = useMemo(
    () => (selectedGroup ? groups.filter((g) => g.id === selectedGroup) : groups),
    [groups, selectedGroup]
  );

  const shareUrl = typeof window !== "undefined" ? window.location.href : "https://gksfera.vercel.app/raspisanie";

  return (
    <>
      <div className="flex flex-wrap items-center gap-3 print:hidden relative">
        <button
          type="button"
          onClick={() => window.print()}
          title="Печатная форма расписания — один лист A4"
          className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
        >
          <Printer className="w-4 h-4" /> Распечатать
        </button>
        <div className="relative">
          <button
            type="button"
            onClick={() => setShareOpen((v) => !v)}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-full border border-border bg-card text-foreground text-sm font-medium hover:border-primary/50 hover:text-primary transition-colors"
          >
            <Share2 className="w-4 h-4" /> Поделиться
          </button>
          {shareOpen && (
            <SharePopup
              url={shareUrl}
              title="Расписание занятий — студия «Сфера»"
              onClose={() => setShareOpen(false)}
              className="absolute left-0 top-full mt-2"
            />
          )}
        </div>
        {groups.some((g) => !!g.image) && (
          <span className="text-xs text-muted-foreground">
            Если нужно — под таблицей есть картинка-расписание для печати.
          </span>
        )}
      </div>

      {/* Фильтры по группам и дням недели */}
      {(groups.length > 1 || allDays.length > 1) && (
        <div className="mt-5 space-y-2.5 print:hidden">
          {groups.length > 1 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
              <button
                type="button"
                onClick={() => setSelectedGroup("")}
                className={cn(
                  "h-8 px-3.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors border",
                  selectedGroup === ""
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border/70 text-foreground/75 hover:text-foreground"
                )}
              >
                Все группы
              </button>
              {groups.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelectedGroup(g.id)}
                  className={cn(
                    "h-8 px-3.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors border",
                    selectedGroup === g.id
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card border-border/70 text-foreground/75 hover:text-foreground"
                  )}
                >
                  {g.title}
                </button>
              ))}
            </div>
          )}

          {allDays.length > 1 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
              <button
                type="button"
                onClick={() => setSelectedDay("")}
                className={cn(
                  "h-8 px-3 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors border",
                  selectedDay === ""
                    ? "bg-brand-teal text-white border-brand-teal"
                    : "bg-card border-border/60 text-muted-foreground hover:text-foreground"
                )}
              >
                Все дни
              </button>
              {allDays.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={cn(
                    "h-8 px-3 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors border",
                    selectedDay === day
                      ? "bg-brand-teal text-white border-brand-teal"
                      : "bg-card border-border/60 text-muted-foreground hover:text-foreground"
                  )}
                >
                  {day}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Печатная форма живёт не здесь: на бумаге — SchedulePrint, весь этот
          экранный блок скрыт print:hidden. */}

      <div className={cn("mt-6 space-y-6")}>
        {visibleGroups.map((g) => (
          <GroupCard key={g.id} group={g} selectedDay={selectedDay} />
        ))}
      </div>
    </>
  );
}
