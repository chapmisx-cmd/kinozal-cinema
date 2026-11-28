"use client";

import React from "react";
import { Film, Sparkles, MapPin, Ticket, User, Search, Clock } from "lucide-react";

export type KinozalTab = "hero" | "schedule" | "secret" | "club" | "venue" | "passes" | "cabinet" | "blog";

interface KinozalHeaderProps {
  activeTab: KinozalTab;
  onTabChange: (tab: KinozalTab) => void;
  onOpenSearch: () => void;
}

export function KinozalHeader({
  activeTab,
  onTabChange,
  onOpenSearch,
}: KinozalHeaderProps) {
  const secretSpotsLeft = 7;
  return (
    <header className="sticky top-0 z-40 w-full border-b border-cinema-line/80 bg-cinema-black/95 backdrop-blur-md text-cinema-cream transition-colors">
      
      {/* Top Heritage Hall Micro-bar */}
      <div className="border-b border-cinema-line/50 bg-cinema-graphite/70 py-1.5 px-4 sm:px-6 text-xs text-cinema-creamMuted font-mono">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-cinema-cream font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-cinema-gold animate-ping" />
              Один зал на 40 кресел • Плёночная синематека
            </span>
            <span className="hidden sm:inline text-cinema-line">•</span>
            <span className="hidden sm:inline flex items-center gap-1 text-[11px]">
              <MapPin className="h-3 w-3 text-cinema-gold" />
              Москва, Кривоколенный пер., 14с2 (Особняк 1894 г.)
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px]">
            <button
              type="button"
              onClick={() => onTabChange("secret")}
              className="inline-flex items-center gap-1 text-cinema-gold hover:text-white font-bold bg-cinema-wine/60 border border-cinema-wineBright/50 px-2.5 py-0.5 rounded transition-colors"
            >
              <Sparkles className="h-3 w-3 animate-pulse" />
              <span>Скрытый сеанс: осталось {secretSpotsLeft} мест</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
        
        {/* Brand */}
        <button
          type="button"
          onClick={() => onTabChange("hero")}
          className="flex items-center gap-3 text-left group"
        >
          <div className="h-9 w-9 rounded-md bg-cinema-gold text-cinema-black flex items-center justify-center font-serif text-xl font-bold shadow-sm transition-transform group-hover:scale-105">
            К
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl font-bold tracking-tight text-white block leading-none">
                Кинозал
              </span>
              <span className="text-[10px] font-mono text-cinema-gold border border-cinema-gold/40 px-1.5 py-0.5 rounded whitespace-nowrap">
                35 ММ
              </span>
            </div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-cinema-creamMuted block mt-0.5">
              Камерный кинотеатр и киноклуб
            </span>
          </div>
        </button>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-1 text-xs font-mono uppercase tracking-wider">
          <button
            type="button"
            onClick={() => onTabChange("schedule")}
            className={`px-3 py-1.5 rounded transition-colors ${
              activeTab === "schedule" ? "bg-cinema-surface text-cinema-gold font-bold" : "text-cinema-creamMuted hover:text-white"
            }`}
          >
            Афиша-постеры
          </button>

          <button
            type="button"
            onClick={() => onTabChange("secret")}
            className={`px-3 py-1.5 rounded transition-colors flex items-center gap-1.5 ${
              activeTab === "secret" ? "bg-cinema-wine text-white font-bold" : "text-cinema-gold hover:text-white"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Скрытый сеанс</span>
          </button>

          <button
            type="button"
            onClick={() => onTabChange("club")}
            className={`px-3 py-1.5 rounded transition-colors ${
              activeTab === "club" ? "bg-cinema-surface text-cinema-gold font-bold" : "text-cinema-creamMuted hover:text-white"
            }`}
          >
            Киноклуб
          </button>

          <button
            type="button"
            onClick={() => onTabChange("venue")}
            className={`px-3 py-1.5 rounded transition-colors ${
              activeTab === "venue" ? "bg-cinema-surface text-cinema-gold font-bold" : "text-cinema-creamMuted hover:text-white"
            }`}
          >
            О зале & Проектор
          </button>

          <button
            type="button"
            onClick={() => onTabChange("passes")}
            className={`px-3 py-1.5 rounded transition-colors ${
              activeTab === "passes" ? "bg-cinema-surface text-cinema-gold font-bold" : "text-cinema-creamMuted hover:text-white"
            }`}
          >
            Билеты & Клубная карта
          </button>

          <button
            type="button"
            onClick={() => onTabChange("blog")}
            className={`px-3 py-1.5 rounded transition-colors ${
              activeTab === "blog" ? "bg-cinema-surface text-cinema-gold font-bold" : "text-cinema-creamMuted hover:text-white"
            }`}
          >
            Заметки
          </button>
        </nav>

        {/* Right CTA / Search / Cabinet */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-2 rounded border border-cinema-line bg-cinema-graphite px-2.5 py-1.5 text-xs text-cinema-creamMuted hover:text-white transition-colors"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline font-mono text-[11px]">Поиск...</span>
          </button>

          <button
            type="button"
            onClick={() => onTabChange("cabinet")}
            className={`flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-mono uppercase tracking-wider transition-all ${
              activeTab === "cabinet"
                ? "border-cinema-gold bg-cinema-gold text-cinema-black font-bold"
                : "border-cinema-line bg-cinema-graphite text-cinema-cream hover:bg-cinema-surface"
            }`}
          >
            <User className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Мои билеты</span>
          </button>

          <button
            type="button"
            onClick={() => onTabChange("schedule")}
            className="rounded bg-cinema-gold px-2.5 sm:px-3.5 py-1.5 text-xs font-mono uppercase font-bold text-cinema-black hover:bg-cinema-goldMuted transition-colors shadow-sm hidden sm:block"
          >
            Программа
          </button>
        </div>

      </div>

      {/* Mobile Horizontal Quick Ribbon */}
      <div className="lg:hidden flex items-center justify-between px-3 py-1.5 border-t border-cinema-line/70 text-xs font-mono overflow-x-auto no-scrollbar gap-2 bg-cinema-graphite/90">
        <button
          type="button"
          onClick={() => onTabChange("hero")}
          className={`px-2.5 py-1 rounded shrink-0 ${activeTab === "hero" ? "bg-cinema-surface text-cinema-gold font-bold" : "text-cinema-creamMuted"}`}
        >
          Главная
        </button>
        <button
          type="button"
          onClick={() => onTabChange("secret")}
          className={`px-2.5 py-1 rounded shrink-0 flex items-center gap-1 ${activeTab === "secret" ? "bg-cinema-wine text-white font-bold" : "text-cinema-gold font-semibold"}`}
        >
          <Sparkles className="h-3 w-3" />
          Скрытый сеанс
        </button>
        <button
          type="button"
          onClick={() => onTabChange("schedule")}
          className={`px-2.5 py-1 rounded shrink-0 ${activeTab === "schedule" ? "bg-cinema-surface text-cinema-gold font-bold" : "text-cinema-creamMuted"}`}
        >
          Афиша
        </button>
        <button
          type="button"
          onClick={() => onTabChange("club")}
          className={`px-2.5 py-1 rounded shrink-0 ${activeTab === "club" ? "bg-cinema-surface text-cinema-gold font-bold" : "text-cinema-creamMuted"}`}
        >
          Киноклуб
        </button>
        <button
          type="button"
          onClick={() => onTabChange("venue")}
          className={`px-2.5 py-1 rounded shrink-0 ${activeTab === "venue" ? "bg-cinema-surface text-cinema-gold font-bold" : "text-cinema-creamMuted"}`}
        >
          О зале
        </button>
        <button
          type="button"
          onClick={() => onTabChange("passes")}
          className={`px-2.5 py-1 rounded shrink-0 ${activeTab === "passes" ? "bg-cinema-surface text-cinema-gold font-bold" : "text-cinema-creamMuted"}`}
        >
          Абонементы
        </button>
        <button
          type="button"
          onClick={() => onTabChange("cabinet")}
          className={`px-2.5 py-1 rounded shrink-0 ${activeTab === "cabinet" ? "bg-cinema-surface text-cinema-gold font-bold" : "text-cinema-creamMuted"}`}
        >
          Кабинет
        </button>
      </div>

    </header>
  );
}
