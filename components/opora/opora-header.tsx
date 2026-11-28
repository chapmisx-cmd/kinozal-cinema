"use client";

import React from "react";
import { User, Shield, Search, Moon, Sun, MapPin, Phone, Calendar } from "lucide-react";

interface OporaHeaderProps {
  activeTab: "main" | "schedule" | "trainers" | "prices" | "cabinet" | "blog";
  onSelectTab: (tab: "main" | "schedule" | "trainers" | "prices" | "cabinet" | "blog") => void;
  onOpenCabinet: () => void;
  onOpenAdmin: () => void;
  onOpenSearch: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  userPhone: string;
}

export function OporaHeader({
  activeTab,
  onSelectTab,
  onOpenCabinet,
  onOpenAdmin,
  onOpenSearch,
  darkMode,
  onToggleDarkMode,
  userPhone,
}: OporaHeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/95 backdrop-blur-md transition-colors">
      
      {/* Top micro status bar */}
      <div className="border-b border-border/60 bg-secondary/50 py-1.5 px-4 sm:px-6 text-xs text-muted-foreground">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 font-medium text-foreground">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Студия открыта: 07:00 – 22:00
            </span>
            <span className="hidden sm:inline text-border">•</span>
            <span className="hidden sm:inline flex items-center gap-1 text-[11px]">
              <MapPin className="h-3 w-3 text-sage-600" />
              ул. Большая Полянка, 28с1 (м. Полянка, 3 мин пешком)
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <a href="tel:+74958102432" className="hover:text-foreground flex items-center gap-1 font-mono">
              <Phone className="h-3 w-3 text-sage-600" />
              +7 (495) 810-24-32
            </a>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="text-muted-foreground hover:text-sage-700 flex items-center gap-1 font-medium transition-colors"
              title="Панель администратора ресепшена"
            >
              <Shield className="h-3 w-3" />
              <span className="hidden xs:inline">Ресепшен</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main navigation row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        
        {/* Brand */}
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => onSelectTab("main")}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="h-9 w-9 rounded-lg bg-sage-700 text-white flex items-center justify-center font-serif text-lg font-bold shadow-sm transition-transform group-hover:scale-105">
              О
            </div>
            <div>
              <span className="font-serif text-xl font-bold tracking-tight text-foreground block leading-tight">
                Опора
              </span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest block font-medium">
                Студия на два зала
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
            <button
              type="button"
              onClick={() => onSelectTab("schedule")}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                activeTab === "schedule"
                  ? "bg-secondary text-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Расписание
            </button>
            <button
              type="button"
              onClick={() => onSelectTab("trainers")}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                activeTab === "trainers"
                  ? "bg-secondary text-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Тренеры
            </button>
            <button
              type="button"
              onClick={() => onSelectTab("prices")}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                activeTab === "prices"
                  ? "bg-secondary text-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Абонементы
            </button>
            <button
              type="button"
              onClick={() => onSelectTab("blog")}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                activeTab === "blog"
                  ? "bg-secondary text-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Блог
            </button>
          </nav>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          
          {/* Quick Search */}
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:border-border transition-colors"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Поиск по студии...</span>
          </button>

          {/* Dark Mode toggle */}
          <button
            type="button"
            onClick={onToggleDarkMode}
            className="rounded-lg border border-border p-2 text-muted-foreground hover:text-foreground transition-colors"
            title={darkMode ? "Светлая тема" : "Тёмная тема"}
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* User Profile / Cabinet */}
          <button
            type="button"
            onClick={onOpenCabinet}
            className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
              activeTab === "cabinet"
                ? "border-sage-600 bg-sage-50 text-sage-800 dark:bg-sage-950 dark:text-sage-200"
                : "border-border bg-card text-foreground hover:bg-secondary"
            }`}
          >
            <User className="h-3.5 w-3.5 text-sage-600" />
            <span className="hidden sm:inline">Мой кабинет</span>
            <span className="font-mono text-[11px] text-muted-foreground hidden lg:inline">
              ({userPhone.slice(-4)})
            </span>
          </button>

          {/* Quick Direct Schedule Button */}
          <button
            type="button"
            onClick={() => onSelectTab("schedule")}
            className="hidden sm:flex rounded-lg bg-sage-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-sage-800 transition-colors shadow-sm items-center gap-1.5"
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Записаться</span>
          </button>

        </div>

      </div>

      {/* Mobile Horizontal Quick Tab Bar */}
      <div className="md:hidden flex items-center justify-between px-3 py-1.5 border-t border-border/60 text-xs overflow-x-auto no-scrollbar gap-2">
        <button
          type="button"
          onClick={() => onSelectTab("main")}
          className={`px-2.5 py-1 rounded-md shrink-0 ${
            activeTab === "main" ? "bg-sage-700 text-white font-medium" : "text-muted-foreground"
          }`}
        >
          Главная
        </button>
        <button
          type="button"
          onClick={() => onSelectTab("schedule")}
          className={`px-2.5 py-1 rounded-md shrink-0 ${
            activeTab === "schedule" ? "bg-sage-700 text-white font-medium" : "text-muted-foreground"
          }`}
        >
          Расписание
        </button>
        <button
          type="button"
          onClick={() => onSelectTab("trainers")}
          className={`px-2.5 py-1 rounded-md shrink-0 ${
            activeTab === "trainers" ? "bg-sage-700 text-white font-medium" : "text-muted-foreground"
          }`}
        >
          Тренеры
        </button>
        <button
          type="button"
          onClick={() => onSelectTab("prices")}
          className={`px-2.5 py-1 rounded-md shrink-0 ${
            activeTab === "prices" ? "bg-sage-700 text-white font-medium" : "text-muted-foreground"
          }`}
        >
          Абонементы
        </button>
        <button
          type="button"
          onClick={() => onSelectTab("cabinet")}
          className={`px-2.5 py-1 rounded-md shrink-0 ${
            activeTab === "cabinet" ? "bg-sage-700 text-white font-medium" : "text-muted-foreground"
          }`}
        >
          Кабинет
        </button>
        <button
          type="button"
          onClick={() => onSelectTab("blog")}
          className={`px-2.5 py-1 rounded-md shrink-0 ${
            activeTab === "blog" ? "bg-sage-700 text-white font-medium" : "text-muted-foreground"
          }`}
        >
          Блог
        </button>
      </div>

    </header>
  );
}
