"use client";

import React, { useState } from "react";
import { TrainingSession, TRAINERS } from "@/data/opora";
import { X, Shield, Check, CreditCard, Snowflake } from "lucide-react";

interface AdminCmsModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessions: TrainingSession[];
  onToggleCancelSession: (sessionId: string) => void;
  onUpdateSpots: (sessionId: string, newSpots: number) => void;
  onCreateSession: (newSession: TrainingSession) => void;
}

export function AdminCmsModal({
  isOpen,
  onClose,
  sessions,
  onToggleCancelSession,
  onUpdateSpots,
  onCreateSession,
}: AdminCmsModalProps) {
  const [activeTab, setActiveTab] = useState<"sessions" | "new-session" | "reception">("sessions");
  
  // New session state
  const [newTitle, setNewTitle] = useState("");
  const [newDirection, setNewDirection] = useState<"yoga" | "pilates" | "stretching" | "strength" | "hiit" | "barre">("pilates");
  const [newTimeStart, setNewTimeStart] = useState("10:00");
  const [newTrainerId, setNewTrainerId] = useState(TRAINERS[0].id);
  const [newRoom, setNewRoom] = useState<"Зал 1: Светлый" | "Зал 2: Силовой">("Зал 1: Светлый");
  const [newCapacity, setNewCapacity] = useState(8);

  // Reception client simulation state
  const [clientPhone, setClientPhone] = useState("+7 (916) 420-19-88");
  const [clientStatusMessage, setClientStatusMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trainer = TRAINERS.find((t) => t.id === newTrainerId) || TRAINERS[0];
    
    // Compute timeEnd
    const newDuration = 55;
    const [h, m] = newTimeStart.split(":").map(Number);
    const totalMinutes = h * 60 + m + newDuration;
    const endH = Math.floor(totalMinutes / 60) % 24;
    const endM = totalMinutes % 60;
    const timeEndStr = `${String(endH).padStart(2, "0")}:${String(endM).padStart(2, "0")}`;

    const created: TrainingSession = {
      id: "session-" + Date.now(),
      title: newTitle || `Группа: ${newDirection.toUpperCase()}`,
      direction: newDirection,
      directionLabel: newDirection === "yoga" ? "Йога" : newDirection === "pilates" ? "Пилатес" : newDirection === "strength" ? "Силовые" : "Стретчинг",
      level: "intermediate",
      levelLabel: "Для всех",
      dateStr: "2026-11-28",
      dayLabel: "Сегодня, 28 ноя",
      timeStart: newTimeStart,
      timeEnd: timeEndStr,
      durationMin: newDuration,
      timeOfDay: h < 12 ? "morning" : h < 17 ? "day" : "evening",
      trainer,
      room: newRoom,
      capacityMax: newCapacity,
      spotsLeft: newCapacity,
      priceSingleRub: 1300,
      description: "Новая тренировка добавлена администратором с мобильного пульта ресепшена.",
      whoIsItFor: "Для всех желающих.",
      whatToBring: ["Спортивная форма, сменная обувь / носки"],
      cancelPolicy: "Отмена за 3 часа.",
    };

    onCreateSession(created);
    setNewTitle("");
    setActiveTab("sessions");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-sage-700 text-white flex items-center justify-center">
              <Shield className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-foreground">
                Ресепшен & Управление студией
              </h3>
              <span className="text-[10px] text-muted-foreground uppercase font-medium">
                Мобильная админка дежурного администратора
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-muted-foreground hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Admin Tabs */}
        <div className="grid grid-cols-3 gap-2 text-xs">
          <button
            type="button"
            onClick={() => setActiveTab("sessions")}
            className={`py-2 px-3 rounded-lg font-medium transition-colors ${
              activeTab === "sessions"
                ? "bg-sage-700 text-white"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            Управление группами
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("new-session")}
            className={`py-2 px-3 rounded-lg font-medium transition-colors ${
              activeTab === "new-session"
                ? "bg-sage-700 text-white"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            + Добавить слот
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("reception")}
            className={`py-2 px-3 rounded-lg font-medium transition-colors ${
              activeTab === "reception"
                ? "bg-sage-700 text-white"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            Продажа / Заморозка
          </button>
        </div>

        {/* Tab 1: Manage Sessions & Spots */}
        {activeTab === "sessions" && (
          <div className="space-y-3">
            <span className="text-[11px] text-muted-foreground uppercase font-semibold block">
              Слоты на сегодня и завтра (лимиты мест и экстренное закрытие):
            </span>

            <div className="space-y-2.5 max-h-[50vh] overflow-y-auto pr-1">
              {sessions.map((s) => (
                <div
                  key={s.id}
                  className={`rounded-xl border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs transition-colors ${
                    s.isCancelled
                      ? "border-red-300 bg-red-50/50 dark:bg-red-950/20 opacity-75"
                      : "border-border bg-secondary/30"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 font-mono">
                      <span className="font-bold text-foreground">{s.timeStart} – {s.timeEnd}</span>
                      <span className="text-muted-foreground">• {s.dayLabel}</span>
                      {s.isCancelled && (
                        <span className="text-[10px] bg-red-600 text-white font-bold px-2 py-0.5 rounded">
                          ЗАНЯТИЕ ОТМЕНЕНО
                        </span>
                      )}
                    </div>
                    <div className="font-semibold text-foreground">{s.title}</div>
                    <div className="text-[11px] text-muted-foreground">
                      {s.trainer.name} • {s.room}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-border/60 justify-between">
                    {/* Spot adjuster */}
                    <div className="flex items-center gap-1.5 font-mono">
                      <span className="text-[10px] text-muted-foreground uppercase">Мест:</span>
                      <button
                        type="button"
                        onClick={() => onUpdateSpots(s.id, Math.max(0, s.spotsLeft - 1))}
                        className="h-7 w-7 rounded bg-secondary hover:bg-border text-foreground font-bold flex items-center justify-center border border-border"
                      >
                        -
                      </button>
                      <span className="font-bold text-foreground w-5 text-center">{s.spotsLeft}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateSpots(s.id, Math.min(s.capacityMax, s.spotsLeft + 1))}
                        className="h-7 w-7 rounded bg-secondary hover:bg-border text-foreground font-bold flex items-center justify-center border border-border"
                      >
                        +
                      </button>
                    </div>

                    {/* Cancel / Revive toggle with automatic client SMS notice */}
                    <button
                      type="button"
                      onClick={() => onToggleCancelSession(s.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        s.isCancelled
                          ? "bg-emerald-600 text-white hover:bg-emerald-700"
                          : "bg-red-600 text-white hover:bg-red-700"
                      }`}
                    >
                      {s.isCancelled ? "Восстановить" : "Отменить (SMS клиентам)"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Create New Slot */}
        {activeTab === "new-session" && (
          <form onSubmit={handleCreateSubmit} className="space-y-3.5 text-xs">
            <div>
              <label className="font-medium text-muted-foreground uppercase text-[10px] block mb-1">
                Название тренировки *
              </label>
              <input
                type="text"
                required
                placeholder="Например: Дневной Пилатес Реформер"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full rounded-lg border border-border bg-secondary px-3.5 py-2 text-foreground focus:outline-none focus:border-sage-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-medium text-muted-foreground uppercase text-[10px] block mb-1">
                  Направление:
                </label>
                <select
                  value={newDirection}
                  onChange={(e) => setNewDirection(e.target.value as "yoga" | "pilates" | "stretching" | "strength" | "hiit" | "barre")}
                  className="w-full rounded-lg border border-border bg-secondary p-2 text-foreground focus:outline-none"
                >
                  <option value="pilates">Пилатес</option>
                  <option value="yoga">Йога</option>
                  <option value="stretching">Стретчинг</option>
                  <option value="strength">Силовые</option>
                  <option value="hiit">HIIT</option>
                  <option value="barre">Барре</option>
                </select>
              </div>

              <div>
                <label className="font-medium text-muted-foreground uppercase text-[10px] block mb-1">
                  Время начала:
                </label>
                <input
                  type="time"
                  required
                  value={newTimeStart}
                  onChange={(e) => setNewTimeStart(e.target.value)}
                  className="w-full rounded-lg border border-border bg-secondary p-2 text-foreground focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-medium text-muted-foreground uppercase text-[10px] block mb-1">
                  Зал:
                </label>
                <select
                  value={newRoom}
                  onChange={(e) => {
                    const room = e.target.value as "Зал 1: Светлый" | "Зал 2: Силовой";
                    setNewRoom(room);
                    setNewCapacity(room === "Зал 1: Светлый" ? 8 : 6);
                  }}
                  className="w-full rounded-lg border border-border bg-secondary p-2 text-foreground focus:outline-none"
                >
                  <option value="Зал 1: Светлый">Зал 1: Светлый (до 8 чел)</option>
                  <option value="Зал 2: Силовой">Зал 2: Силовой (до 6 чел)</option>
                </select>
              </div>

              <div>
                <label className="font-medium text-muted-foreground uppercase text-[10px] block mb-1">
                  Тренер:
                </label>
                <select
                  value={newTrainerId}
                  onChange={(e) => setNewTrainerId(e.target.value)}
                  className="w-full rounded-lg border border-border bg-secondary p-2 text-foreground focus:outline-none"
                >
                  {TRAINERS.map((t) => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-sage-700 py-3 text-xs font-semibold text-white hover:bg-sage-800 shadow-sm transition-colors mt-2"
            >
              Опубликовать слот в расписание
            </button>
          </form>
        )}

        {/* Tab 3: Reception Desk (Sell pass, mark visit, quick freeze) */}
        {activeTab === "reception" && (
          <div className="space-y-4 text-xs">
            <div className="space-y-2">
              <label className="font-medium text-muted-foreground uppercase text-[10px] block">
                Быстрый поиск клиента по номеру телефона:
              </label>
              <div className="flex gap-2">
                <input
                  type="tel"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="w-full rounded-lg border border-border bg-secondary px-3.5 py-2 font-mono text-foreground"
                />
                <button
                  type="button"
                  onClick={() => setClientStatusMessage("Клиент найден: Анна Смирнова (Абонемент на 8 занятий, остаток: 5)")}
                  className="rounded-lg bg-secondary px-4 py-2 font-semibold text-foreground hover:bg-border"
                >
                  Найти
                </button>
              </div>
            </div>

            {clientStatusMessage && (
              <div className="rounded-xl border border-sage-300 bg-sage-50 dark:bg-sage-950 p-3.5 text-sage-900 dark:text-sage-200">
                {clientStatusMessage}
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => setClientStatusMessage("✓ Отметка посещения проставлена. Списано 1 занятие с абонемента.")}
                className="rounded-xl border border-border bg-secondary/80 p-3 text-left hover:bg-sage-100 dark:hover:bg-sage-950 transition-colors"
              >
                <div className="flex items-center gap-1.5 font-bold text-foreground">
                  <Check className="h-4 w-4 text-emerald-600" />
                  <span>Отметить визит</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-0.5">Списать тренировку с баланса</p>
              </button>

              <button
                type="button"
                onClick={() => setClientStatusMessage("✓ Абонемент заморожен на 7 дней в программе ресепшена.")}
                className="rounded-xl border border-border bg-secondary/80 p-3 text-left hover:bg-sage-100 dark:hover:bg-sage-950 transition-colors"
              >
                <div className="flex items-center gap-1.5 font-bold text-foreground">
                  <Snowflake className="h-4 w-4 text-blue-600" />
                  <span>Заморозка</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-0.5">По просьбе клиента на стойке</p>
              </button>

              <button
                type="button"
                onClick={() => setClientStatusMessage("✓ Абонемент на 8 занятий успешно продан и фискализирован.")}
                className="rounded-xl border border-border bg-secondary/80 p-3 text-left hover:bg-sage-100 dark:hover:bg-sage-950 transition-colors col-span-2"
              >
                <div className="flex items-center gap-1.5 font-bold text-foreground">
                  <CreditCard className="h-4 w-4 text-sage-700" />
                  <span>Продать абонемент на стойке (Терминал / Наличные)</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-0.5">Печать чека и мгновенное начисление на номер телефона</p>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
