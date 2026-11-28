"use client";

import React, { useState } from "react";
import { X, Film, Check, ShieldCheck, Armchair, Sparkles } from "lucide-react";
import { FilmItem } from "@/data/kinozal";
import { SlideToBook } from "@/components/visual/slide-to-book";

export interface BookingResult {
  filmTitle: string;
  seatNumber: number | null;
  rowNumber: number;
  price: number;
}

interface BookingModalProps {
  film: FilmItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (bookingDetails: BookingResult) => void;
}

export function BookingModal({ film, isOpen, onClose, onSuccess }: BookingModalProps) {
  // Cinema hall has 40 seats: 4 rows of 10 seats each
  const totalRows = 4;
  const seatsPerRow = 10;
  
  // Mock occupied seats
  const [occupiedSeats] = useState<number[]>([3, 4, 12, 13, 24, 25, 31, 38]);
  const [selectedSeat, setSelectedSeat] = useState<number | null>(15);
  const [customerName, setCustomerName] = useState("Александр Иванов");
  const [customerPhone, setCustomerPhone] = useState("+7 (999) 456-78-90");

  if (!isOpen || !film) return null;

  const handleSeatClick = (seatNum: number) => {
    if (occupiedSeats.includes(seatNum)) return;
    setSelectedSeat(seatNum);
  };

  const calculateRow = (seatNum: number) => Math.ceil(seatNum / seatsPerRow);
  const calculateSeatInRow = (seatNum: number) => ((seatNum - 1) % seatsPerRow) + 1;

  const handleCompleteBooking = () => {
    onSuccess({
      filmTitle: film.titleRu,
      seatNumber: selectedSeat,
      rowNumber: selectedSeat ? calculateRow(selectedSeat) : 1,
      price: film.priceRub,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/85 backdrop-blur-md" 
        onClick={onClose}
      />

      <div className="relative w-full max-w-2xl bg-cinema-graphite border border-cinema-gold/40 rounded-2xl shadow-2xl z-10 p-6 sm:p-8 space-y-6 my-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-cinema-black/60 hover:bg-cinema-wine text-cinema-cream transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-1">
          <div className="text-xs font-mono uppercase text-cinema-gold">
            Выбор кресла · Зал на 40 мест
          </div>
          <h2 className="text-2xl font-serif font-bold text-cinema-cream">
            {film.titleRu}
          </h2>
          <div className="text-xs font-mono text-cinema-cream/60">
            {film.dayLabel} · {film.timeStart} · {film.carrierBadge}
          </div>
        </div>

        {/* Interactive Screen Schema */}
        <div className="p-6 rounded-2xl bg-cinema-black/70 border border-cinema-border/50 space-y-6">
          {/* Cinema Screen Curve */}
          <div className="space-y-2 text-center">
            <div className="h-2 w-3/4 mx-auto bg-gradient-to-r from-cinema-gold/20 via-cinema-gold to-cinema-gold/20 rounded-full shadow-[0_0_15px_rgba(212,175,55,0.6)]" />
            <div className="text-[10px] font-mono uppercase tracking-widest text-cinema-gold/70">
              Матовый перфорированный экран (Harkness Hall)
            </div>
          </div>

          {/* Seats Matrix (4 rows of 10) */}
          <div className="space-y-3 pt-4 max-w-md mx-auto">
            {[1, 2, 3, 4].map((rowIdx) => (
              <div key={rowIdx} className="flex items-center justify-between gap-1 sm:gap-2">
                <span className="text-[10px] font-mono text-cinema-cream/30 w-8 text-right">
                  Ряд {rowIdx}
                </span>

                <div className="flex items-center gap-1 sm:gap-1.5 flex-1 justify-center">
                  {Array.from({ length: seatsPerRow }, (_, i) => {
                    const seatNumber = (rowIdx - 1) * seatsPerRow + (i + 1);
                    const isOccupied = occupiedSeats.includes(seatNumber);
                    const isSelected = selectedSeat === seatNumber;

                    return (
                      <button
                        key={seatNumber}
                        type="button"
                        disabled={isOccupied}
                        onClick={() => handleSeatClick(seatNumber)}
                        title={`Ряд ${rowIdx}, Место ${i + 1}`}
                        className={`w-6 h-6 sm:w-7 sm:h-7 rounded-md text-[10px] font-mono font-medium transition-all flex items-center justify-center ${
                          isSelected
                            ? "bg-cinema-gold text-cinema-black font-bold scale-110 shadow-lg shadow-cinema-gold/30 ring-2 ring-white"
                            : isOccupied
                            ? "bg-cinema-surface/30 text-cinema-cream/20 cursor-not-allowed border border-cinema-border/20"
                            : "bg-cinema-wine/60 hover:bg-cinema-wine text-cinema-cream border border-cinema-wine/40 hover:scale-105"
                        }`}
                      >
                        {i + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Seat Legend */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-[11px] font-mono text-cinema-cream/60">
            <div className="flex items-center gap-1.5">
              <div className="w-3.5 h-3.5 rounded bg-cinema-wine/60 border border-cinema-wine/40" />
              <span>Свободно</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3.5 h-3.5 rounded bg-cinema-gold" />
              <span>Выбрано вами</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3.5 h-3.5 rounded bg-cinema-surface/30 border border-cinema-border/20" />
              <span>Занято</span>
            </div>
          </div>
        </div>

        {/* Selected Seat Summary & Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
          <div className="p-3.5 rounded-xl bg-cinema-surface/50 border border-cinema-border/50 space-y-1">
            <span className="text-cinema-cream/40 text-[10px] uppercase">Ваш выбор</span>
            <div className="text-cinema-cream font-bold">
              {selectedSeat ? `Ряд ${calculateRow(selectedSeat)}, Кресло ${calculateSeatInRow(selectedSeat)}` : "Не выбрано"}
            </div>
            <div className="text-cinema-gold font-bold text-sm">
              К оплате: {film.priceRub} ₽
            </div>
          </div>

          <div className="space-y-2">
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Имя и фамилия"
              className="w-full bg-cinema-black/60 border border-cinema-border/60 rounded-xl px-3 py-2 text-xs text-cinema-cream focus:outline-none focus:border-cinema-gold"
            />
            <input
              type="text"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="Телефон для билета"
              className="w-full bg-cinema-black/60 border border-cinema-border/60 rounded-xl px-3 py-2 text-xs text-cinema-cream focus:outline-none focus:border-cinema-gold"
            />
          </div>
        </div>

        {/* Slide To Confirm booking component from visual arsenal */}
        <div className="pt-2">
          <SlideToBook
            label={`Проведите для оплаты ${film.priceRub} ₽`}
            confirmingLabel="Оформление билета..."
            doneLabel="Место забронировано!"
            onConfirm={handleCompleteBooking}
          />
        </div>

        <div className="text-[11px] font-mono text-cinema-cream/40 text-center">
          12 часов на бесплатную отмену · Электронный билет придет в SMS и ЛК
        </div>
      </div>
    </div>
  );
}
