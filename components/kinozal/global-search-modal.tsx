"use client";

import React, { useState } from "react";
import { Search, X, Film, Calendar, ArrowRight } from "lucide-react";
import { FILMS_DATABASE, FilmItem, BLOG_STORIES } from "@/data/kinozal";

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectFilm: (film: FilmItem) => void;
}

export function GlobalSearchModal({ isOpen, onClose, onSelectFilm }: GlobalSearchModalProps) {
  const [query, setQuery] = useState("");

  if (!isOpen) return null;

  const filteredFilms = query.trim()
    ? FILMS_DATABASE.filter(
        (f) =>
          f.titleRu.toLowerCase().includes(query.toLowerCase()) ||
          f.titleOriginal.toLowerCase().includes(query.toLowerCase()) ||
          f.director.toLowerCase().includes(query.toLowerCase()) ||
          f.curator.name.toLowerCase().includes(query.toLowerCase()) ||
          f.carrierLabel.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-xl bg-cinema-graphite border border-cinema-gold/40 rounded-2xl shadow-2xl overflow-hidden space-y-4 p-4 sm:p-6">
        <div className="flex items-center gap-3 border-b border-cinema-border/50 pb-3">
          <Search className="w-5 h-5 text-cinema-gold" />
          <input
            type="text"
            autoFocus
            placeholder="Поиск по названию фильма, режиссёру или носителю..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm text-cinema-cream placeholder:text-cinema-cream/40 focus:outline-none font-sans"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-cinema-surface text-cinema-cream/60 hover:text-cinema-cream"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto space-y-2 custom-scrollbar">
          {query.trim() === "" ? (
            <div className="py-6 text-center text-xs font-mono text-cinema-cream/40">
              Попробуйте ввести: «Персона», «Тарковский», «35 мм», «Хичкок»
            </div>
          ) : filteredFilms.length === 0 ? (
            <div className="py-6 text-center text-xs font-mono text-cinema-cream/40">
              По вашему запросу ничего не найдено
            </div>
          ) : (
            filteredFilms.map((film) => (
              <div
                key={film.id}
                onClick={() => {
                  onSelectFilm(film);
                  onClose();
                }}
                className="p-3 rounded-xl bg-cinema-surface/40 hover:bg-cinema-surface border border-cinema-border/30 hover:border-cinema-gold/40 flex items-center justify-between gap-4 cursor-pointer transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-14 rounded overflow-hidden bg-cinema-black flex-shrink-0">
                    <img src={film.posterUrl} alt={film.titleRu} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-sm font-serif font-bold text-cinema-cream">
                      {film.titleRu} ({film.year})
                    </div>
                    <div className="text-xs text-cinema-cream/60 font-sans">
                      {film.director} · <span className="font-mono text-cinema-gold">{film.carrierBadge}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right text-xs font-mono">
                  <div className="text-cinema-cream">{film.dayLabel.split(",")[0]}</div>
                  <div className="text-cinema-gold">{film.priceRub} ₽</div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
