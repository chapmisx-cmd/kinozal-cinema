"use client";

import React from "react";
import { TrainingSession } from "@/data/opora";
import { ArrowRight, Sparkles } from "lucide-react";

interface HeroSectionProps {
  todaySessions: TrainingSession[];
  onSelectSession: (session: TrainingSession) => void;
  onBookSession: (session: TrainingSession) => void;
  onGoToSchedule: () => void;
  onGoToTrainers: () => void;
  onGoToPrices: () => void;
}

export function HeroSection({
  todaySessions,
  onSelectSession,
  onBookSession,
  onGoToSchedule,
  onGoToTrainers,
  onGoToPrices,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-border py-8 sm:py-14 bg-gradient-to-b from-cream-50/70 via-background to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Top 10-Second Awareness Notice */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
          
          {/* Left: Honest Manifesto & 10-Second Clarify */}
          <div className="lg:max-w-xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-sage-100 dark:bg-sage-950/70 px-3 py-1 text-xs font-semibold text-sage-800 dark:text-sage-200 border border-sage-300/60 dark:border-sage-800">
              <span className="h-2 w-2 rounded-full bg-sage-600 animate-pulse" />
              <span>Два камерных зала: Светлый & Силовой</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.15]">
              Групповые тренировки <br className="hidden sm:inline" />
              без пафоса и надрыва.
            </h1>

            <p className="text-sm sm:text-base text-muted-foreground font-sans leading-relaxed">
              Не огромный комбинат с толпами и турникетами. Всего два зала: до 8 человек в Светлом (йога, пилатес, барре) и до 6 человек в Силовом (HIIT, петли TRX, силовая база). Тренер видит каждое ваше движение и ставит технику.
            </p>

            {/* Trial Session Honest Banner */}
            <div className="rounded-xl border border-terracotta-300 dark:border-terracotta-700 bg-terracotta-50 dark:bg-terracotta-900/40 p-4 sm:p-5 text-terracotta-950 dark:text-terracotta-100 space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm">
                <Sparkles className="h-4 w-4 text-terracotta-600 dark:text-terracotta-400" />
                <span>Первое занятие — 500 ₽</span>
              </div>
              <p className="text-xs sm:text-sm text-terracotta-900 dark:text-terracotta-200 leading-relaxed font-sans">
                Без обязательств и без «менеджер перезвонит через 3 минуты». Записываетесь сами в один клик, приходите в студию за 10 минут, пробуете и занимаетесь.
              </p>
            </div>

            {/* 3 Quick Navigation Buttons */}
            <div className="grid grid-cols-3 gap-2.5 pt-2">
              <button
                type="button"
                onClick={onGoToSchedule}
                className="rounded-lg border border-border bg-card p-3 text-left hover:border-sage-600 hover:bg-secondary/60 transition-all group"
              >
                <span className="text-[11px] text-muted-foreground uppercase tracking-wider block font-medium">Направления</span>
                <span className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-sage-700 flex items-center justify-between">
                  6 стилей <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>

              <button
                type="button"
                onClick={onGoToTrainers}
                className="rounded-lg border border-border bg-card p-3 text-left hover:border-sage-600 hover:bg-secondary/60 transition-all group"
              >
                <span className="text-[11px] text-muted-foreground uppercase tracking-wider block font-medium">Команда</span>
                <span className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-sage-700 flex items-center justify-between">
                  3 тренера <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>

              <button
                type="button"
                onClick={onGoToPrices}
                className="rounded-lg border border-border bg-card p-3 text-left hover:border-sage-600 hover:bg-secondary/60 transition-all group"
              >
                <span className="text-[11px] text-muted-foreground uppercase tracking-wider block font-medium">Абонементы</span>
                <span className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-sage-700 flex items-center justify-between">
                  от 1 050 ₽ <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            </div>

          </div>

          {/* Right: Live Schedule Today / Tomorrow (10-second Mobile Decision!) */}
          <div className="lg:w-[480px] w-full shrink-0">
            <div className="rounded-xl border border-border bg-card shadow-sm p-4 sm:p-6 space-y-4">
              
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h2 className="font-serif text-lg font-bold text-foreground">
                    Ближайшие места на сегодня-завтра
                  </h2>
                  <p className="text-[11px] text-muted-foreground">
                    Реальное количество свободных ковриков и штанг в зале:
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onGoToSchedule}
                  className="text-xs font-semibold text-sage-700 hover:underline flex items-center gap-1"
                >
                  Все дни <ArrowRight className="h-3 w-3" />
                </button>
              </div>

              {/* Sessions list */}
              <div className="space-y-3">
                {todaySessions.slice(0, 3).map((session) => {
                  const isFull = session.spotsLeft <= 0;
                  return (
                    <div
                      key={session.id}
                      className="rounded-lg border border-border/80 bg-secondary/30 hover:bg-secondary/60 p-3 sm:p-3.5 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm font-bold text-foreground">
                            {session.timeStart}
                          </span>
                          <span className="text-xs text-muted-foreground">({session.durationMin} мин)</span>
                          <span className="text-[10px] font-semibold text-sage-800 dark:text-sage-300 bg-sage-100 dark:bg-sage-950 px-2 py-0.5 rounded-full">
                            {session.directionLabel}
                          </span>
                        </div>

                        <h3 className="font-medium text-xs sm:text-sm text-foreground line-clamp-1">
                          {session.title}
                        </h3>

                        <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                          <span className="truncate">{session.trainer.name}</span>
                          <span>•</span>
                          <span className="truncate">{session.room}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-border/60">
                        {isFull ? (
                          <span className="text-[11px] text-zinc-500 font-medium bg-zinc-200 dark:bg-zinc-800 px-2 py-0.5 rounded">
                            Мест нет
                          </span>
                        ) : (
                          <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 rounded">
                            {session.spotsLeft} из {session.capacityMax} мест
                          </span>
                        )}

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onSelectSession(session)}
                            className="text-xs text-muted-foreground hover:text-foreground px-2 py-1 rounded"
                          >
                            Детали
                          </button>
                          <button
                            type="button"
                            disabled={isFull}
                            onClick={() => onBookSession(session)}
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                              isFull
                                ? "bg-secondary text-muted-foreground cursor-not-allowed"
                                : "bg-sage-700 text-white hover:bg-sage-800 shadow-sm"
                            }`}
                          >
                            Записаться
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={onGoToSchedule}
                  className="w-full rounded-lg border border-border bg-card py-2 text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
                >
                  Открыть полное расписание на неделю (24 занятия)
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
