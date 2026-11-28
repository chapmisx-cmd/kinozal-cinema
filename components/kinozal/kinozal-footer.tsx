"use client";

import React from "react";
import { Film, MapPin, Clock, Phone, Mail, Sparkles } from "lucide-react";

export function KinozalFooter() {
  return (
    <footer className="border-t border-cinema-border/50 bg-cinema-black text-cinema-cream/70 pt-16 pb-24 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Col 1: Brand & Manifesto */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl font-bold tracking-wider text-cinema-cream uppercase">
                Кинозал
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cinema-wine text-cinema-cream tracking-widest uppercase">
                1 зал · 40 мест · 35 мм
              </span>
            </div>

            <p className="text-xs sm:text-sm text-cinema-cream/60 font-sans leading-relaxed max-w-sm">
              Микро-кинотеатр и киноклуб в особняке 1894 года. 
              Кураторская программа мирового кино, плёночные показы с архивных копий Госфильмофонда и честные дискуссии после титров.
            </p>

            <div className="text-[11px] font-mono text-cinema-gold">
              Проектор: Kinoton FP30D · Акустика: Tannoy Dual Concentric
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="md:col-span-3 space-y-3 font-mono text-xs">
            <div className="text-cinema-cream font-bold uppercase tracking-wider">
              Навигация
            </div>
            <ul className="space-y-2 text-cinema-cream/60">
              <li><a href="#hero" className="hover:text-cinema-gold transition-colors">Главная и анонсы</a></li>
              <li><a href="#schedule" className="hover:text-cinema-gold transition-colors">Афиша на неделю</a></li>
              <li><a href="#secret" className="hover:text-cinema-gold transition-colors">Скрытый сеанс</a></li>
              <li><a href="#club" className="hover:text-cinema-gold transition-colors">Киноклуб и лекторий</a></li>
              <li><a href="#venue" className="hover:text-cinema-gold transition-colors">Особняк и 35-мм плёнка</a></li>
            </ul>
          </div>

          {/* Col 3: Address & Contacts */}
          <div className="md:col-span-4 space-y-3 font-sans text-xs">
            <div className="text-cinema-cream font-bold font-mono uppercase tracking-wider">
              Контакты и адрес
            </div>
            <div className="space-y-2 text-cinema-cream/70">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-cinema-wine flex-shrink-0 mt-0.5" />
                <span>Москва, Кривоколенный переулок, 14, стр. 2 (метро «Чистые пруды», «Тургеневская»)</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-cinema-gold flex-shrink-0" />
                <span className="font-mono">Вторник – Воскресенье с 16:00 до 23:30</span>
              </div>
              <div className="flex items-center gap-2 font-mono">
                <Phone className="w-4 h-4 text-cinema-gold flex-shrink-0" />
                <span>+7 (495) 789-24-35</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-cinema-graphite border border-cinema-border/50 text-[11px] text-cinema-cream/50 font-mono">
              Вход через арку с чугунными воротами во внутренний двор усадьбы.
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-cinema-border/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-cinema-cream/40">
          <div>
            © 2026 Микро-кинотеатр «Кинозал». Независимая синематека.
          </div>
          <div className="flex gap-4">
            <span>Правила посещения</span>
            <span>Политика конфиденциальности</span>
            <span>Возврат билетов</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
