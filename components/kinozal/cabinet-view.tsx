"use client";

import React, { useState } from "react";
import { User, QrCode, Calendar, Clock, Film, AlertTriangle, CheckCircle2, Ticket, Sparkles } from "lucide-react";
import { USER_TICKETS_MOCK, UserTicket } from "@/data/kinozal";
import { CinemaParallaxTicket } from "@/components/visual/cinema-parallax-ticket";

interface CabinetViewProps {
  onBrowseProgram: () => void;
}

export function CabinetView({ onBrowseProgram }: CabinetViewProps) {
  const [tickets, setTickets] = useState<UserTicket[]>(USER_TICKETS_MOCK);
  const [selectedTicketForQr, setSelectedTicketForQr] = useState<UserTicket | null>(null);
  const [passBalance, setPassBalance] = useState({ remaining: 3, total: 5 });

  const handleCancelTicket = (ticketId: string) => {
    if (confirm("Вы уверены, что хотите отменить бронирование? Место вернется в свободную продажу, а средства на ваш баланс.")) {
      setTickets((prev) =>
        prev.map((t) => (t.id === ticketId ? { ...t, status: "cancelled" } : t))
      );
    }
  };

  return (
    <div className="space-y-12 pb-16">
      {/* User Header Profile */}
      <div className="p-6 sm:p-8 rounded-2xl bg-cinema-graphite border border-cinema-border/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cinema-wine to-cinema-gold p-0.5 flex items-center justify-center">
            <div className="w-full h-full bg-cinema-black rounded-2xl flex items-center justify-center text-cinema-gold font-serif text-2xl font-bold">
              АИ
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-serif font-bold text-cinema-cream">
                Александр Иванов
              </h1>
              <span className="px-2 py-0.5 rounded bg-cinema-wine/40 text-cinema-gold text-[10px] font-mono border border-cinema-gold/30">
                Клубный зритель
              </span>
            </div>
            <div className="text-xs text-cinema-cream/60 font-mono">
              +7 (999) 456-78-90 · alex.ivanov@cinema.club
            </div>
          </div>
        </div>

        {/* Pass Balance Badge */}
        <div className="p-4 rounded-xl bg-cinema-surface/60 border border-cinema-border/50 text-right space-y-1 w-full sm:w-auto">
          <div className="text-[10px] font-mono uppercase text-cinema-gold">
            Баланс абонемента «5 шедевров»
          </div>
          <div className="text-2xl font-mono font-bold text-cinema-cream">
            {passBalance.remaining} <span className="text-sm text-cinema-cream/40">/ {passBalance.total} сеансов</span>
          </div>
          <div className="text-[11px] text-cinema-cream/50 font-sans">
            Действует до 15 апреля 2027
          </div>
        </div>
      </div>

      {/* Tickets List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-serif font-bold text-cinema-cream">
            Мои билеты в зал
          </h2>
          <span className="text-xs font-mono text-cinema-cream/50">
            Покажите QR-код киномеханику на входе
          </span>
        </div>

        {tickets.length === 0 ? (
          <div className="p-12 text-center rounded-2xl border border-dashed border-cinema-border/60 bg-cinema-surface/20 space-y-4">
            <Ticket className="w-10 h-10 text-cinema-cream/30 mx-auto" />
            <div className="text-cinema-cream font-serif text-lg">У вас пока нет купленных билетов</div>
            <p className="text-xs text-cinema-cream/50 max-w-sm mx-auto">
              Выберите фильм из текущей программы или рискните на «Скрытый сеанс»
            </p>
            <button
              onClick={onBrowseProgram}
              className="px-6 py-2.5 rounded-xl bg-cinema-wine hover:bg-cinema-wine/80 text-xs font-mono text-cinema-cream uppercase tracking-wider"
            >
              Смотреть афишу
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tickets.map((t) => (
              <CinemaParallaxTicket
                key={t.id}
                ticketId={t.id}
                filmTitle={t.filmTitle}
                dateStr={t.dateStr}
                timeStart={t.timeStart}
                carrierLabel={t.carrierLabel}
                seatNumber={t.seatNumber}
                rowNumber={t.rowNumber}
                priceRub={t.priceRub}
                onCancel={t.status === "active" ? () => handleCancelTicket(t.id) : undefined}
              />
            ))}
          </div>
        )}
      </div>

      {/* QR Code Modal */}
      {selectedTicketForQr && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-cinema-graphite border border-cinema-gold/50 rounded-2xl p-6 sm:p-8 max-w-sm w-full space-y-6 text-center shadow-2xl">
            <div>
              <div className="text-xs font-mono uppercase text-cinema-gold mb-1">
                Электронный билет №{selectedTicketForQr.id}
              </div>
              <h3 className="text-xl font-serif font-bold text-cinema-cream">
                {selectedTicketForQr.filmTitle}
              </h3>
              <div className="text-xs text-cinema-cream/60 font-mono mt-1">
                {selectedTicketForQr.dateStr} в {selectedTicketForQr.timeStart} · Ряд {selectedTicketForQr.rowNumber}, Кресло {selectedTicketForQr.seatNumber}
              </div>
            </div>

            {/* QR Mock graphic */}
            <div className="p-6 bg-white rounded-2xl mx-auto w-52 h-52 flex flex-col items-center justify-center shadow-inner">
              <QrCode className="w-36 h-36 text-black" />
              <div className="text-[10px] font-mono text-black/60 mt-1 uppercase tracking-widest font-bold">
                KINOZAL-PASS-OK
              </div>
            </div>

            <p className="text-xs text-cinema-cream/60 font-sans">
              Поднесите экран к сканеру в фойе. Чай и бокал вина уже ждут вас у камина.
            </p>

            <button
              onClick={() => setSelectedTicketForQr(null)}
              className="w-full py-2.5 rounded-xl bg-cinema-surface hover:bg-cinema-border border border-cinema-border text-cinema-cream text-xs font-mono"
            >
              Закрыть
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
