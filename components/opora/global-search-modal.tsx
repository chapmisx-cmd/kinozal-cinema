"use client";

import React, { useState, useMemo } from "react";
import { TrainingSession, Trainer, BlogArticle } from "@/data/opora";
import { Search, X, ArrowRight } from "lucide-react";

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessions: TrainingSession[];
  trainers: Trainer[];
  articles: BlogArticle[];
  onSelectSession: (session: TrainingSession) => void;
  onSelectTrainer: (trainerId: string) => void;
  onSelectArticle: (article: BlogArticle) => void;
}

export function GlobalSearchModal({
  isOpen,
  onClose,
  sessions,
  trainers,
  articles,
  onSelectSession,
  onSelectTrainer,
  onSelectArticle,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState("");

  const trimmed = query.trim().toLowerCase();

  const matchingSessions = useMemo(() => {
    if (!trimmed) return [];
    return sessions.filter(
      (s) =>
        s.title.toLowerCase().includes(trimmed) ||
        s.directionLabel.toLowerCase().includes(trimmed) ||
        s.room.toLowerCase().includes(trimmed) ||
        s.trainer.name.toLowerCase().includes(trimmed)
    );
  }, [sessions, trimmed]);

  const matchingTrainers = useMemo(() => {
    if (!trimmed) return [];
    return trainers.filter(
      (t) =>
        t.name.toLowerCase().includes(trimmed) ||
        t.role.toLowerCase().includes(trimmed) ||
        t.directionLabels.some((l) => l.toLowerCase().includes(trimmed))
    );
  }, [trainers, trimmed]);

  const matchingArticles = useMemo(() => {
    if (!trimmed) return [];
    return articles.filter(
      (a) =>
        a.title.toLowerCase().includes(trimmed) ||
        a.category.toLowerCase().includes(trimmed) ||
        a.excerpt.toLowerCase().includes(trimmed)
    );
  }, [articles, trimmed]);

  if (!isOpen) return null;

  const hasResults =
    matchingSessions.length > 0 ||
    matchingTrainers.length > 0 ||
    matchingArticles.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className="relative w-full max-w-xl max-h-[80vh] overflow-y-auto rounded-2xl border border-border bg-card p-5 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input Bar */}
        <div className="flex items-center gap-3 border-b border-border pb-3">
          <Search className="h-5 w-5 text-muted-foreground shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Поиск по тренировкам, тренерам, статьям..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm font-medium text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-muted-foreground hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Results */}
        {!trimmed ? (
          <div className="py-6 text-center text-xs text-muted-foreground">
            Введите направление (например: «йога», «TRX», «пилатес») или имя тренера.
          </div>
        ) : !hasResults ? (
          <div className="py-6 text-center text-xs text-muted-foreground">
            По запросу «{query}» ничего не найдено.
          </div>
        ) : (
          <div className="space-y-4 text-xs divide-y divide-border/60">
            
            {/* Sessions */}
            {matchingSessions.length > 0 && (
              <div className="space-y-2 pt-2">
                <span className="font-semibold text-muted-foreground uppercase text-[10px] block">
                  Тренировки в расписании ({matchingSessions.length}):
                </span>
                {matchingSessions.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectSession(s);
                    }}
                    className="w-full rounded-lg p-2.5 text-left hover:bg-secondary flex items-center justify-between transition-colors"
                  >
                    <div>
                      <div className="font-semibold text-foreground text-xs">{s.title}</div>
                      <div className="text-[11px] text-muted-foreground font-mono">
                        {s.dayLabel} • {s.timeStart} • {s.trainer.name}
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                  </button>
                ))}
              </div>
            )}

            {/* Trainers */}
            {matchingTrainers.length > 0 && (
              <div className="space-y-2 pt-3">
                <span className="font-semibold text-muted-foreground uppercase text-[10px] block">
                  Тренеры ({matchingTrainers.length}):
                </span>
                {matchingTrainers.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectTrainer(t.id);
                    }}
                    className="w-full rounded-lg p-2.5 text-left hover:bg-secondary flex items-center justify-between transition-colors"
                  >
                    <div>
                      <div className="font-semibold text-foreground text-xs">{t.name}</div>
                      <div className="text-[11px] text-muted-foreground">{t.role}</div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                  </button>
                ))}
              </div>
            )}

            {/* Articles */}
            {matchingArticles.length > 0 && (
              <div className="space-y-2 pt-3">
                <span className="font-semibold text-muted-foreground uppercase text-[10px] block">
                  Статьи блога ({matchingArticles.length}):
                </span>
                {matchingArticles.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectArticle(a);
                    }}
                    className="w-full rounded-lg p-2.5 text-left hover:bg-secondary flex items-center justify-between transition-colors"
                  >
                    <div>
                      <div className="font-semibold text-foreground text-xs">{a.title}</div>
                      <div className="text-[11px] text-muted-foreground">{a.category} • {a.readTime}</div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                  </button>
                ))}
              </div>
            )}

          </div>
        )}
      </div>
    </div>
  );
}
