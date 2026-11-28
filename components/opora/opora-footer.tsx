"use client";

import React from "react";
import { MapPin, Phone, Clock } from "lucide-react";

interface OporaFooterProps {
  onGoToSchedule: () => void;
  onGoToTrainers: () => void;
  onGoToPrices: () => void;
  onGoToBlog: () => void;
}

export function OporaFooter({
  onGoToSchedule,
  onGoToTrainers,
  onGoToPrices,
  onGoToBlog,
}: OporaFooterProps) {
  return (
    <footer className="border-t border-border bg-card text-foreground font-sans">
      
      {/* Studio Philosophy Banner */}
      <div className="border-b border-border/80 bg-secondary/30 py-10 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1 max-w-2xl">
            <h3 className="font-serif text-xl font-bold text-foreground">
              Камерная студия «Опора» — место, где вам рады
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Мы намеренно держим группы до 6–8 человек. Это позволяет тренеру подойти к каждому коврику, скорректировать положение спины и исключить риск травм. Без спешки, без громкой клубной музыки и без навязчивых продаж.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onGoToSchedule}
              className="rounded-xl bg-sage-700 px-5 py-2.5 text-xs font-semibold text-white hover:bg-sage-800 transition-colors shadow-sm"
            >
              Выбрать тренировку
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Contacts */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-xs">
          
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-lg bg-sage-700 text-white flex items-center justify-center font-serif text-sm font-bold">
                О
              </div>
              <span className="font-serif text-lg font-bold text-foreground">
                Опора
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Студия групповых и персональных тренировок на два зала в центре Москвы. 
            </p>
            <div className="text-[11px] text-muted-foreground">
              ИП Смирнов А. В. • ОГРНИП 321774600129841
            </div>
          </div>

          <div className="space-y-2">
            <span className="font-semibold text-foreground text-xs uppercase tracking-wider block">
              Навигация
            </span>
            <ul className="space-y-1.5 text-muted-foreground">
              <li>
                <button type="button" onClick={onGoToSchedule} className="hover:text-foreground">
                  Расписание на неделю
                </button>
              </li>
              <li>
                <button type="button" onClick={onGoToTrainers} className="hover:text-foreground">
                  Наши тренеры
                </button>
              </li>
              <li>
                <button type="button" onClick={onGoToPrices} className="hover:text-foreground">
                  Абонементы и разовые визиты
                </button>
              </li>
              <li>
                <button type="button" onClick={onGoToBlog} className="hover:text-foreground">
                  Полезный блог для новичков
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <span className="font-semibold text-foreground text-xs uppercase tracking-wider block">
              Контакты и локация
            </span>
            <div className="space-y-1.5 text-muted-foreground">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-sage-600 shrink-0 mt-0.5" />
                <span>г. Москва, ул. Большая Полянка, д. 28, стр. 1 (вход со двора, домофон 12)</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-sage-600 shrink-0" />
                <span>Ежедневно с 07:00 до 22:00</span>
              </div>
              <div className="flex items-center gap-2 font-mono">
                <Phone className="h-4 w-4 text-sage-600 shrink-0" />
                <span>+7 (495) 810-24-32</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <span className="font-semibold text-foreground text-xs uppercase tracking-wider block">
              Честный стандарт
            </span>
            <p className="text-muted-foreground leading-relaxed">
              Отмена записи — не позднее чем за 3 часа. Заморозка абонемента — самостоятельно в личном кабинете в один клик. Пробное занятие — 500 ₽ без навязчивых звонков.
            </p>
          </div>

        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between text-[11px] text-muted-foreground gap-3">
          <div>
            © 2026 Студия тренировок «Опора». Все права защищены.
          </div>
          <div className="flex gap-4">
            <span>Светлый зал: до 8 чел.</span>
            <span>•</span>
            <span>Силовой зал: до 6 чел.</span>
          </div>
        </div>

      </div>

    </footer>
  );
}
