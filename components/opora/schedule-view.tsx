"use client";

import React, { useState, useMemo } from "react";
import { TrainingSession } from "@/data/opora";
import { SlidersHorizontal, RotateCcw, X } from "lucide-react";

interface ScheduleViewProps {
  sessions: TrainingSession[];
  onSelectSession: (session: TrainingSession) => void;
  onBookSession: (session: TrainingSession) => void;
  initialTrainerFilter?: string | null;
}

export function ScheduleView({
  sessions,
  onSelectSession,
  onBookSession,
  initialTrainerFilter = null,
}: ScheduleViewProps) {
  // Day filter
  const [selectedDay, setSelectedDay] = useState<string>("all");
  // Direction filter
  const [selectedDirection, setSelectedDirection] = useState<string>("all");
  // Trainer filter
  const [selectedTrainer, setSelectedTrainer] = useState<string>(initialTrainerFilter || "all");
  // Level filter
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  // Time of day filter
  const [selectedTimeOfDay, setSelectedTimeOfDay] = useState<string>("all");
  // Mobile Bottom Sheet Filter State
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Direction options
  const directionOptions: Array<{ value: string; label: string }> = [
    { value: "all", label: "Все направления" },
    { value: "yoga", label: "Йога" },
    { value: "pilates", label: "Пилатес" },
    { value: "stretching", label: "Стретчинг" },
    { value: "strength", label: "Силовые" },
    { value: "hiit", label: "HIIT" },
    { value: "barre", label: "Барре" },
  ];

  // Level options
  const levelOptions: Array<{ value: string; label: string }> = [
    { value: "all", label: "Любой уровень" },
    { value: "beginner", label: "Новичок" },
    { value: "intermediate", label: "Средний" },
    { value: "advanced", label: "Продвинутый" },
  ];

  // Time of day options
  const timeOfDayOptions: Array<{ value: string; label: string }> = [
    { value: "all", label: "Любое время" },
    { value: "morning", label: "Утро (до 12:00)" },
    { value: "day", label: "День (12:00 – 17:00)" },
    { value: "evening", label: "Вечер (после 17:00)" },
  ];

  // Unique trainers from sessions
  const trainerOptions = useMemo(() => {
    const map = new Map<string, string>();
    sessions.forEach((s) => map.set(s.trainer.id, s.trainer.name));
    return [
      { value: "all", label: "Все тренеры" },
      ...Array.from(map.entries()).map(([id, name]) => ({ value: id, label: name })),
    ];
  }, [sessions]);

  // Unique days from sessions
  const dayOptions = useMemo(() => {
    const map = new Map<string, string>();
    sessions.forEach((s) => map.set(s.dateStr, s.dayLabel));
    return [
      { value: "all", label: "Все дни" },
      ...Array.from(map.entries()).map(([dateStr, label]) => ({ value: dateStr, label })),
    ];
  }, [sessions]);

  // Filtered sessions
  const filteredSessions = useMemo(() => {
    return sessions.filter((s) => {
      if (selectedDay !== "all" && s.dateStr !== selectedDay) return false;
      if (selectedDirection !== "all" && s.direction !== selectedDirection) return false;
      if (selectedTrainer !== "all" && s.trainer.id !== selectedTrainer) return false;
      if (selectedLevel !== "all" && s.level !== selectedLevel && s.level !== "all") return false;
      if (selectedTimeOfDay !== "all" && s.timeOfDay !== selectedTimeOfDay) return false;
      return true;
    });
  }, [sessions, selectedDay, selectedDirection, selectedTrainer, selectedLevel, selectedTimeOfDay]);

  const activeFiltersCount =
    (selectedDay !== "all" ? 1 : 0) +
    (selectedDirection !== "all" ? 1 : 0) +
    (selectedTrainer !== "all" ? 1 : 0) +
    (selectedLevel !== "all" ? 1 : 0) +
    (selectedTimeOfDay !== "all" ? 1 : 0);

  const resetAllFilters = () => {
    setSelectedDay("all");
    setSelectedDirection("all");
    setSelectedTrainer("all");
    setSelectedLevel("all");
    setSelectedTimeOfDay("all");
  };

  return (
    <section id="schedule-section" className="py-8 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 w-full">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <span className="text-xs font-semibold text-sage-700 uppercase tracking-widest block">
            РАБОЧЕЕ РАСПИСАНИЕ СТУДИИ «ОПОРА»
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-foreground mt-1">
            Расписание занятий
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-2xl font-sans">
            Занятия длятся 50–75 минут. Запись закрывается за 15 минут до начала. Если на занятии осталось 0 мест — напишите администратору для листа ожидания.
          </p>
        </div>

        {/* Mobile Filter Sheet Trigger */}
        <div className="lg:hidden">
          <button
            type="button"
            onClick={() => setIsMobileFilterOpen(true)}
            className="w-full flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-xs font-semibold text-foreground shadow-sm hover:bg-secondary"
          >
            <SlidersHorizontal className="h-4 w-4 text-sage-600" />
            <span>Фильтры занятий {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
          </button>
        </div>
      </div>

      {/* Desktop Filters Bar */}
      <div className="hidden lg:block mt-6 rounded-xl border border-border bg-card p-4.5 space-y-4 shadow-sm text-xs">
        
        {/* Row 1: Days pills */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-muted-foreground font-medium uppercase text-[11px] mr-2">День:</span>
          {dayOptions.map((d) => (
            <button
              key={d.value}
              type="button"
              onClick={() => setSelectedDay(d.value)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                selectedDay === d.value
                  ? "bg-sage-700 text-white shadow-xs"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>

        {/* Row 2: Direction pills */}
        <div className="flex items-center gap-2 flex-wrap border-t border-border/60 pt-3">
          <span className="text-muted-foreground font-medium uppercase text-[11px] mr-2">Стиль:</span>
          {directionOptions.map((dir) => (
            <button
              key={dir.value}
              type="button"
              onClick={() => setSelectedDirection(dir.value)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                selectedDirection === dir.value
                  ? "bg-sage-700 text-white shadow-xs"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {dir.label}
            </button>
          ))}
        </div>

        {/* Row 3: Trainer, Level, Time of Day */}
        <div className="flex items-center justify-between border-t border-border/60 pt-3 gap-4">
          <div className="flex items-center gap-3">
            {/* Trainer select */}
            <div className="flex items-center gap-1.5">
              <span className="text-muted-foreground text-[11px] uppercase">Тренер:</span>
              <select
                value={selectedTrainer}
                onChange={(e) => setSelectedTrainer(e.target.value)}
                className="rounded-lg border border-border bg-secondary px-2.5 py-1 text-xs text-foreground focus:outline-none focus:border-sage-600"
              >
                {trainerOptions.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Level select */}
            <div className="flex items-center gap-1.5">
              <span className="text-muted-foreground text-[11px] uppercase">Уровень:</span>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="rounded-lg border border-border bg-secondary px-2.5 py-1 text-xs text-foreground focus:outline-none focus:border-sage-600"
              >
                {levelOptions.map((l) => (
                  <option key={l.value} value={l.value}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Time of day select */}
            <div className="flex items-center gap-1.5">
              <span className="text-muted-foreground text-[11px] uppercase">Время:</span>
              <select
                value={selectedTimeOfDay}
                onChange={(e) => setSelectedTimeOfDay(e.target.value)}
                className="rounded-lg border border-border bg-secondary px-2.5 py-1 text-xs text-foreground focus:outline-none focus:border-sage-600"
              >
                {timeOfDayOptions.map((tod) => (
                  <option key={tod.value} value={tod.value}>
                    {tod.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {activeFiltersCount > 0 && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="text-xs text-sage-700 hover:text-sage-800 flex items-center gap-1 font-semibold"
            >
              <RotateCcw className="h-3 w-3" />
              Сбросить фильтры ({activeFiltersCount})
            </button>
          )}
        </div>

      </div>

      {/* Sessions Grid */}
      <div className="mt-8 space-y-3.5">
        {filteredSessions.map((session) => {
          const isFull = session.spotsLeft <= 0;
          return (
            <div
              key={session.id}
              className="rounded-xl border border-border bg-card p-4 sm:p-5 shadow-xs hover:border-sage-500/60 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              {/* Left Details */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-base sm:text-lg font-bold text-foreground">
                    {session.timeStart} – {session.timeEnd}
                  </span>
                  <span className="text-xs text-muted-foreground font-mono">({session.durationMin} мин)</span>
                  <span className="text-xs font-semibold text-sage-800 dark:text-sage-200 bg-sage-100 dark:bg-sage-950 px-2.5 py-0.5 rounded-full border border-sage-300/40">
                    {session.directionLabel}
                  </span>
                  <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded">
                    {session.levelLabel}
                  </span>
                  <span className="text-xs text-muted-foreground font-medium">
                    {session.dayLabel}
                  </span>
                </div>

                <h3 className="font-serif text-lg font-bold text-foreground">
                  {session.title}
                </h3>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <span className="font-medium text-foreground">{session.trainer.name}</span>
                    <span className="text-[11px]">({session.trainer.role.split(" ")[0]})</span>
                  </span>
                  <span>•</span>
                  <span>{session.room}</span>
                  <span>•</span>
                  <span>Разово: {session.priceSingleRub} ₽ или по абонементу</span>
                </div>
              </div>

              {/* Right Booking CTA & Capacity */}
              <div className="flex items-center justify-between md:flex-col md:items-end gap-3 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-border/60">
                <div className="text-left md:text-right">
                  {isFull ? (
                    <span className="text-xs font-semibold text-zinc-500 bg-secondary px-2.5 py-1 rounded">
                      Мест нет (лист ожидания)
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/80 px-2.5 py-1 rounded border border-emerald-300/60">
                      Свободно: {session.spotsLeft} из {session.capacityMax}
                    </span>
                  )}
                  <div className="text-[10px] text-muted-foreground mt-0.5">
                    Отмена без списания за 3 ч.
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectSession(session)}
                    className="rounded-lg border border-border bg-card px-3 py-2 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                  >
                    Что взять & Зал
                  </button>

                  <button
                    type="button"
                    disabled={isFull}
                    onClick={() => onBookSession(session)}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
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

        {filteredSessions.length === 0 && (
          <div className="rounded-xl border border-dashed border-border bg-card p-8 text-center text-xs space-y-3">
            <p className="text-muted-foreground">На выбранные дату и фильтры тренировок не найдено.</p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="text-sage-700 font-semibold underline underline-offset-4"
            >
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>

      {/* MOBILE BOTTOM SHEET FOR FILTERS (As explicitly requested by user) */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-xs">
          <div className="w-full max-h-[85vh] overflow-y-auto rounded-t-2xl border-t border-border bg-card p-5 space-y-5 animate-in slide-in-from-bottom duration-200">
            
            {/* Sheet Handle & Header */}
            <div className="space-y-2">
              <div className="mx-auto h-1.5 w-12 rounded-full bg-muted-foreground/30" />
              <div className="flex items-center justify-between pb-2 border-b border-border">
                <span className="font-serif text-lg font-bold text-foreground">
                  Фильтры расписания
                </span>
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="rounded-md p-1.5 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Filter sections */}
            <div className="space-y-4 text-xs">
              
              {/* Day filter */}
              <div>
                <span className="font-medium text-muted-foreground uppercase text-[11px] block mb-2">День:</span>
                <div className="grid grid-cols-2 gap-2">
                  {dayOptions.map((d) => (
                    <button
                      key={d.value}
                      type="button"
                      onClick={() => setSelectedDay(d.value)}
                      className={`p-2.5 rounded-lg text-left font-medium border ${
                        selectedDay === d.value
                          ? "border-sage-700 bg-sage-50 dark:bg-sage-950 text-sage-900 dark:text-sage-200 font-bold"
                          : "border-border bg-secondary/50 text-foreground"
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Direction filter */}
              <div>
                <span className="font-medium text-muted-foreground uppercase text-[11px] block mb-2">Направление:</span>
                <div className="grid grid-cols-2 gap-2">
                  {directionOptions.map((dir) => (
                    <button
                      key={dir.value}
                      type="button"
                      onClick={() => setSelectedDirection(dir.value)}
                      className={`p-2.5 rounded-lg text-left font-medium border ${
                        selectedDirection === dir.value
                          ? "border-sage-700 bg-sage-50 dark:bg-sage-950 text-sage-900 dark:text-sage-200 font-bold"
                          : "border-border bg-secondary/50 text-foreground"
                      }`}
                    >
                      {dir.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Level & Time */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="font-medium text-muted-foreground uppercase text-[11px] block mb-1.5">Уровень:</span>
                  <select
                    value={selectedLevel}
                    onChange={(e) => setSelectedLevel(e.target.value)}
                    className="w-full rounded-lg border border-border bg-secondary p-2.5 text-xs text-foreground focus:outline-none"
                  >
                    {levelOptions.map((l) => (
                      <option key={l.value} value={l.value}>{l.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="font-medium text-muted-foreground uppercase text-[11px] block mb-1.5">Время дня:</span>
                  <select
                    value={selectedTimeOfDay}
                    onChange={(e) => setSelectedTimeOfDay(e.target.value)}
                    className="w-full rounded-lg border border-border bg-secondary p-2.5 text-xs text-foreground focus:outline-none"
                  >
                    {timeOfDayOptions.map((tod) => (
                      <option key={tod.value} value={tod.value}>{tod.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Trainer */}
              <div>
                <span className="font-medium text-muted-foreground uppercase text-[11px] block mb-1.5">Тренер:</span>
                <select
                  value={selectedTrainer}
                  onChange={(e) => setSelectedTrainer(e.target.value)}
                  className="w-full rounded-lg border border-border bg-secondary p-2.5 text-xs text-foreground focus:outline-none"
                >
                  {trainerOptions.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>

            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t border-border flex items-center gap-3">
              <button
                type="button"
                onClick={resetAllFilters}
                className="w-1/3 rounded-lg border border-border bg-secondary py-3 text-center text-xs font-semibold text-muted-foreground"
              >
                Сбросить
              </button>
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-2/3 rounded-lg bg-sage-700 py-3 text-center text-xs font-semibold text-white shadow-sm"
              >
                Показать ({filteredSessions.length})
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
