"use client";

import React, { useState } from "react";
import { Building2, Film, Volume2, Sparkles, Compass, CheckCircle2, ChevronRight, MapPin, Eye } from "lucide-react";
import { StudioSpotlightCard } from "@/components/visual/studio-spotlight-card";

type VenueTab = "history" | "projector" | "sound" | "hall";

export function VenueView() {
  const [activeTab, setActiveTab] = useState<VenueTab>("history");

  const venueSpecs = [
    { label: "Год постройки особняка", value: "1894 год", note: "Усадьба купца И. Н. Колесова" },
    { label: "Вместимость зала", value: "Ровно 40 мест", note: "Без досаживаний и балконов" },
    { label: "Проекционный комплекс", value: "Kinoton FP30D + KPT-7", note: "35-мм оптический тракт + 4K DCI лазер" },
    { label: "Акустический тракт", value: "Tannoy Dual Concentric", note: "Английская аналоговая акустика" },
    { label: "Кресла", value: "Вишневый бархат 1952 г.", note: "Оригинальные театральные кресла с реставрацией" },
    { label: "Фойе", value: "Действующий дровяной камин", note: "Библиотека кинолитературы и чайный бар" },
  ];

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Atmosphere */}
      <div className="relative overflow-hidden rounded-2xl border border-cinema-gold/30 bg-gradient-to-br from-cinema-graphite via-cinema-surface to-cinema-black p-6 sm:p-10 shadow-2xl">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cinema-gold/20 border border-cinema-gold/40 text-xs font-mono uppercase tracking-wider text-cinema-gold">
            <Building2 className="w-3.5 h-3.5" />
            <span>Досье пространства</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-cinema-cream tracking-tight">
            Особняк 1894 года: <br className="hidden sm:inline" />
            Дом, где живет живое серебро
          </h1>

          <p className="text-sm sm:text-base text-cinema-cream/70 font-sans leading-relaxed">
            «Кинозал» намеренно расположился не в торговом центре с запахом жженого попкорна. 
            Мы заняли цокольный этаж купеческой усадьбы в Кривоколенном переулке с метровыми кирпичными сводами, 
            чтобы вернуть походу в кино ощущение священнодействия.
          </p>

          <div className="flex items-center gap-2 text-xs font-mono text-cinema-gold">
            <MapPin className="w-4 h-4 text-cinema-wine" />
            <span>Москва, Кривоколенный переулок, 14, стр. 2 (метро «Чистые пруды»)</span>
          </div>
        </div>
      </div>

      {/* Quick Specs Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {venueSpecs.map((spec, i) => (
          <div key={i} className="p-5 rounded-xl bg-cinema-graphite border border-cinema-border/60 space-y-1 font-mono">
            <div className="text-[10px] text-cinema-cream/40 uppercase tracking-wider">{spec.label}</div>
            <div className="text-base font-bold text-cinema-cream">{spec.value}</div>
            <div className="text-xs text-cinema-gold/80 font-sans">{spec.note}</div>
          </div>
        ))}
      </div>

      {/* Dossier Tabs */}
      <div className="space-y-6">
        <div className="flex gap-2 p-1 bg-cinema-graphite rounded-xl border border-cinema-border/60 max-w-xl">
          {[
            { id: "history", label: "История дома" },
            { id: "projector", label: "Проектор 35 мм" },
            { id: "sound", label: "Звук Tannoy" },
            { id: "hall", label: "Зал и этикет" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as VenueTab)}
              className={`flex-1 py-2 text-xs font-mono font-medium rounded-lg transition-all ${
                activeTab === tab.id
                  ? "bg-cinema-wine text-cinema-cream shadow-md"
                  : "text-cinema-cream/60 hover:text-cinema-cream"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: History */}
        {activeTab === "history" && (
          <StudioSpotlightCard className="p-6 sm:p-8 rounded-2xl border-cinema-border/70 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <div className="text-xs font-mono uppercase tracking-wider text-cinema-gold">
                  1894 — 2026
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-cinema-cream">
                  Своды, помнящие дореволюционную тишину
                </h2>
                <p className="text-xs sm:text-sm text-cinema-cream/80 font-sans leading-relaxed">
                  Подвалы усадьбы Колесова пережили наводнения, пожары и конструктивистские перестройки. 
                  Метровые кирпичные стены с известковым раствором создают естественную звукоизоляцию: 
                  здесь полностью затухает гул Садового кольца и вибрации метрополитена.
                </p>
                <p className="text-xs sm:text-sm text-cinema-cream/80 font-sans leading-relaxed">
                  При реставрации мы сохранили историческую кладку XIX века, открыли замурованные сводчатые проемы 
                  и восстановили чугунный дровяной камин в фойе.
                </p>
              </div>

              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-cinema-border/60 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"
                  alt="Интерьер особняка"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 text-[11px] font-mono text-cinema-cream/80">
                  Кирпичные своды фойе и библиотека кинодраматургии
                </div>
              </div>
            </div>
          </StudioSpotlightCard>
        )}

        {/* Tab 2: Projector */}
        {activeTab === "projector" && (
          <StudioSpotlightCard className="p-6 sm:p-8 rounded-2xl border-cinema-border/70 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <div className="text-xs font-mono uppercase tracking-wider text-cinema-gold">
                  Механическая магия 24 кадра в секунду
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-cinema-cream">
                  Немецкий Kinoton FP30D
                </h2>
                <p className="text-xs sm:text-sm text-cinema-cream/80 font-sans leading-relaxed">
                  Большинство современных «кинотеатров» крутят MP4-файлы с серверов. 
                  В нашей аппаратной установлен восстановленный прецизионный проектор Kinoton FP30D с мальтийским механизмом повышенной точности. 
                  Каждая бобина с плёнкой заряжается вручную киномехаником высшей категории.
                </p>
                <div className="p-4 rounded-xl bg-cinema-black/50 border border-cinema-gold/30 space-y-1.5 font-mono text-xs">
                  <div className="text-cinema-gold font-bold">Почему плёнка неповторима:</div>
                  <div className="text-cinema-cream/70 text-[11px]">
                    Зерно галогенидов серебра не статично — оно живет и мерцает с каждым новым кадром, создавая бархатную глубину черного и естественный микроконтраст лиц.
                  </div>
                </div>
              </div>

              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-cinema-border/60 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80"
                  alt="Кинопроектор 35 мм"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 text-[11px] font-mono text-cinema-cream/80">
                  Аппаратная: плёночный тракт и катушки архивной плёнки
                </div>
              </div>
            </div>
          </StudioSpotlightCard>
        )}

        {/* Tab 3: Sound */}
        {activeTab === "sound" && (
          <StudioSpotlightCard className="p-6 sm:p-8 rounded-2xl border-cinema-border/70 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <div className="text-xs font-mono uppercase tracking-wider text-cinema-gold">
                  Британская акустика Tannoy
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-cinema-cream">
                  Голос актера без металлического скрежета
                </h2>
                <p className="text-xs sm:text-sm text-cinema-cream/80 font-sans leading-relaxed">
                  Мы категорически отказались от оглушающего сабвуферного гула сетевых кинозалов. 
                  В зале установлена коаксиальная акустика Tannoy Dual Concentric с аналоговыми ламповыми предусилителями. 
                  Шепот, дыхание и скрип половиц в фильмах Бергмана звучат так, будто персонаж сидит в соседнем кресле.
                </p>
                <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-mono">
                  <div className="p-3 rounded-lg bg-cinema-black/40 border border-cinema-border/40">
                    <div className="text-cinema-cream/40 text-[10px]">Оптическая фонограмма</div>
                    <div className="text-cinema-gold font-bold">Прямое считывание с плёнки</div>
                  </div>
                  <div className="p-3 rounded-lg bg-cinema-black/40 border border-cinema-border/40">
                    <div className="text-cinema-cream/40 text-[10px]">Акустическая обработка</div>
                    <div className="text-cinema-cream font-bold">Акустический войлок и дерево</div>
                  </div>
                </div>
              </div>

              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-cinema-border/60 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80"
                  alt="Акустика Tannoy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 text-[11px] font-mono text-cinema-cream/80">
                  Теплый тембр винтажных британских динамиков
                </div>
              </div>
            </div>
          </StudioSpotlightCard>
        )}

        {/* Tab 4: Hall and Etiquette */}
        {activeTab === "hall" && (
          <StudioSpotlightCard className="p-6 sm:p-8 rounded-2xl border-cinema-border/70 space-y-6">
            <div className="space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-cinema-gold">
                Зал на 40 мест
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-cinema-cream">
                Этикет уважения к фильму и соседу
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                <div className="p-5 rounded-xl bg-cinema-black/50 border border-cinema-border/40 space-y-2">
                  <div className="text-cinema-wine font-mono font-bold text-sm">01. Никаких телефонов</div>
                  <p className="text-xs text-cinema-cream/70">
                    Экран смартфона в темном зале виден всем 40 зрителям. При входе мы просим перевести аппараты в авиарежим.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-cinema-black/50 border border-cinema-border/40 space-y-2">
                  <div className="text-cinema-wine font-mono font-bold text-sm">02. Никакого хруста</div>
                  <p className="text-xs text-cinema-cream/70">
                    У нас нет попкорна и чипсов. В зал разрешено брать только кофе, чай или бокал вина.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-cinema-black/50 border border-cinema-border/40 space-y-2">
                  <div className="text-cinema-wine font-mono font-bold text-sm">03. Вход строго до третьего звонка</div>
                  <p className="text-xs text-cinema-cream/70">
                    После того как в зале погас свет и побежал плёночный луч, двери закрываются.
                  </p>
                </div>
              </div>
            </div>
          </StudioSpotlightCard>
        )}
      </div>
    </div>
  );
}
