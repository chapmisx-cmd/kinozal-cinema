"use client";

import React, { useState } from "react";
import { UserPassProfile, UserBooking } from "@/data/opora";
import { Calendar, Snowflake, XCircle, CheckCircle } from "lucide-react";

interface ClientCabinetViewProps {
  profile: UserPassProfile;
  bookings: UserBooking[];
  onCancelBooking: (bookingId: string) => void;
  onToggleFreeze: () => void;
  onUpdatePhone: (newPhone: string) => void;
  onGoToSchedule: () => void;
}

export function ClientCabinetView({
  profile,
  bookings,
  onCancelBooking,
  onToggleFreeze,
  onUpdatePhone,
  onGoToSchedule,
}: ClientCabinetViewProps) {
  const [isEditingPhone, setIsEditingPhone] = useState(false);
  const [phoneInput, setPhoneInput] = useState(profile.userPhone);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const activeBookings = bookings.filter((b) => b.status === "active");
  const pastBookings = bookings.filter((b) => b.status !== "active");

  const handleSavePhone = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdatePhone(phoneInput);
    setIsEditingPhone(false);
    setSuccessMessage("Номер телефона обновлен для SMS-оповещений");
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleCancelClick = (bookingId: string) => {
    if (confirm("Вы уверены, что хотите отменить бронь? Занятие вернется на баланс вашего абонемента.")) {
      onCancelBooking(bookingId);
      setSuccessMessage("Бронь отменена. Тренировка возвращена в абонемент.");
      setTimeout(() => setSuccessMessage(null), 3500);
    }
  };

  return (
    <section id="cabinet-section" className="py-8 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 w-full">
      
      {/* Header */}
      <div className="border-b border-border pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-sage-700 uppercase tracking-widest block">
            САМОСТОЯТЕЛЬНОЕ УПРАВЛЕНИЕ БЕЗ ЗВОНКОВ
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-foreground mt-1">
            Личный кабинет клиента
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 font-sans">
            Управляйте записями, проверяйте остаток абонемента и ставьте заморозку онлайн.
          </p>
        </div>

        {/* Client Profile Pill */}
        <div className="flex items-center gap-3 bg-secondary/60 p-3 rounded-xl border border-border">
          <div className="h-10 w-10 rounded-full bg-sage-700 text-white flex items-center justify-center font-bold">
            {profile.userName.charAt(0)}
          </div>
          <div className="text-xs">
            <span className="font-semibold text-foreground block">{profile.userName}</span>
            <span className="font-mono text-muted-foreground">{profile.userPhone}</span>
          </div>
        </div>
      </div>

      {successMessage && (
        <div className="mt-6 rounded-xl border border-emerald-300 bg-emerald-50 dark:bg-emerald-950 p-4 text-xs font-semibold text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
          <CheckCircle className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Grid: Pass Overview & Phone Update */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Pass Balance Card */}
        <div className="md:col-span-2 rounded-2xl border border-sage-500/40 bg-card p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-sage-700 tracking-wider">
              Текущий абонемент
            </span>
            {profile.isFrozen ? (
              <span className="text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-950 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <Snowflake className="h-3 w-3" />
                Заморожен
              </span>
            ) : (
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full">
                Активен
              </span>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-border pb-4">
            <h3 className="font-serif text-2xl font-bold text-foreground">
              {profile.activePassName}
            </h3>
            <div className="font-mono text-xs text-muted-foreground">
              Действует до: <strong className="text-foreground">{new Date(profile.validUntil).toLocaleDateString("ru-RU")}</strong>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-1 text-xs">
            <div className="p-3 rounded-xl bg-secondary/50 border border-border">
              <span className="text-muted-foreground block text-[11px]">Остаток занятий:</span>
              <span className="font-mono text-2xl font-bold text-foreground mt-1 block">
                {profile.remainingSessions}
              </span>
              <span className="text-[10px] text-muted-foreground">из 8 доступно</span>
            </div>

            <div className="p-3 rounded-xl bg-secondary/50 border border-border">
              <span className="text-muted-foreground block text-[11px]">Дней заморозки:</span>
              <span className="font-mono text-2xl font-bold text-foreground mt-1 block">
                {profile.freezeDaysAvailable}
              </span>
              <span className="text-[10px] text-muted-foreground">дней в запасе</span>
            </div>

            <div className="p-3 rounded-xl bg-secondary/50 border border-border col-span-2 sm:col-span-1 flex flex-col justify-between">
              <span className="text-muted-foreground block text-[11px]">Действие:</span>
              <button
                type="button"
                onClick={onToggleFreeze}
                className={`mt-2 rounded-lg py-2 px-3 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 ${
                  profile.isFrozen
                    ? "bg-emerald-600 text-white hover:bg-emerald-700"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                <Snowflake className="h-3.5 w-3.5" />
                <span>{profile.isFrozen ? "Разморозить" : "Заморозить"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Client Contacts Self-Service */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-xs space-y-4">
          <span className="text-xs font-semibold uppercase text-muted-foreground tracking-wider block">
            Контакты для SMS и чеков
          </span>

          <div className="space-y-2">
            <span className="text-[11px] text-muted-foreground block">Привязанный телефон:</span>
            <div className="font-mono text-base font-bold text-foreground">
              {profile.userPhone}
            </div>
            <p className="text-[11px] text-muted-foreground">
              На этот номер приходят напоминания о бронировании и ссылка для быстрой отмены.
            </p>
          </div>

          {isEditingPhone ? (
            <form onSubmit={handleSavePhone} className="space-y-3 pt-2">
              <input
                type="tel"
                required
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-xs font-mono text-foreground focus:outline-none focus:border-sage-600"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="rounded-lg bg-sage-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sage-800"
                >
                  Сохранить
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditingPhone(false)}
                  className="rounded-lg border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground"
                >
                  Отмена
                </button>
              </div>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setIsEditingPhone(true)}
              className="w-full rounded-xl border border-border bg-secondary py-2.5 text-xs font-semibold text-foreground hover:bg-sage-100 dark:hover:bg-sage-950 transition-colors"
            >
              Сменить номер телефона
            </button>
          )}
        </div>

      </div>

      {/* ACTIVE BOOKINGS SECTION */}
      <div className="mt-10 space-y-4">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-sage-600" />
            <h3 className="font-serif text-xl font-bold text-foreground">
              Мои актуальные записи ({activeBookings.length})
            </h3>
          </div>
          <button
            type="button"
            onClick={onGoToSchedule}
            className="text-xs font-semibold text-sage-700 hover:underline"
          >
            + Записаться ещё
          </button>
        </div>

        {activeBookings.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-card p-6 text-center text-xs space-y-2">
            <p className="text-muted-foreground">У вас пока нет активных записей на тренировки.</p>
            <button
              type="button"
              onClick={onGoToSchedule}
              className="text-sage-700 font-semibold underline underline-offset-4"
            >
              Посмотреть расписание на сегодня и завтра
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {activeBookings.map((bk) => (
              <div
                key={bk.id}
                className="rounded-xl border border-border bg-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="font-bold text-foreground text-sm">{bk.dateStr} в {bk.timeStart}</span>
                    <span className="text-muted-foreground">• {bk.room}</span>
                  </div>
                  <h4 className="font-serif text-base font-bold text-foreground">{bk.sessionTitle}</h4>
                  <div className="text-xs text-muted-foreground">
                    Тренер: <span className="font-medium text-foreground">{bk.trainerName}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-border/60">
                  <span className="text-[11px] text-muted-foreground font-mono">
                    Бесплатная отмена до: <strong className="text-foreground">{bk.canCancelUntil}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCancelClick(bk.id)}
                    className="rounded-lg border border-red-300 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-3 py-1.5 text-xs font-semibold text-red-700 dark:text-red-300 hover:bg-red-100 transition-colors flex items-center gap-1.5"
                  >
                    <XCircle className="h-3.5 w-3.5" />
                    <span>Отменить бронь</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* PAST BOOKINGS & HISTORY */}
      <div className="mt-10 space-y-4">
        <div className="border-b border-border pb-3">
          <h3 className="font-serif text-lg font-bold text-foreground">
            История посещений ({pastBookings.length})
          </h3>
        </div>

        <div className="rounded-xl border border-border bg-card divide-y divide-border overflow-hidden text-xs">
          {pastBookings.map((pb) => (
            <div key={pb.id} className="p-4 flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <span className="font-mono text-muted-foreground text-[11px] block">{pb.dateStr} в {pb.timeStart}</span>
                <span className="font-semibold text-foreground text-sm block">{pb.sessionTitle}</span>
                <span className="text-muted-foreground">{pb.trainerName} • {pb.room}</span>
              </div>
              <div>
                {pb.status === "completed" && (
                  <span className="text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-1 rounded-full text-[11px] font-semibold">
                    Посещено
                  </span>
                )}
                {pb.status === "cancelled" && (
                  <span className="text-zinc-500 bg-secondary px-2.5 py-1 rounded-full text-[11px] font-medium">
                    Отменено
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
