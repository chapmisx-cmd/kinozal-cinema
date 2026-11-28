"use client";

import React, { useState } from "react";
import { TrainingSession } from "@/data/opora";
import { X, CheckCircle2, ShieldCheck } from "lucide-react";
import { SlideToBook } from "@/components/visual/slide-to-book";

interface BookingModalProps {
  session: TrainingSession | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirmBooking: (session: TrainingSession, name: string, phone: string) => void;
  userPhone: string;
  userName: string;
  userPassRemaining: number;
}

export function BookingModal({
  session,
  isOpen,
  onClose,
  onConfirmBooking,
  userPhone,
  userName,
  userPassRemaining,
}: BookingModalProps) {
  const [name, setName] = useState(userName || "");
  const [phone, setPhone] = useState(userPhone || "");
  const [smsCode, setSmsCode] = useState("");
  const [isSmsSent, setIsSmsSent] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen || !session) return null;

  const isLoggedClient = userPhone && userPhone.length > 5;

  const handleRequestSms = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    setIsSmsSent(true);
    setSmsCode("7842"); // Auto-fill demo SMS code
  };

  const handleCompleteBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    onConfirmBooking(session, name, phone);
  };

  const handleQuickOneClick = () => {
    setIsSuccess(true);
    onConfirmBooking(session, userName || "Постоянный клиент", userPhone);
  };

  const handleCloseAll = () => {
    setIsSuccess(false);
    setIsSmsSent(false);
    setSmsCode("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className="relative w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-border">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-sage-600" />
            <span className="font-serif text-lg font-bold text-foreground">
              {isSuccess ? "Запись подтверждена" : "Запись на занятие"}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCloseAll}
            className="rounded-md p-1.5 text-muted-foreground hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        {isSuccess ? (
          <div className="text-center space-y-4 py-2">
            <div className="mx-auto h-12 w-12 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
              <CheckCircle2 className="h-7 w-7" />
            </div>

            <div className="space-y-1">
              <h3 className="font-serif text-xl font-bold text-foreground">
                Ждем вас на тренировке!
              </h3>
              <p className="text-xs text-muted-foreground font-sans">
                Слот забронирован. SMS-напоминание и адрес отправлены на {phone || userPhone}.
              </p>
            </div>

            {/* Session snapshot card */}
            <div className="rounded-xl border border-border bg-secondary/40 p-4 text-left text-xs space-y-2">
              <div className="flex justify-between font-medium">
                <span className="text-muted-foreground">Тренировка:</span>
                <span className="text-foreground">{session.title}</span>
              </div>
              <div className="flex justify-between font-medium">
                <span className="text-muted-foreground">Дата & Время:</span>
                <span className="text-foreground font-mono">{session.dayLabel}, {session.timeStart} – {session.timeEnd}</span>
              </div>
              <div className="flex justify-between font-medium">
                <span className="text-muted-foreground">Зал & Тренер:</span>
                <span className="text-foreground">{session.room} • {session.trainer.name}</span>
              </div>
              <div className="flex justify-between font-medium border-t border-border/80 pt-2 text-sage-800 dark:text-sage-200">
                <span>Оплата:</span>
                <span>
                  {userPassRemaining > 0
                    ? `Списано 1 занятие (осталось ${userPassRemaining - 1})`
                    : `Разово при входе — ${session.priceSingleRub} ₽`}
                </span>
              </div>
            </div>

            {/* Rule reminder */}
            <div className="rounded-lg bg-secondary/80 p-3 text-[11px] text-muted-foreground text-left">
              <strong>Правило честной отмены:</strong> Отменить запись без списания можно за 3 часа в личном кабинете. Пожалуйста, приходите за 10 минут, чтобы переодеться без спешки.
            </div>

            <button
              type="button"
              onClick={handleCloseAll}
              className="w-full rounded-xl bg-sage-700 py-3 text-xs font-semibold text-white hover:bg-sage-800 shadow-sm transition-colors"
            >
              Отлично, вернуться к расписанию
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            
            {/* Session Summary Card */}
            <div className="rounded-xl border border-border bg-secondary/40 p-3.5 space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-sage-700 uppercase text-[10px] tracking-wide">
                  {session.directionLabel} • {session.levelLabel}
                </span>
                <span className="font-mono text-emerald-700 dark:text-emerald-400 font-medium">
                  {session.spotsLeft} мест свободно
                </span>
              </div>
              <h4 className="font-serif text-base font-bold text-foreground">
                {session.title}
              </h4>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground text-[11px]">
                <span>{session.dayLabel}</span>
                <span>{session.timeStart} ({session.durationMin} мин)</span>
                <span>{session.room}</span>
              </div>
            </div>

            {/* Mode 1: Logged in one-click booking */}
            {isLoggedClient ? (
              <div className="space-y-4">
                <div className="rounded-xl border border-sage-200 bg-sage-50/70 dark:bg-sage-950/40 p-4 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">Клиент: {userName}</span>
                    <span className="font-mono text-muted-foreground">{userPhone}</span>
                  </div>
                  <div className="flex items-center justify-between text-sage-800 dark:text-sage-200 font-semibold border-t border-sage-200/60 dark:border-sage-800/60 pt-2">
                    <span>Остаток в абонементе:</span>
                    <span>{userPassRemaining} тренировок</span>
                  </div>
                </div>

                <div className="pt-2">
                  <SlideToBook
                    onConfirm={handleQuickOneClick}
                    label="Сдвиньте для подтверждения в 1 клик"
                    confirmingLabel="Бронирование места..."
                    doneLabel="Запись подтверждена!"
                  />
                </div>
              </div>
            ) : (
              /* Mode 2: Quick Form with SMS Code Confirmation */
              <form onSubmit={isSmsSent ? handleCompleteBooking : handleRequestSms} className="space-y-3.5 text-xs">
                <div>
                  <label className="font-medium text-muted-foreground uppercase text-[10px] block mb-1">
                    Ваше имя *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Екатерина"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-border bg-card px-3.5 py-2.5 text-foreground focus:outline-none focus:border-sage-600"
                  />
                </div>

                <div>
                  <label className="font-medium text-muted-foreground uppercase text-[10px] block mb-1">
                    Номер телефона (для SMS-кода и брони) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+7 (999) 000-00-00"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-lg border border-border bg-card px-3.5 py-2.5 text-foreground focus:outline-none focus:border-sage-600"
                  />
                </div>

                {isSmsSent && (
                  <div className="space-y-1.5 animate-in fade-in">
                    <label className="font-medium text-sage-800 dark:text-sage-300 uppercase text-[10px] block">
                      Код из SMS (тестовый: 7842) *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={4}
                      value={smsCode}
                      onChange={(e) => setSmsCode(e.target.value)}
                      className="w-full rounded-lg border border-sage-600 bg-card px-3.5 py-2.5 font-mono text-center text-lg font-bold text-foreground focus:outline-none tracking-widest"
                    />
                    <span className="text-[10px] text-muted-foreground block text-center">
                      SMS отправлено на {phone}. Введите 4 цифры.
                    </span>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-sage-700 py-3 text-xs font-semibold text-white hover:bg-sage-800 shadow-sm transition-all"
                  >
                    {isSmsSent ? "Подтвердить запись" : "Получить SMS-код и записаться"}
                  </button>
                </div>
              </form>
            )}

            {/* Honest cancellation policy */}
            <div className="rounded-lg border border-border/80 bg-secondary/30 p-3 text-[11px] text-muted-foreground space-y-1">
              <span className="font-semibold text-foreground flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-sage-700" />
                Правило отмены:
              </span>
              <p className="font-sans leading-relaxed">
                Отмена брони — не позднее чем за 3 часа до начала. Иначе списывается занятие из абонемента или оплачивается разовый визит. Без мелкого шрифта.
              </p>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
