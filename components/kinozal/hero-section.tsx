"use client";

import React from "react";
import Image from "next/image";
import { FilmItem, SecretScreeningMystery, CURRENT_SECRET_SCREENING, FILMS_PROGRAM } from "@/data/kinozal";
import { Sparkles, ArrowRight, EyeOff, Film, MessageSquare, Volume2, ShieldAlert } from "lucide-react";
import { StudioSpotlightCard } from "@/components/visual/studio-spotlight-card";

export interface HeroSectionProps {
  secretScreening?: SecretScreeningMystery;
  featuredFilms?: FilmItem[];
  onOpenSecret?: () => void;
  onOpenSchedule?: () => void;
  onOpenFilm?: (film: FilmItem) => void;
  onBookFilm?: (film: FilmItem) => void;
  onOpenSecretModal?: () => void;
  onOpenFilmDetails?: (film: FilmItem) => void;
  onGoToProgram?: () => void;
  onGoToClub?: () => void;
  onGoToVenue?: () => void;
}

export function HeroSection({
  secretScreening = CURRENT_SECRET_SCREENING,
  featuredFilms = FILMS_PROGRAM,
  onOpenSecret,
  onOpenSchedule,
  onOpenFilm,
  onBookFilm,
  onOpenSecretModal,
  onOpenFilmDetails,
  onGoToProgram,
  onGoToClub,
  onGoToVenue,
}: HeroSectionProps) {
  const handleOpenSecret = onOpenSecret || onOpenSecretModal || (() => {});
  const handleOpenFilm = onOpenFilm || onOpenFilmDetails || (() => {});
  const handleGoProgram = onOpenSchedule || onGoToProgram || (() => {});
  return (
    <section className="relative overflow-hidden border-b border-cinema-line py-10 sm:py-16 bg-gradient-to-b from-cinema-black via-cinema-graphite to-cinema-black">
      
      {/* Film projector beam subtle atmospheric vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(212,175,55,0.12),transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 space-y-12">
        
        {/* Top Manifesto Statement */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-cinema-line/70 pb-8">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded border border-cinema-gold/40 bg-cinema-surface/90 px-3 py-1 font-mono text-xs uppercase tracking-wider text-cinema-gold">
              <Film className="h-3.5 w-3.5" />
              <span>Один зал на 40 мест • Особняк 1894 года</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.12]">
              Кино как физический опыт. <br />
              <span className="text-cinema-gold font-normal italic font-serif">Плёнка, куратор и тишина.</span>
            </h1>

            <p className="text-sm sm:text-base text-cinema-creamMuted font-sans leading-relaxed max-w-2xl">
              Не мультиплекс с попкорном и смартфонами. Здесь крутятся 35-мм бобины, луч проектора Kinoton пробивает полумрак, а после титров куратор приглашает зрителей к разговору за чашкой чая или бокалом вина.
            </p>
          </div>

          {/* Quick Pillars */}
          <div className="flex flex-wrap sm:flex-nowrap gap-3 font-mono text-xs text-cinema-creamMuted">
            <button
              type="button"
              onClick={onGoToVenue}
              className="p-3 rounded border border-cinema-line bg-cinema-surface/70 hover:border-cinema-gold hover:text-white transition-all text-left"
            >
              <span className="text-cinema-gold font-bold block text-sm">35 мм</span>
              <span className="text-[10px] uppercase">Механический кинопроектор</span>
            </button>
            <button
              type="button"
              onClick={onGoToClub}
              className="p-3 rounded border border-cinema-line bg-cinema-surface/70 hover:border-cinema-gold hover:text-white transition-all text-left"
            >
              <span className="text-cinema-gold font-bold block text-sm">Дискуссии</span>
              <span className="text-[10px] uppercase">Киноклуб после сеанса</span>
            </button>
            <button
              type="button"
              onClick={onOpenSecretModal}
              className="p-3 rounded border border-cinema-wineBright/60 bg-cinema-wine/40 hover:bg-cinema-wine text-white transition-all text-left"
            >
              <span className="text-white font-bold block text-sm">Вслепую</span>
              <span className="text-[10px] uppercase text-cinema-cream">Скрытый сеанс месяца</span>
            </button>
          </div>
        </div>

        {/* CORE HOOK 1: THE SECRET SCREENING MYSTERY CARD (No carousel!) */}
        <div className="relative rounded-2xl border-2 border-cinema-wineBright/70 bg-gradient-to-r from-cinema-wine/40 via-cinema-graphite to-cinema-surface p-6 sm:p-8 shadow-[0_0_40px_rgba(139,30,42,0.35)] space-y-6">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-cinema-line/80 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="h-3 w-3 rounded-full bg-cinema-wineBright animate-ping" />
              <span className="font-mono text-xs uppercase tracking-widest text-cinema-cream font-bold">
                ГЛАВНЫЙ КРЮЧОК КЛУБА: «СКРЫТЫЙ СЕАНС №{secretScreening.number}»
              </span>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="text-cinema-creamMuted">Дата: <strong className="text-white">{secretScreening.dateStr} в {secretScreening.timeStart}</strong></span>
              <span className="text-cinema-gold bg-cinema-black/70 border border-cinema-gold/40 px-2.5 py-1 rounded font-bold">
                Осталось: {secretScreening.spotsLeft} из {secretScreening.capacityMax} мест
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Clues Matrix */}
            <div className="lg:col-span-8 space-y-4">
              <div className="space-y-1">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white flex items-center gap-2">
                  <EyeOff className="h-6 w-6 text-cinema-gold" />
                  <span>Показ фильма, название которого скрыто до титров</span>
                </h2>
                <p className="text-xs sm:text-sm text-cinema-creamMuted font-sans">
                  Раз в месяц 40 человек покупают билет вслепую, опираясь только на три подсказки куратора, эпоху и формат носителя. Угадаете ли вы картину до первого кадра?
                </p>
              </div>

              {/* Clues Accordion Box */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
                
                {/* Clue 1 */}
                <div className="rounded-xl border border-cinema-gold/40 bg-cinema-black/70 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-cinema-gold font-bold uppercase text-[10px]">Подсказка 1</span>
                    <span className="text-[10px] text-emerald-400 font-bold">ОТКРЫТА</span>
                  </div>
                  <p className="text-[11px] font-sans text-cinema-cream leading-relaxed">
                    {secretScreening.clue1.text}
                  </p>
                </div>

                {/* Clue 2 */}
                <div className="rounded-xl border border-cinema-gold/40 bg-cinema-black/70 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-cinema-gold font-bold uppercase text-[10px]">Подсказка 2</span>
                    <span className="text-[10px] text-emerald-400 font-bold">ОТКРЫТА</span>
                  </div>
                  <p className="text-[11px] font-sans text-cinema-cream leading-relaxed">
                    {secretScreening.clue2.text}
                  </p>
                </div>

                {/* Clue 3 */}
                <div className="rounded-xl border border-cinema-line/80 bg-cinema-black/40 p-4 space-y-2 opacity-80">
                  <div className="flex items-center justify-between">
                    <span className="text-cinema-creamMuted font-bold uppercase text-[10px]">Подсказка 3</span>
                    <span className="text-[10px] text-cinema-wineBright font-bold">ЗАШИФРОВАНА</span>
                  </div>
                  <p className="text-[11px] font-sans text-cinema-creamMuted leading-relaxed">
                    {secretScreening.clue3.text}
                  </p>
                </div>

              </div>

              {/* Metadata tags */}
              <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-[11px] text-cinema-creamMuted">
                <span className="border border-cinema-line px-2 py-0.5 rounded bg-cinema-surface">
                  Носитель: <strong className="text-white">{secretScreening.carrierLabel}</strong>
                </span>
                <span className="border border-cinema-line px-2 py-0.5 rounded bg-cinema-surface">
                  Эпоха: <strong className="text-white">{secretScreening.decade}</strong>
                </span>
                <span className="border border-cinema-line px-2 py-0.5 rounded bg-cinema-surface">
                  Страны: <strong className="text-white">{secretScreening.country}</strong>
                </span>
                <span className="border border-cinema-line px-2 py-0.5 rounded bg-cinema-surface">
                  Жанр: <strong className="text-white">{secretScreening.genre}</strong>
                </span>
              </div>
            </div>

            {/* Action Card */}
            <div className="lg:col-span-4 rounded-xl border border-cinema-gold/40 bg-cinema-surface p-5 space-y-4 text-center">
              <div>
                <span className="font-mono text-xs text-cinema-creamMuted uppercase block">
                  Билет на Скрытый сеанс:
                </span>
                <div className="font-serif text-3xl font-bold text-cinema-gold mt-0.5">
                  {secretScreening.priceRub} ₽
                </div>
                <span className="text-[11px] text-cinema-creamMuted block mt-1">
                  Включает бокал вина и разбор фильма в киноклубе
                </span>
              </div>

              <button
                type="button"
                onClick={handleOpenSecret}
                className="w-full rounded bg-cinema-wineBright hover:bg-cinema-wine py-3.5 px-4 font-mono text-xs font-bold uppercase tracking-wider text-white transition-all shadow-[0_0_25px_rgba(185,43,59,0.5)] flex items-center justify-center gap-2"
              >
                <span>Купить билет вслепую ({secretScreening.spotsLeft} ост.)</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleOpenSecret}
                className="text-[11px] font-mono text-cinema-gold hover:underline block mx-auto"
              >
                Посмотреть архив прошлых скрытых сеансов →
              </button>
            </div>

          </div>

        </div>

        {/* CORE HOOK 2: PROGRAM AS POSTERS (NOT A SPREADSHEET!) */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-cinema-line pb-4">
            <div>
              <span className="font-mono text-xs text-cinema-gold uppercase tracking-widest block font-bold">
                КУРАТОРСКАЯ СИНЕМАТЕКА НА НЕДЕЛЮ
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white mt-1">
                Программа как киноафиша, а не строчки сеансов
              </h2>
              <p className="text-xs sm:text-sm text-cinema-creamMuted mt-1 font-sans">
                Каждый показ сопровождает кураторский комментарий: почему мы смотрим этот фильм именно сейчас и что посмотреть до и после.
              </p>
            </div>

            <button
              type="button"
              onClick={handleGoProgram}
              className="text-xs font-mono font-bold text-cinema-gold hover:text-white uppercase tracking-wider flex items-center gap-1.5 shrink-0"
            >
              <span>Вся программа недели</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Posters Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredFilms.map((film) => (
              <div
                key={film.id}
                className="group rounded-xl border border-cinema-line bg-cinema-graphite overflow-hidden flex flex-col justify-between hover:border-cinema-gold/70 transition-all duration-300 shadow-sm"
              >
                {/* Genuine Uncropped 2:3 Aspect Ratio Poster */}
                <div className="relative aspect-[2/3] w-full bg-cinema-black overflow-hidden">
                  <Image
                    src={film.posterUrl}
                    alt={film.titleRu}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Top Badges */}
                  <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold bg-cinema-black/90 text-cinema-gold border border-cinema-gold/50 px-2 py-0.5 rounded shadow">
                      {film.carrierBadge}
                    </span>
                    <span className="font-mono text-[10px] font-bold bg-cinema-wine text-white px-1.5 py-0.5 rounded">
                      {film.ageRating}
                    </span>
                  </div>

                  {/* Bottom Session Pill */}
                  <div className="absolute bottom-2 inset-x-2 bg-gradient-to-t from-cinema-black via-cinema-black/90 to-transparent p-2 pt-6 flex items-center justify-between text-xs font-mono">
                    <span className="text-white font-bold">{film.timeStart}</span>
                    <span className="text-cinema-gold font-semibold">{film.dayLabel.split(",")[0]}</span>
                  </div>
                </div>

                {/* Content Dossier */}
                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-cinema-creamMuted">
                      <span>{film.year} • {film.country}</span>
                      <span>{film.durationMin} мин</span>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-white group-hover:text-cinema-gold transition-colors line-clamp-1">
                      {film.titleRu}
                    </h3>
                    <div className="text-xs text-cinema-creamMuted italic line-clamp-1">
                      Реж. {film.director}
                    </div>

                    <p className="text-xs text-cinema-creamMuted/90 font-sans line-clamp-2 leading-relaxed pt-1">
                      {film.curatorText}
                    </p>
                  </div>

                  {/* Discussion Tag & CTA */}
                  <div className="pt-2 border-t border-cinema-line/80 space-y-2">
                    {film.hasDiscussion && (
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-cinema-gold">
                        <MessageSquare className="h-3 w-3 shrink-0" />
                        <span className="truncate">Киноклуб: обсуждение после титров</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-1">
                      <span className="font-mono text-sm font-bold text-white">
                        {film.priceRub} ₽
                      </span>
                      <button
                        type="button"
                        onClick={() => handleOpenFilm(film)}
                        className="rounded bg-cinema-surface hover:bg-cinema-gold hover:text-cinema-black border border-cinema-line px-3 py-1.5 font-mono text-xs uppercase tracking-wider font-bold text-cinema-cream transition-colors"
                      >
                        Билеты & Постер
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
