"use client";

import React from "react";
import { PASS_PRICING, PassPricing } from "@/data/opora";
import { Check } from "lucide-react";

interface PricesViewProps {
  onBuyPass: (pass: PassPricing) => void;
}

export function PricesView({ onBuyPass }: PricesViewProps) {

  return (
    <section id="prices-section" className="py-8 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 w-full">
      
      {/* Header */}
      <div className="border-b border-border pb-6">
        <span className="text-xs font-semibold text-sage-700 uppercase tracking-widest block">
          ПРОЗРАЧНЫЕ ЦЕНЫ БЕЗ СКРЫТЫХ ПЛАТЕЖЕЙ
        </span>
        <h2 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-foreground mt-1">
          Абонементы и тарифы
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-2xl font-sans">
          Никаких обязательных годовых контрактов со списанием с карты и скрытых условий. Четкий срок действия, честная заморозка через личный кабинет и фиксация цены.
        </p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PASS_PRICING.map((pass) => (
          <div
            key={pass.id}
            className={`rounded-2xl border p-6 flex flex-col justify-between space-y-6 transition-all ${
              pass.popular
                ? "border-sage-600 bg-card shadow-md relative"
                : "border-border bg-card shadow-xs hover:border-border"
            }`}
          >
            {/* Top popular badge */}
            {pass.badge && (
              <div className="inline-block self-start rounded-full bg-sage-100 dark:bg-sage-950 border border-sage-300 dark:border-sage-800 px-3 py-1 text-[11px] font-semibold text-sage-800 dark:text-sage-200">
                {pass.badge}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-foreground">
                  {pass.name}
                </h3>
                <div className="mt-2 flex items-baseline gap-1 font-mono">
                  <span className="text-3xl font-bold text-foreground">
                    {pass.priceRub.toLocaleString("ru-RU")}
                  </span>
                  <span className="text-sm font-normal text-muted-foreground">₽</span>
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Срок действия: {pass.validityDays} дней {pass.freezeDays > 0 && `• Заморозка: до ${pass.freezeDays} дн.`}
                </div>
              </div>

              {/* Included items */}
              <div className="space-y-2 border-t border-border pt-4 text-xs font-sans">
                <span className="font-medium text-foreground text-[11px] uppercase block">Что входит:</span>
                <ul className="space-y-2 text-muted-foreground">
                  {pass.included.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-sage-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Not included items */}
              {pass.notIncluded.length > 0 && (
                <div className="space-y-1.5 border-t border-border/60 pt-3 text-xs font-sans">
                  <span className="font-medium text-muted-foreground text-[11px] uppercase block">Ограничения:</span>
                  <ul className="space-y-1 text-muted-foreground/80">
                    {pass.notIncluded.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-muted-foreground text-xs font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Buy CTA */}
            <div className="pt-4 border-t border-border">
              <button
                type="button"
                onClick={() => onBuyPass(pass)}
                className={`w-full rounded-xl py-3 text-xs font-semibold transition-all ${
                  pass.popular
                    ? "bg-sage-700 text-white hover:bg-sage-800 shadow-sm"
                    : "bg-secondary text-foreground hover:bg-sage-100 dark:hover:bg-sage-950 hover:text-sage-900 border border-border"
                }`}
              >
                Купить абонемент
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* HOW IT WORKS - Clear rules without asterisks or small prints as requested */}
      <div className="mt-14 rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-6">
        <div>
          <span className="text-xs font-semibold text-terracotta-600 uppercase tracking-widest block">
            БЕЗ ЗВЕЗДОЧЕК И СНОСОК
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-foreground mt-1">
            Как это работает в студии «Опора»
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Честные правила, которые мы соблюдаем и просим соблюдать гостей:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-sans">
          
          <div className="space-y-2 p-4 rounded-xl border border-border bg-secondary/30">
            <div className="h-7 w-7 rounded-lg bg-sage-700 text-white flex items-center justify-center font-mono font-bold text-xs">
              1
            </div>
            <h4 className="font-serif text-sm font-bold text-foreground">
              Запись и отмена за 3 часа
            </h4>
            <p className="text-muted-foreground leading-relaxed">
              Вы бронируете конкретное время сами. Если планы изменились — снимите бронь за 3 часа в личном кабинете. Занятие вернется на баланс моментально. Если отменить позже 3 часов — занятие сгорает, так как тренер уже подготовил инвентарь, а место пустовало.
            </p>
          </div>

          <div className="space-y-2 p-4 rounded-xl border border-border bg-secondary/30">
            <div className="h-7 w-7 rounded-lg bg-sage-700 text-white flex items-center justify-center font-mono font-bold text-xs">
              2
            </div>
            <h4 className="font-serif text-sm font-bold text-foreground">
              Заморозка в один клик
            </h4>
            <p className="text-muted-foreground leading-relaxed">
              Заболели или уехали в командировку? Никаких справок от врача и звонков управляющему. Заходите в личный кабинет, нажимаете кнопку «Заморозить» и выбираете дату разморозки. Срок действия абонемента сдвигается автоматически.
            </p>
          </div>

          <div className="space-y-2 p-4 rounded-xl border border-border bg-secondary/30">
            <div className="h-7 w-7 rounded-lg bg-sage-700 text-white flex items-center justify-center font-mono font-bold text-xs">
              3
            </div>
            <h4 className="font-serif text-sm font-bold text-foreground">
              Всё включено в зале
            </h4>
            <p className="text-muted-foreground leading-relaxed">
              Вам не нужно носить тяжелый рюкзак с ковриком и пропсами. В залах разложены профессиональные коврики Manduka, роллы Blackroll, резины, чистые полотенца и органическая косметика в душевых. Нужна только чистая сменная обувь на силовой тренинг.
            </p>
          </div>

        </div>
      </div>

    </section>
  );
}
