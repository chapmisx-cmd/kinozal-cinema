"use client";

import React, { useState } from "react";
import { Sparkles, Eye, History, ShieldCheck, Ticket, Users, AlertCircle, HelpCircle, CheckCircle2 } from "lucide-react";
import { CURRENT_SECRET_SCREENING, PAST_SECRET_SCREENINGS, FilmItem } from "@/data/kinozal";
import { StudioSpotlightCard } from "@/components/visual/studio-spotlight-card";
import { HoldToConfirmButton } from "@/components/visual/hold-to-confirm-button";

interface SecretScreeningViewProps {
  onBookSecret: () => void;
  onOpenFilmModal?: (film: FilmItem) => void;
}

export function SecretScreeningView({ onBookSecret }: SecretScreeningViewProps) {
  const secret = CURRENT_SECRET_SCREENING;
  const [activeTab, setActiveTab] = useState<"current" | "archive">("current");
  const [userGuess, setUserGuess] = useState("");
  const [guessSubmitted, setGuessSubmitted] = useState(false);

  const handleGuessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userGuess.trim()) {
      setGuessSubmitted(true);
    }
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Top Banner / Hero of Secret Screenings */}
      <div className="relative overflow-hidden rounded-2xl border border-cinema-wine/40 bg-gradient-to-br from-cinema-wine/25 via-cinema-graphite to-cinema-black p-6 sm:p-10 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cinema-wine/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 left-1/4 w-80 h-80 bg-cinema-gold/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cinema-wine/50 bg-cinema-wine/20 text-xs font-mono uppercase tracking-widest text-red-200">
            <Sparkles className="w-3.5 h-3.5 text-cinema-gold" />
            <span>Фирменный проект «Кинозала»</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-cinema-cream tracking-tight leading-tight">
            Скрытый сеанс: <br className="hidden sm:inline" />
            Кинематографический квест вслепую
          </h1>

          <p className="text-sm sm:text-base text-cinema-cream/70 leading-relaxed font-sans">
            Один раз в месяц мы заряжаем в 35-мм проектор Kinoton фильм, название которого не знает никто в зале. 
            Никаких анонсов и постеров — только 3 подсказки от куратора, раскрываемые по расписанию, страна, эпоха и носитель. 
            Свет гаснет, стрекочет мотор, и магия начинается.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <div className="flex items-center gap-2 text-xs font-mono text-cinema-gold/90 bg-cinema-black/40 px-3 py-1.5 rounded-lg border border-cinema-gold/20">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Осталось мест: {secret.spotsLeft} из {secret.capacityMax}</span>
            </div>
            <div className="text-xs text-cinema-cream/60 font-mono">
              Дата сеанса: <span className="text-cinema-cream font-semibold">5 декабря 2026, 20:00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Switcher: Current Mystery vs Archive */}
      <div className="flex items-center justify-between border-b border-cinema-border/50 pb-4">
        <div className="flex gap-2 p-1 bg-cinema-graphite rounded-xl border border-cinema-border/60">
          <button
            onClick={() => setActiveTab("current")}
            className={`px-4 py-2 rounded-lg text-xs font-mono font-medium transition-all ${
              activeTab === "current"
                ? "bg-cinema-wine text-cinema-cream shadow-md"
                : "text-cinema-cream/60 hover:text-cinema-cream"
            }`}
          >
            Ближайшая загадка №{secret.number}
          </button>
          <button
            onClick={() => setActiveTab("archive")}
            className={`px-4 py-2 rounded-lg text-xs font-mono font-medium transition-all flex items-center gap-1.5 ${
              activeTab === "archive"
                ? "bg-cinema-wine text-cinema-cream shadow-md"
                : "text-cinema-cream/60 hover:text-cinema-cream"
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span>Архив прошедших разгадок ({PAST_SECRET_SCREENINGS.length})</span>
          </button>
        </div>
        
        <span className="text-xs font-mono text-cinema-cream/40 hidden sm:inline">
          Оригинальная 35-мм плёнка
        </span>
      </div>

      {/* TAB 1: CURRENT MYSTERY */}
      {activeTab === "current" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Mystery Dossier (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            <StudioSpotlightCard className="p-6 sm:p-8 rounded-2xl border-cinema-gold/30">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-cinema-border/50">
                <div>
                  <div className="text-xs font-mono text-cinema-gold uppercase tracking-wider mb-1">
                    Дело № 00{secret.number} · {secret.monthYear}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-cinema-cream">
                    Неизвестный шедевр в 35 миллиметрах
                  </h2>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-mono font-bold text-cinema-gold">{secret.priceRub} ₽</div>
                  <div className="text-[11px] font-mono text-cinema-cream/50">с бокалом вина и клубом</div>
                </div>
              </div>

              {/* Known Parameters Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-6 border-b border-cinema-border/40 font-mono text-xs">
                <div className="p-3 rounded-xl bg-cinema-black/40 border border-cinema-border/40">
                  <div className="text-cinema-cream/40 text-[10px] uppercase">Эпоха</div>
                  <div className="text-cinema-cream font-semibold mt-0.5">{secret.decade}</div>
                </div>
                <div className="p-3 rounded-xl bg-cinema-black/40 border border-cinema-border/40">
                  <div className="text-cinema-cream/40 text-[10px] uppercase">Страна</div>
                  <div className="text-cinema-cream font-semibold mt-0.5">{secret.country}</div>
                </div>
                <div className="p-3 rounded-xl bg-cinema-black/40 border border-cinema-border/40">
                  <div className="text-cinema-cream/40 text-[10px] uppercase">Жанр</div>
                  <div className="text-cinema-cream font-semibold mt-0.5 truncate">{secret.genre}</div>
                </div>
                <div className="p-3 rounded-xl bg-cinema-black/40 border border-cinema-border/40">
                  <div className="text-cinema-cream/40 text-[10px] uppercase">Носитель</div>
                  <div className="text-cinema-gold font-semibold mt-0.5">35-мм архивная плёнка</div>
                </div>
              </div>

              {/* The 3 Clues Section */}
              <div className="py-6 space-y-4">
                <h3 className="text-sm font-mono uppercase tracking-wider text-cinema-cream/80 flex items-center gap-2">
                  <Eye className="w-4 h-4 text-cinema-gold" />
                  <span>3 подсказки куратора (открываются по расписанию):</span>
                </h3>

                {/* Clue 1 */}
                <div className="p-4 rounded-xl bg-cinema-black/50 border border-emerald-500/30 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-emerald-400 font-medium flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Подсказка №1 · Открыта
                    </span>
                    <span className="text-cinema-cream/40">{secret.clue1.unlockDate}</span>
                  </div>
                  <p className="text-sm text-cinema-cream/90 font-serif leading-relaxed italic">
                    «{secret.clue1.text}»
                  </p>
                </div>

                {/* Clue 2 */}
                <div className="p-4 rounded-xl bg-cinema-black/50 border border-emerald-500/30 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-emerald-400 font-medium flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Подсказка №2 · Открыта
                    </span>
                    <span className="text-cinema-cream/40">{secret.clue2.unlockDate}</span>
                  </div>
                  <p className="text-sm text-cinema-cream/90 font-serif leading-relaxed italic">
                    «{secret.clue2.text}»
                  </p>
                </div>

                {/* Clue 3 (Locked) */}
                <div className="p-4 rounded-xl bg-cinema-surface/40 border border-dashed border-cinema-border/60 space-y-2 opacity-80">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-cinema-gold font-medium flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5 animate-spin-slow" /> Подсказка №3 · Засекречено
                    </span>
                    <span className="text-cinema-gold/70">{secret.clue3.unlockDate}</span>
                  </div>
                  <p className="text-sm text-cinema-cream/60 font-sans">
                    {secret.clue3.text}
                  </p>
                </div>
              </div>

              {/* Curator Note */}
              <div className="p-4 rounded-xl bg-cinema-surface/50 border-l-2 border-cinema-gold space-y-1">
                <div className="text-[11px] font-mono uppercase tracking-wider text-cinema-gold">
                  Слово архивиста
                </div>
                <p className="text-xs sm:text-sm text-cinema-cream/80 font-serif italic">
                  {secret.curatorNote}
                </p>
              </div>

              {/* Social Guess Form (Interactive element for community) */}
              <div className="mt-8 pt-6 border-t border-cinema-border/40">
                <h4 className="text-sm font-semibold text-cinema-cream mb-2">
                  Есть гипотеза? Оставьте догадку до сеанса
                </h4>
                <p className="text-xs text-cinema-cream/60 mb-4">
                  Если вы угадаете фильм до того, как погаснет свет, мы подарим вам абонемент на 5 сеансов на киноклубе.
                </p>

                {guessSubmitted ? (
                  <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-xs font-mono text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Ваша версия принята: «{userGuess}». Проверим в зале 5 декабря!</span>
                  </div>
                ) : (
                  <form onSubmit={handleGuessSubmit} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Например: Самурай (Жан-Пьер Мельвиль)..."
                      value={userGuess}
                      onChange={(e) => setUserGuess(e.target.value)}
                      className="flex-1 bg-cinema-black/70 border border-cinema-border/70 rounded-xl px-4 py-2.5 text-xs text-cinema-cream placeholder:text-cinema-cream/30 focus:outline-none focus:border-cinema-gold font-sans"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 bg-cinema-surface hover:bg-cinema-border border border-cinema-border text-xs font-mono text-cinema-cream rounded-xl transition-colors"
                    >
                      Отправить
                    </button>
                  </form>
                )}
              </div>
            </StudioSpotlightCard>
          </div>

          {/* Sidebar Booking & Rules (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Booking Card */}
            <div className="p-6 rounded-2xl bg-cinema-graphite border border-cinema-border/60 shadow-xl space-y-6">
              <div className="space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-cinema-wine">
                  Бронирование вслепую
                </span>
                <h3 className="text-xl font-serif font-bold text-cinema-cream">
                  Занять кресло в зале
                </h3>
                <p className="text-xs text-cinema-cream/60">
                  Один зал, 40 бархатных кресел 1952 года. Никаких приставных стульев.
                </p>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div className="flex justify-between py-2 border-b border-cinema-border/30">
                  <span className="text-cinema-cream/50">Стоимость билета</span>
                  <span className="text-cinema-cream font-bold">{secret.priceRub} ₽</span>
                </div>
                <div className="flex justify-between py-2 border-b border-cinema-border/30">
                  <span className="text-cinema-cream/50">Включено</span>
                  <span className="text-cinema-cream text-right">Показ 35-мм + бокал вина + киноклуб</span>
                </div>
                <div className="flex justify-between py-2 border-b border-cinema-border/30">
                  <span className="text-cinema-cream/50">Свободно мест</span>
                  <span className="text-emerald-400 font-bold">{secret.spotsLeft} из {secret.capacityMax}</span>
                </div>
              </div>

              <HoldToConfirmButton
                label="Забронировать билет (900 ₽)"
                onConfirmed={onBookSecret}
                className="w-full"
              />

              <div className="text-[11px] text-cinema-cream/40 text-center font-mono">
                Защищенная оплата · Электронный билет в личном кабинете
              </div>
            </div>

            {/* Rules of Trust */}
            <div className="p-6 rounded-2xl bg-cinema-surface/40 border border-cinema-border/40 space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-widest text-cinema-gold flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cinema-gold" />
                <span>Правила клуба доверия</span>
              </h4>
              <ul className="space-y-2.5 text-xs text-cinema-cream/70 font-sans">
                {secret.rules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-cinema-gold font-mono font-bold">{idx + 1}.</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ARCHIVE OF PAST SECRET SCREENINGS */}
      {activeTab === "archive" && (
        <div className="space-y-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-serif font-bold text-cinema-cream">
              Летопись скрытых сеансов
            </h2>
            <p className="text-xs sm:text-sm text-cinema-cream/60 mt-1">
              Каждый прошедший показ оставляет след в истории нашего особняка. Посмотрите, какие картины мы показывали с архивных бобин и как проходили разгадки.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PAST_SECRET_SCREENINGS.map((item) => (
              <div
                key={item.id}
                className="group rounded-2xl border border-cinema-border/60 bg-cinema-graphite/70 overflow-hidden flex flex-col hover:border-cinema-gold/40 transition-all duration-300 shadow-lg"
              >
                {/* Poster image container */}
                <div className="relative aspect-[16/10] overflow-hidden bg-cinema-black">
                  <img
                    src={item.posterUrl}
                    alt={item.filmTitleRu}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cinema-graphite via-transparent to-transparent" />
                  
                  <div className="absolute top-3 left-3 px-2 py-1 rounded bg-cinema-black/80 backdrop-blur-md border border-cinema-border/50 text-[10px] font-mono text-cinema-gold">
                    Выпуск №00{item.number}
                  </div>
                  <div className="absolute top-3 right-3 px-2 py-1 rounded bg-emerald-950/80 border border-emerald-500/40 text-[10px] font-mono text-emerald-300">
                    Аншлаг {item.attendancePercent}%
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="text-[11px] font-mono text-cinema-cream/40">{item.dateStr}</div>
                    <h3 className="text-lg font-serif font-bold text-cinema-cream group-hover:text-cinema-gold transition-colors">
                      {item.filmTitleRu}
                    </h3>
                    <div className="text-xs text-cinema-cream/60 font-sans">
                      {item.filmTitleOriginal} ({item.year}), реж. {item.director}
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-cinema-black/40 border border-cinema-border/40 space-y-2 text-xs">
                    <div className="text-[10px] font-mono text-cinema-gold uppercase">Как звучали подсказки:</div>
                    <ul className="space-y-1 text-cinema-cream/70 text-[11px] list-disc list-inside">
                      {item.cluesRecap.map((c, i) => (
                        <li key={i} className="line-clamp-2">{c}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-cinema-border/30 text-xs font-serif italic text-cinema-cream/70">
                    «{item.revealNote}»
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
