"use client";

import React from "react";
import { Ticket, Sparkles, ShieldCheck, Check, ArrowRight } from "lucide-react";
import { TICKET_PASSES, TicketPass } from "@/data/kinozal";
import { StudioSpotlightCard } from "@/components/visual/studio-spotlight-card";
import { HoldToConfirmButton } from "@/components/visual/hold-to-confirm-button";

interface PassesViewProps {
  onBuyPass: (pass: TicketPass) => void;
}

export function PassesView({ onBuyPass }: PassesViewProps) {
  return (
    <div className="space-y-12 pb-16">
      {/* Intro */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cinema-wine/20 border border-cinema-wine/40 text-xs font-mono uppercase tracking-wider text-red-200">
          <Ticket className="w-3.5 h-3.5 text-cinema-gold" />
          <span>Билеты и клубные абонементы</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-cinema-cream">
          Честные абонементы без мелкого шрифта
        </h1>
        <p className="text-xs sm:text-sm text-cinema-cream/60 font-sans">
          Все абонементы бессрочные или с честным запасом времени. Можно передавать друзьям или отменять бронирование за 12 часов до сеанса.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {TICKET_PASSES.map((pass) => (
          <StudioSpotlightCard
            key={pass.id}
            className={`p-6 sm:p-8 rounded-2xl flex flex-col justify-between space-y-8 ${
              pass.popular
                ? "border-cinema-gold/60 bg-cinema-graphite shadow-2xl relative"
                : "border-cinema-border/50 bg-cinema-surface/40"
            }`}
          >
            {pass.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-cinema-gold text-cinema-black font-mono text-[10px] font-bold uppercase tracking-wider shadow-md">
                Выбор завсегдатаев
              </div>
            )}

            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-cinema-gold">
                  {pass.badge || "Базовый билет"}
                </span>
                <h3 className="text-2xl font-serif font-bold text-cinema-cream">
                  {pass.name}
                </h3>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-mono font-bold text-cinema-gold">
                  {pass.priceRub} ₽
                </span>
                <span className="text-xs text-cinema-cream/40 font-mono">
                  {typeof pass.ticketsCount === "number" ? `(${Math.round(pass.priceRub / pass.ticketsCount)} ₽ / сеанс)` : "в месяц"}
                </span>
              </div>

              {/* Features list */}
              <ul className="space-y-3 text-xs text-cinema-cream/80 font-sans">
                {pass.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 pt-6 border-t border-cinema-border/40">
              <div className="text-[11px] font-mono text-cinema-cream/40">
                Правило: {pass.rules}
              </div>

              <HoldToConfirmButton
                label={`Купить за ${pass.priceRub} ₽`}
                onConfirmed={() => onBuyPass(pass)}
                className="w-full"
              />
            </div>
          </StudioSpotlightCard>
        ))}
      </div>

      {/* Guarantee Banner */}
      <div className="p-6 rounded-2xl bg-cinema-graphite border border-cinema-border/60 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-cinema-wine/20 border border-cinema-wine/40 text-cinema-gold">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-serif font-bold text-cinema-cream">
              Гарантия честного возврата
            </h4>
            <p className="text-xs text-cinema-cream/60">
              Если ваши планы изменились, отмените билет в личном кабинете за 12 часов до начала сеанса — средства вернутся на баланс мгновенно.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
