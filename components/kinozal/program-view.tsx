"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { FilmItem, FilmCarrier, ScreeningType, AgeRating, FILMS_PROGRAM } from "@/data/kinozal";
import { SlidersHorizontal, RotateCcw, X, MessageSquare, ArrowRight, Film, Check } from "lucide-react";
import { SpringSegmentedControl } from "@/components/visual/spring-segmented-control";

export interface ProgramViewProps {
  films?: FilmItem[];
  onOpenFilm?: (film: FilmItem) => void;
  onSelectFilm?: (film: FilmItem) => void;
  onBookFilm: (film: FilmItem) => void;
  onOpenSecretModal?: () => void;
}

export function ProgramView({
  films = FILMS_PROGRAM,
  onOpenFilm,
  onSelectFilm,
  onBookFilm,
  onOpenSecretModal,
}: ProgramViewProps) {
  const handleSelectFilm = onOpenFilm || onSelectFilm || (() => {});
  // Filters
  const [selectedDay, setSelectedDay] = useState<string>("all");
  const [selectedCarrier, setSelectedCarrier] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedAge, setSelectedAge] = useState<string>("all");
  const [isMobileSheetOpen, setIsMobileSheetOpen] = useState(false);

  // Filter options
  const carrierOptions = [
    { value: "all", label: "Все форматы" },
    { value: "film35", label: "35-мм плёнка" },
    { value: "dcp4k", label: "4K DCI" },
  ];

  const typeOptions = [
    { value: "all", label: "Все показы" },
    { value: "club_discussion", label: "Показ + Киноклуб" },
    { value: "special_event", label: "Спецпоказы" },
    { value: "regular", label: "Регулярные" },
  ];

  const ageOptions = [
    { value: "all", label: "Любой ценз" },
    { value: "12+", label: "12+" },
    { value: "16+", label: "16+" },
    { value: "18+", label: "18+" },
  ];

  const dayOptions = useMemo(() => {
    const map = new Map<string, string>();
    films.forEach((f) => map.set(f.dateStr, f.dayLabel.split(",")[0]));
    return [
      { value: "all", label: "Вся неделя" },
      ...Array.from(map.entries()).map(([dateStr, label]) => ({ value: dateStr, label })),
    ];
  }, [films]);

  const filteredFilms = useMemo(() => {
    return films.filter((f) => {
      if (selectedDay !== "all" && f.dateStr !== selectedDay) return false;
      if (selectedCarrier !== "all" && f.carrier !== selectedCarrier) return false;
      if (selectedType !== "all" && f.screeningType !== selectedType) return false;
      if (selectedAge !== "all" && f.ageRating !== selectedAge) return false;
      return true;
    });
  }, [films, selectedDay, selectedCarrier, selectedType, selectedAge]);

  const activeFiltersCount =
    (selectedDay !== "all" ? 1 : 0) +
    (selectedCarrier !== "all" ? 1 : 0) +
    (selectedType !== "all" ? 1 : 0) +
    (selectedAge !== "all" ? 1 : 0);

  const resetFilters = () => {
    setSelectedDay("all");
    setSelectedCarrier("all");
    setSelectedType("all");
    setSelectedAge("all");
  };

  return (
    <section id="program-section" className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 w-full text-cinema-cream">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-cinema-line pb-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-cinema-gold font-bold block">
            СИНЕМАТЕКА & КИНОКЛУБ «КИНОЗАЛ»
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white mt-1">
            Кураторская программа
          </h2>
          <p className="text-xs sm:text-sm text-cinema-creamMuted mt-1 max-w-2xl font-sans">
            Мы отбираем фильмы не по сборам, а по художественной силе и качеству сохранности архивных копий. Мгновенная фильтрация без спиннеров.
          </p>
        </div>

        {/* Mobile Filter Trigger */}
        <div className="lg:hidden">
          <button
            type="button"
            onClick={() => setIsMobileSheetOpen(true)}
            className="w-full flex items-center justify-center gap-2 rounded border border-cinema-line bg-cinema-surface py-2.5 px-4 text-xs font-mono uppercase font-bold text-cinema-gold"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Фильтры афиши {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
          </button>
        </div>
      </div>

      {/* Desktop Filter Bar (Spring segmented controls from motion arsenal) */}
      <div className="hidden lg:block mt-6 rounded-xl border border-cinema-line bg-cinema-graphite p-4 space-y-4 text-xs font-mono">
        
        {/* Days */}
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-cinema-creamMuted uppercase text-[11px] font-bold mr-1">День:</span>
          <SpringSegmentedControl
            options={dayOptions}
            value={selectedDay}
            onChange={(val) => setSelectedDay(val)}
          />
        </div>

        {/* Carrier format & Type */}
        <div className="flex items-center justify-between border-t border-cinema-line/70 pt-3 gap-4">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-cinema-creamMuted uppercase text-[11px] font-bold">Формат:</span>
              <SpringSegmentedControl
                options={carrierOptions}
                value={selectedCarrier}
                onChange={(val) => setSelectedCarrier(val)}
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-cinema-creamMuted uppercase text-[11px] font-bold">Тип:</span>
              <SpringSegmentedControl
                options={typeOptions}
                value={selectedType}
                onChange={(val) => setSelectedType(val)}
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-cinema-creamMuted uppercase text-[11px] font-bold">Ценз:</span>
              <select
                value={selectedAge}
                onChange={(e) => setSelectedAge(e.target.value)}
                className="rounded border border-cinema-line bg-cinema-surface px-2.5 py-1 text-xs text-white focus:outline-none focus:border-cinema-gold"
              >
                {ageOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>

          {activeFiltersCount > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs text-cinema-gold hover:underline flex items-center gap-1 font-bold"
            >
              <RotateCcw className="h-3 w-3" />
              Сбросить ({activeFiltersCount})
            </button>
          )}
        </div>

      </div>

      {/* Program Posters Grid */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredFilms.map((film) => (
          <div
            key={film.id}
            className="rounded-2xl border border-cinema-line bg-cinema-graphite p-5 sm:p-6 shadow-md hover:border-cinema-gold/60 transition-all flex flex-col sm:flex-row gap-5 items-start"
          >
            {/* Poster 2:3 */}
            <div className="relative aspect-[2/3] w-full sm:w-44 shrink-0 rounded-xl overflow-hidden bg-cinema-black border border-cinema-line shadow">
              <Image
                src={film.posterUrl}
                alt={film.titleRu}
                fill
                unoptimized
                className="object-cover"
              />
              <div className="absolute top-2 left-2 bg-cinema-black/90 border border-cinema-gold/50 px-2 py-0.5 rounded text-[10px] font-mono font-bold text-cinema-gold">
                {film.carrierBadge}
              </div>
            </div>

            {/* Film Dossier */}
            <div className="flex-1 space-y-3 flex flex-col justify-between h-full">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-cinema-creamMuted">
                  <span className="text-white font-bold">{film.dayLabel}</span>
                  <span>•</span>
                  <span className="text-cinema-gold font-bold">{film.timeStart} – {film.timeEnd}</span>
                  <span>•</span>
                  <span>{film.ageRating}</span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                  {film.titleRu}
                </h3>
                <div className="text-xs text-cinema-creamMuted italic">
                  {film.titleOriginal} ({film.year}), реж. {film.director}
                </div>

                <div className="text-xs text-cinema-gold/90 font-mono">
                  {film.carrierDetails}
                </div>

                <p className="text-xs text-cinema-creamMuted leading-relaxed font-sans line-clamp-3">
                  {film.curatorText}
                </p>
              </div>

              {/* Discussion & Booking CTA */}
              <div className="pt-3 border-t border-cinema-line/80 space-y-2.5">
                {film.hasDiscussion && (
                  <div className="rounded bg-cinema-wine/25 border border-cinema-wineBright/40 p-2 text-xs font-mono text-cinema-cream flex items-start gap-2">
                    <MessageSquare className="h-3.5 w-3.5 text-cinema-gold shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-cinema-gold">Киноклуб после показа:</strong> {film.discussionDetails}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between gap-3 pt-1">
                  <div>
                    <span className="font-mono text-xs text-cinema-creamMuted block">Свободно мест:</span>
                    <span className="font-mono text-sm font-bold text-white">
                      {film.spotsLeft} из {film.capacityMax}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleSelectFilm(film)}
                      className="rounded border border-cinema-line bg-cinema-surface hover:bg-cinema-line px-3 py-2 text-xs font-mono uppercase font-bold text-white transition-colors"
                    >
                      Карточка
                    </button>
                    <button
                      type="button"
                      onClick={() => onBookFilm(film)}
                      className="rounded bg-cinema-gold hover:bg-cinema-goldMuted text-cinema-black px-4 py-2 text-xs font-mono uppercase font-bold transition-colors shadow-sm"
                    >
                      Билет {film.priceRub} ₽
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        ))}

        {filteredFilms.length === 0 && (
          <div className="col-span-full rounded-2xl border border-dashed border-cinema-line bg-cinema-graphite/40 p-8 text-center text-xs font-mono text-cinema-creamMuted space-y-2">
            <p>По выбранным фильтрам показов не найдено.</p>
            <button
              type="button"
              onClick={resetFilters}
              className="text-cinema-gold underline underline-offset-4"
            >
              Сбросить все фильтры
            </button>
          </div>
        )}
      </div>

      {/* MOBILE BOTTOM SHEET FOR CINEMA FILTERS */}
      {isMobileSheetOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-xs">
          <div className="w-full max-h-[85vh] overflow-y-auto rounded-t-2xl border-t border-cinema-line bg-cinema-graphite p-5 space-y-5 text-xs font-mono">
            
            <div className="flex items-center justify-between pb-2 border-b border-cinema-line">
              <span className="font-serif text-lg font-bold text-white">
                Фильтры программы
              </span>
              <button
                type="button"
                onClick={() => setIsMobileSheetOpen(false)}
                className="p-1 text-cinema-creamMuted hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Sheet Sections */}
            <div className="space-y-4">
              <div>
                <span className="text-[11px] text-cinema-gold uppercase block mb-1.5 font-bold">День:</span>
                <div className="grid grid-cols-2 gap-2">
                  {dayOptions.map((d) => (
                    <button
                      key={d.value}
                      type="button"
                      onClick={() => setSelectedDay(d.value)}
                      className={`p-2 rounded text-left border ${selectedDay === d.value ? "border-cinema-gold bg-cinema-gold/20 text-white font-bold" : "border-cinema-line bg-cinema-surface text-cinema-creamMuted"}`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[11px] text-cinema-gold uppercase block mb-1.5 font-bold">Формат носителя:</span>
                <div className="grid grid-cols-2 gap-2">
                  {carrierOptions.map((c) => (
                    <button
                      key={c.value}
                      type="button"
                      onClick={() => setSelectedCarrier(c.value)}
                      className={`p-2 rounded text-left border ${selectedCarrier === c.value ? "border-cinema-gold bg-cinema-gold/20 text-white font-bold" : "border-cinema-line bg-cinema-surface text-cinema-creamMuted"}`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[11px] text-cinema-gold uppercase block mb-1.5 font-bold">Тип показа:</span>
                <div className="grid grid-cols-2 gap-2">
                  {typeOptions.map((t) => (
                    <button
                      key={t.value}
                      type="button"
                      onClick={() => setSelectedType(t.value)}
                      className={`p-2 rounded text-left border ${selectedType === t.value ? "border-cinema-gold bg-cinema-gold/20 text-white font-bold" : "border-cinema-line bg-cinema-surface text-cinema-creamMuted"}`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t border-cinema-line flex gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="w-1/3 rounded border border-cinema-line bg-cinema-surface py-3 text-center text-cinema-creamMuted"
              >
                Сбросить
              </button>
              <button
                type="button"
                onClick={() => setIsMobileSheetOpen(false)}
                className="w-2/3 rounded bg-cinema-gold py-3 text-center font-bold text-cinema-black uppercase"
              >
                Показать ({filteredFilms.length})
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
