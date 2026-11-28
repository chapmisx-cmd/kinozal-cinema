"use client";

import React, { useState } from "react";
import { MessageSquare, Users, Wine, BookOpen, Coffee, Award, CheckCircle2, ChevronRight, HelpCircle } from "lucide-react";
import { CURATORS, FILMS_DATABASE, FilmItem } from "@/data/kinozal";
import { StudioSpotlightCard } from "@/components/visual/studio-spotlight-card";

interface ClubViewProps {
  onOpenFilm: (film: FilmItem) => void;
  onBookFilm: (film: FilmItem) => void;
}

export function ClubView({ onOpenFilm, onBookFilm }: ClubViewProps) {
  const clubFilms = FILMS_DATABASE.filter((f) => f.hasDiscussion);
  const [selectedFormat, setSelectedFormat] = useState<number>(0);

  const formats = [
    {
      title: "Классический разбор",
      timing: "40 минут после титров",
      desc: "Куратор задает оптику: исторический контекст, работа оператора со светом, скрытые рифмы в монтаже. Затем свободный микрофон.",
    },
    {
      title: "Гостиные споры с вином",
      timing: "В фойе у камина",
      desc: "Никаких трибун и микрофонов. Бокал сухого вина, диваны 1950-х годов и честный разговор о том, тронуло кино или оставило равнодушным.",
    },
    {
      title: "Архивные редкости",
      timing: "С показом раскадровок",
      desc: "Разбираем редкие монтажные листы, цензурные правки Госфильмофонда и альтернативные финалы великих картин.",
    },
  ];

  return (
    <div className="space-y-12 pb-16">
      {/* Header Manifesto */}
      <div className="relative overflow-hidden rounded-2xl border border-cinema-border/50 bg-gradient-to-br from-cinema-graphite via-cinema-surface to-cinema-black p-6 sm:p-10">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cinema-wine/30 border border-cinema-wine/60 text-xs font-mono uppercase tracking-wider text-red-200">
            <MessageSquare className="w-3.5 h-3.5 text-cinema-gold" />
            <span>Сообщество единомышленников</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-cinema-cream tracking-tight">
            Киноклуб «Кинозала»: <br className="hidden sm:inline" />
            Кино начинается после титров
          </h1>

          <p className="text-sm sm:text-base text-cinema-cream/70 font-sans leading-relaxed">
            В обычных мультиплексах зрителей выгоняют из зала на первой минуте титров со швабрами. 
            У нас кинопоказ — это только завязка. Мы зажигаем мягкий бра, наливаем чай или вино и остаемся говорить о том, 
            что только что пережили вместе с экраном.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-cinema-cream/60">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Бесплатно для всех владельцев билетов на сеанс</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Без снобизма и заумных терминов</span>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Club Screenings */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-serif font-bold text-cinema-cream">
              Ближайшие сеансы с дискуссией
            </h2>
            <p className="text-xs text-cinema-cream/60">
              Каждый сеанс сопровождается вступительным словом и 45-минутным клубом
            </p>
          </div>
          <span className="text-xs font-mono text-cinema-gold hidden sm:inline">
            {clubFilms.length} событий в программе
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {clubFilms.map((film) => (
            <StudioSpotlightCard
              key={film.id}
              className="p-6 rounded-2xl border-cinema-border/70 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-mono text-cinema-gold mb-1">
                      {film.dayLabel} · {film.timeStart}
                    </div>
                    <h3 className="text-xl font-serif font-bold text-cinema-cream">
                      {film.titleRu}
                    </h3>
                    <div className="text-xs text-cinema-cream/60 font-sans">
                      {film.titleOriginal} ({film.year}), {film.director}
                    </div>
                  </div>

                  <span className="px-2 py-1 rounded bg-cinema-wine font-mono text-[10px] text-cinema-cream uppercase">
                    {film.carrierBadge}
                  </span>
                </div>

                {/* Discussion Spec */}
                <div className="p-4 rounded-xl bg-cinema-black/50 border border-cinema-wine/40 space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-red-200 flex items-center gap-1.5">
                    <Wine className="w-3.5 h-3.5 text-cinema-gold" />
                    <span>Тема киноклуба</span>
                  </div>
                  <p className="text-xs sm:text-sm text-cinema-cream/90 font-serif italic">
                    «{film.discussionDetails}»
                  </p>
                  <div className="text-[11px] font-mono text-cinema-cream/50 pt-1">
                    Ведущий: <span className="text-cinema-cream">{film.discussionModerator}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-cinema-border/40">
                <div className="text-xs font-mono">
                  <span className="text-cinema-gold font-bold">{film.priceRub} ₽</span>
                  <span className="text-cinema-cream/40 text-[10px]"> (билет + клуб)</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onOpenFilm(film)}
                    className="px-3 py-2 rounded-lg bg-cinema-surface hover:bg-cinema-border text-xs font-mono text-cinema-cream transition-colors"
                  >
                    Подробнее
                  </button>
                  <button
                    onClick={() => onBookFilm(film)}
                    className="px-4 py-2 rounded-lg bg-cinema-wine hover:bg-cinema-wine/80 text-xs font-mono font-bold text-cinema-cream transition-all"
                  >
                    Занять место ({film.spotsLeft} ост.)
                  </button>
                </div>
              </div>
            </StudioSpotlightCard>
          ))}
        </div>
      </div>

      {/* Curators & Voices */}
      <div className="space-y-6">
        <h2 className="text-2xl font-serif font-bold text-cinema-cream">
          Кто ведёт дискуссии
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CURATORS.map((curator) => (
            <div
              key={curator.id}
              className="p-6 rounded-2xl bg-cinema-graphite border border-cinema-border/60 flex flex-col sm:flex-row gap-5 items-start"
            >
              <img
                src={curator.avatarUrl}
                alt={curator.name}
                className="w-20 h-20 rounded-xl object-cover border-2 border-cinema-gold/40 flex-shrink-0"
              />
              <div className="space-y-2">
                <h3 className="text-lg font-serif font-bold text-cinema-cream">
                  {curator.name}
                </h3>
                <div className="text-xs font-mono text-cinema-gold">
                  {curator.role}
                </div>
                <p className="text-xs text-cinema-cream/70 font-sans leading-relaxed">
                  {curator.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Rules of Conversation */}
      <div className="p-8 rounded-2xl bg-cinema-surface/40 border border-cinema-border/50 space-y-4">
        <h3 className="text-lg font-serif font-bold text-cinema-cream flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-cinema-gold" />
          <span>Хартия уважительного разговора</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-cinema-cream/80 font-sans pt-2">
          <div className="space-y-1.5">
            <div className="font-mono text-cinema-gold uppercase font-bold">1. Нет глупых мнений</div>
            <p>Вы не обязаны цитировать Делёза или Тарковского. Если фильм вызвал скуку или ярость — это законная реакция, которую интересно исследовать.</p>
          </div>
          <div className="space-y-1.5">
            <div className="font-mono text-cinema-gold uppercase font-bold">2. Спорим с аргументами</div>
            <p>Мы критикуем художественные приемы и оптику автора, а не личные вкусы собеседника по залу.</p>
          </div>
          <div className="space-y-1.5">
            <div className="font-mono text-cinema-gold uppercase font-bold">3. Камерность и теплота</div>
            <p>Зал всего на 40 человек. Все видят друг друга в лицо, поэтому дискуссия быстро становится доверительной.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
