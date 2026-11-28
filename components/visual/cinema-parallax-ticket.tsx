"use client";

import React, { useRef, useState } from "react";
import { QrCode, Sparkles, Film, Calendar, Clock, MapPin } from "lucide-react";

interface CinemaParallaxTicketProps {
  filmTitle: string;
  originalTitle?: string;
  dateStr: string;
  timeStart: string;
  carrierLabel: string;
  seatNumber: number;
  rowNumber: number;
  hallName?: string;
  ticketId: string;
  priceRub: number;
  onCancel?: () => void;
}

export function CinemaParallaxTicket({
  filmTitle,
  originalTitle,
  dateStr,
  timeStart,
  carrierLabel,
  seatNumber,
  rowNumber,
  hallName = "Зал №1 (40 мест)",
  ticketId,
  priceRub,
  onCancel,
}: CinemaParallaxTicketProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rX = ((y - centerY) / centerY) * -12;
    const rY = ((x - centerX) / centerX) * 12;

    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div
      style={{ perspective: 1000 }}
      className="w-full select-none"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <div
        ref={cardRef}
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) ${isHovered ? "scale(1.02)" : "scale(1)"}`,
          transition: isHovered ? "transform 0.1s ease-out" : "transform 0.5s ease-out",
        }}
        className="relative overflow-hidden rounded-2xl border border-cinema-gold/40 bg-gradient-to-br from-cinema-graphite via-cinema-surface to-cinema-black shadow-2xl p-6 sm:p-7 text-cinema-cream"
      >
        {/* Subtle foil sheen overlay */}
        <div
          style={{
            transform: `translate(${rotateY * 4}px, ${rotateX * 4}px)`,
          }}
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-cinema-gold/5 to-cinema-wine/10 pointer-events-none"
        />

        {/* Notches for authentic ticket perforation */}
        <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-cinema-black border border-cinema-border/50" />
        <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-cinema-black border border-cinema-border/50" />

        {/* Content */}
        <div className="space-y-5">
          {/* Top metadata */}
          <div className="flex items-start justify-between border-b border-cinema-border/40 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-lg font-bold tracking-wider text-cinema-cream uppercase">
                  Кинозал
                </span>
                <span className="px-2 py-0.5 rounded bg-cinema-wine text-cinema-cream text-[10px] font-mono uppercase tracking-widest">
                  35 ММ
                </span>
              </div>
              <div className="text-[11px] font-mono text-cinema-gold mt-0.5">
                Кривоколенный переулок, 14с2
              </div>
            </div>

            <div className="text-right font-mono text-xs">
              <span className="text-cinema-cream/40 block text-[10px]">БИЛЕТ №</span>
              <span className="text-cinema-gold font-bold">{ticketId}</span>
            </div>
          </div>

          {/* Film Details */}
          <div className="space-y-1.5">
            <div className="text-[10px] font-mono uppercase tracking-wider text-cinema-cream/50">
              Название картины
            </div>
            <h3 className="text-2xl font-serif font-bold text-cinema-cream tracking-tight">
              {filmTitle}
            </h3>
            {originalTitle && (
              <div className="text-xs text-cinema-cream/60 italic font-sans">
                {originalTitle}
              </div>
            )}
            <div className="text-xs font-mono text-cinema-gold pt-1">
              Формат: {carrierLabel}
            </div>
          </div>

          {/* Session Info Grid */}
          <div className="grid grid-cols-3 gap-3 p-3.5 rounded-xl bg-cinema-black/50 border border-cinema-border/40 font-mono text-xs text-center">
            <div>
              <span className="text-cinema-cream/40 text-[10px] block">ДАТА</span>
              <span className="text-cinema-cream font-bold mt-0.5 block">{dateStr}</span>
            </div>
            <div>
              <span className="text-cinema-cream/40 text-[10px] block">НАЧАЛО</span>
              <span className="text-cinema-gold font-bold mt-0.5 block">{timeStart}</span>
            </div>
            <div>
              <span className="text-cinema-cream/40 text-[10px] block">КРЕСЛО</span>
              <span className="text-emerald-400 font-bold mt-0.5 block">Ряд {rowNumber}, М.{seatNumber}</span>
            </div>
          </div>

          {/* Footer QR & Action */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-lg">
                <QrCode className="w-8 h-8 text-black" />
              </div>
              <div className="text-[10px] font-mono text-cinema-cream/60">
                <div>{hallName}</div>
                <div>Бархатные кресла 1952 г.</div>
              </div>
            </div>

            <div className="text-right">
              <div className="text-lg font-mono font-bold text-cinema-gold">{priceRub} ₽</div>
              {onCancel && (
                <button
                  onClick={onCancel}
                  className="text-[11px] font-mono text-cinema-cream/40 hover:text-red-400 transition-colors"
                >
                  Отменить билет
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
