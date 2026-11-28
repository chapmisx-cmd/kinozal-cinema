"use client";

import React, { useState } from "react";
import { X, Calendar, Clock, Film, Volume2, UserCheck, CheckCircle2, Share2, Sparkles, AlertCircle, Ticket } from "lucide-react";
import { FilmItem } from "@/data/kinozal";
import { HoldToConfirmButton } from "@/components/visual/hold-to-confirm-button";

interface FilmModalProps {
  film: FilmItem | null;
  isOpen: boolean;
  onClose: () => void;
  onBook: (film: FilmItem) => void;
}

export function FilmModal({ film, isOpen, onClose, onBook }: FilmModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !film) return null;

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-cinema-graphite border border-cinema-gold/30 rounded-2xl shadow-2xl z-10 custom-scrollbar my-auto p-1 sm:p-2">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-cinema-black/70 hover:bg-cinema-wine border border-cinema-border/50 text-cinema-cream transition-colors"
          aria-label="Закрыть"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          {/* Left Column: Film Poster with Technical Badges (5 cols) */}
          <div className="md:col-span-5 bg-cinema-black relative p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-cinema-border/50">
            <div className="relative aspect-[2/3] w-full rounded-xl overflow-hidden shadow-2xl border border-cinema-border/40">
              <img
                src={film.posterUrl}
                alt={film.titleRu}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <div className="absolute top-3 left-3 px-2 py-1 rounded bg-cinema-wine font-mono text-[10px] font-bold tracking-wider text-cinema-cream uppercase">
                {film.carrierBadge}
              </div>

              <div className="absolute top-3 right-3 px-2 py-1 rounded bg-cinema-black/80 font-mono text-[10px] text-cinema-cream border border-cinema-border/40">
                {film.ageRating}
              </div>

              <div className="absolute bottom-3 left-3 right-3 text-cinema-cream">
                <div className="text-[11px] font-mono text-cinema-gold/90">{film.language} · {film.subtitles}</div>
                <div className="text-xs text-cinema-cream/70 font-sans mt-0.5">{film.hallName} · {film.hallSpecs}</div>
              </div>
            </div>

            {/* Carrier Specs */}
            <div className="mt-6 p-4 rounded-xl bg-cinema-surface/50 border border-cinema-border/40 space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-wider text-cinema-gold flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5" />
                <span>Физический носитель сеанса</span>
              </div>
              <div className="text-xs font-semibold text-cinema-cream font-mono">
                {film.carrierLabel}
              </div>
              <p className="text-[11px] text-cinema-cream/60 leading-relaxed font-sans">
                {film.carrierDetails}
              </p>
            </div>
          </div>

          {/* Right Column: Curator Text & Details (7 cols) */}
          <div className="md:col-span-7 p-6 sm:p-8 space-y-6">
            {/* Header info */}
            <div className="space-y-2 border-b border-cinema-border/40 pb-5">
              <div className="flex items-center gap-2 text-xs font-mono text-cinema-gold">
                <span>{film.country}, {film.year}</span>
                <span>·</span>
                <span>{film.durationMin} минут</span>
                <span>·</span>
                <span>{film.genre.join(", ")}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-cinema-cream">
                {film.titleRu}
              </h2>
              <div className="text-sm font-sans text-cinema-cream/60 italic">
                {film.titleOriginal} — Режиссёр: {film.director}
              </div>

              {/* Session pill */}
              <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-mono">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cinema-wine/30 border border-cinema-wine/60 text-cinema-cream">
                  <Calendar className="w-3.5 h-3.5 text-cinema-gold" />
                  <span>{film.dayLabel}</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cinema-surface border border-cinema-border text-cinema-cream">
                  <Clock className="w-3.5 h-3.5 text-cinema-gold" />
                  <span>{film.timeStart} — {film.timeEnd}</span>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-cinema-black/40 text-emerald-400 font-bold border border-emerald-500/20">
                  {film.spotsLeft} из {film.capacityMax} мест
                </div>
              </div>
            </div>

            {/* Curator Section */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src={film.curator.avatarUrl}
                  alt={film.curator.name}
                  className="w-10 h-10 rounded-full object-cover border border-cinema-gold/40"
                />
                <div>
                  <div className="text-xs font-mono text-cinema-gold uppercase tracking-wider">
                    Кураторский комментарий
                  </div>
                  <div className="text-sm font-bold text-cinema-cream font-serif">
                    {film.curator.name} <span className="text-xs font-normal text-cinema-cream/50">({film.curator.role})</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-cinema-black/40 border border-cinema-border/50 text-xs sm:text-sm text-cinema-cream/90 font-serif leading-relaxed italic">
                {film.curatorText.startsWith("«") ? film.curatorText : `«${film.curatorText}»`}
              </div>
            </div>

            {/* Why Watch Now & Context */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3.5 rounded-xl bg-cinema-surface/40 border border-cinema-border/40 space-y-1.5">
                <div className="text-[10px] font-mono uppercase text-cinema-gold font-bold">
                  Почему смотрим сейчас
                </div>
                <p className="text-xs text-cinema-cream/70 font-sans leading-relaxed">
                  {film.whyWatchNow}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-cinema-surface/40 border border-cinema-border/40 space-y-1.5">
                <div className="text-[10px] font-mono uppercase text-cinema-gold font-bold">
                  Что смотреть до и после
                </div>
                <div className="text-xs text-cinema-cream/70 space-y-1 font-sans">
                  <div><span className="text-cinema-cream/40 font-mono">До:</span> {film.watchBeforeAndAfter.before}</div>
                  <div><span className="text-cinema-cream/40 font-mono">После:</span> {film.watchBeforeAndAfter.after}</div>
                </div>
              </div>
            </div>

            {/* Discussion Info if applicable */}
            {film.hasDiscussion && (
              <div className="p-4 rounded-xl bg-gradient-to-r from-cinema-wine/30 to-cinema-surface border border-cinema-wine/50 space-y-1.5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-red-200 font-bold flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-cinema-gold" />
                  <span>Киноклуб после показа (включено в билет)</span>
                </div>
                <p className="text-xs text-cinema-cream/80">
                  Модератор: <span className="text-cinema-cream font-medium">{film.discussionModerator}</span>. {film.discussionDetails}
                </p>
              </div>
            )}

            {/* Booking Action */}
            <div className="pt-4 border-t border-cinema-border/40 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <div className="text-2xl font-mono font-bold text-cinema-gold">
                  {film.priceRub} ₽
                </div>
                <div className="text-[11px] text-cinema-cream/40 font-mono">
                  1 место в зале на 40 зрителей
                </div>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={handleShare}
                  className="p-3 rounded-xl bg-cinema-surface hover:bg-cinema-border border border-cinema-border text-cinema-cream transition-colors text-xs font-mono flex items-center gap-1.5"
                  title="Скопировать ссылку на фильм"
                >
                  <Share2 className="w-4 h-4" />
                  <span className="hidden sm:inline">{copied ? "Скопировано!" : "Поделиться"}</span>
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onBook(film);
                  }}
                  className="flex-1 sm:flex-none px-6 py-3 rounded-xl bg-cinema-wine hover:bg-cinema-wine/80 text-cinema-cream font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-lg hover:shadow-cinema-wine/30 flex items-center justify-center gap-2"
                >
                  <Ticket className="w-4 h-4" />
                  <span>Купить билет ({film.priceRub} ₽)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
