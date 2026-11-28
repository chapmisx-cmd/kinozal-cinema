"use client";

import React from "react";
import Image from "next/image";
import { TrainingSession } from "@/data/opora";
import { X, Check, ShieldAlert } from "lucide-react";

interface SessionDetailsModalProps {
  session: TrainingSession | null;
  isOpen: boolean;
  onClose: () => void;
  onBookSession: (session: TrainingSession) => void;
}

export function SessionDetailsModal({
  session,
  isOpen,
  onClose,
  onBookSession,
}: SessionDetailsModalProps) {
  if (!isOpen || !session) return null;

  const isFull = session.spotsLeft <= 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-sage-100 dark:bg-sage-950 px-2.5 py-0.5 text-[11px] font-semibold text-sage-800 dark:text-sage-200">
                {session.directionLabel}
              </span>
              <span className="text-xs text-muted-foreground">• {session.levelLabel}</span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-foreground">
              {session.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-muted-foreground hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Key Parameters Matrix */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="rounded-xl border border-border bg-secondary/30 p-3">
            <span className="text-[10px] text-muted-foreground uppercase block font-medium">Время:</span>
            <span className="font-mono text-sm font-bold text-foreground mt-0.5 block">{session.timeStart} – {session.timeEnd}</span>
            <span className="text-[11px] text-muted-foreground">{session.durationMin} минут</span>
          </div>

          <div className="rounded-xl border border-border bg-secondary/30 p-3">
            <span className="text-[10px] text-muted-foreground uppercase block font-medium">Локация:</span>
            <span className="font-medium text-xs text-foreground mt-0.5 block">{session.room}</span>
            <span className="text-[11px] text-muted-foreground">до {session.capacityMax} чел.</span>
          </div>

          <div className="rounded-xl border border-border bg-secondary/30 p-3">
            <span className="text-[10px] text-muted-foreground uppercase block font-medium">Свободно:</span>
            <span className={`font-mono text-sm font-bold mt-0.5 block ${isFull ? "text-zinc-500" : "text-emerald-700 dark:text-emerald-400"}`}>
              {isFull ? "0 мест" : `${session.spotsLeft} мест`}
            </span>
            <span className="text-[11px] text-muted-foreground">из {session.capacityMax}</span>
          </div>

          <div className="rounded-xl border border-border bg-secondary/30 p-3">
            <span className="text-[10px] text-muted-foreground uppercase block font-medium">Разово:</span>
            <span className="font-mono text-sm font-bold text-foreground mt-0.5 block">{session.priceSingleRub} ₽</span>
            <span className="text-[11px] text-muted-foreground">или абонемент</span>
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="space-y-4 text-xs font-sans">
          
          {/* Description */}
          <div className="space-y-1.5">
            <span className="font-serif text-sm font-bold text-foreground block">
              О тренировке
            </span>
            <p className="text-muted-foreground leading-relaxed">
              {session.description}
            </p>
          </div>

          {/* For whom */}
          <div className="space-y-1.5">
            <span className="font-serif text-sm font-bold text-foreground block">
              Для кого и какой уровень нужен
            </span>
            <p className="text-muted-foreground leading-relaxed">
              {session.whoIsItFor}
            </p>
          </div>

          {/* What to bring */}
          <div className="space-y-2">
            <span className="font-serif text-sm font-bold text-foreground block">
              Что взять с собой
            </span>
            <ul className="space-y-1.5 text-muted-foreground">
              {session.whatToBring.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-sage-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Trainer Profile Card */}
          <div className="rounded-xl border border-border bg-secondary/40 p-4 flex items-center gap-4">
            <Image
              src={session.trainer.photoUrl}
              alt={session.trainer.name}
              width={56}
              height={56}
              unoptimized
              className="h-14 w-14 rounded-full object-cover border border-border"
            />
            <div className="space-y-0.5">
              <span className="text-[10px] text-muted-foreground uppercase block">Ведет занятие:</span>
              <h4 className="font-serif text-base font-bold text-foreground">{session.trainer.name}</h4>
              <p className="text-[11px] text-muted-foreground">{session.trainer.role}</p>
            </div>
          </div>

          {/* Honest Cancellation Protocol as REQUIRED */}
          <div className="rounded-xl border border-terracotta-200 bg-terracotta-50/70 dark:bg-terracotta-950/30 p-4 text-terracotta-900 dark:text-terracotta-200 space-y-1.5">
            <div className="flex items-center gap-1.5 font-bold text-xs">
              <ShieldAlert className="h-4 w-4 text-terracotta-600" />
              <span>Правила честной отмены (без мелкого шрифта):</span>
            </div>
            <p className="text-xs leading-relaxed text-terracotta-800/90 dark:text-terracotta-300">
              «Отмена брони — не позднее чем за 3 часа. Иначе списывается занятие из абонемента». У нас мини-группы на 6–8 человек, поэтому не занятый вовремя слот не достанется человеку из листа ожидания.
            </p>
          </div>

        </div>

        {/* CTA Footer */}
        <div className="pt-2 border-t border-border flex items-center justify-between gap-4">
          <div>
            <span className="text-[10px] text-muted-foreground uppercase block">Стоимость:</span>
            <span className="font-mono text-lg font-bold text-foreground">
              {session.priceSingleRub} ₽ <span className="text-xs font-normal text-muted-foreground">/ разовое</span>
            </span>
          </div>

          <button
            type="button"
            disabled={isFull}
            onClick={() => {
              onClose();
              onBookSession(session);
            }}
            className={`rounded-xl px-6 py-3 text-xs font-semibold transition-all ${
              isFull
                ? "bg-secondary text-muted-foreground cursor-not-allowed"
                : "bg-sage-700 text-white hover:bg-sage-800 shadow-sm"
            }`}
          >
            {isFull ? "Мест нет" : "Записаться на это время"}
          </button>
        </div>

      </div>
    </div>
  );
}
