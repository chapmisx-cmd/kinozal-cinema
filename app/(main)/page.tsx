"use client";

import React, { useState } from "react";
import { KinozalHeader, KinozalTab } from "@/components/kinozal/kinozal-header";
import { HeroSection } from "@/components/kinozal/hero-section";
import { ProgramView } from "@/components/kinozal/program-view";
import { SecretScreeningView } from "@/components/kinozal/secret-screening-view";
import { ClubView } from "@/components/kinozal/club-view";
import { VenueView } from "@/components/kinozal/venue-view";
import { PassesView } from "@/components/kinozal/passes-view";
import { CabinetView } from "@/components/kinozal/cabinet-view";
import { BlogView } from "@/components/kinozal/blog-view";
import { KinozalFooter } from "@/components/kinozal/kinozal-footer";
import { FilmModal } from "@/components/kinozal/film-modal";
import { BookingModal } from "@/components/kinozal/booking-modal";
import { GlobalSearchModal } from "@/components/kinozal/global-search-modal";
import { FilmItem, TicketPass, FILMS_DATABASE } from "@/data/kinozal";

interface BookingDetails {
  filmTitle: string;
  seatNumber: number | null;
  rowNumber: number;
  price: number;
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<KinozalTab>("hero");
  const [selectedFilmForDetails, setSelectedFilmForDetails] = useState<FilmItem | null>(null);
  const [selectedFilmForBooking, setSelectedFilmForBooking] = useState<FilmItem | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [bookingSuccessNotice, setBookingSuccessNotice] = useState<string | null>(null);

  const handleOpenFilmDetails = (film: FilmItem) => {
    setSelectedFilmForDetails(film);
  };

  const handleStartBooking = (film: FilmItem) => {
    setSelectedFilmForBooking(film);
  };

  const handleBookingSuccess = (details: BookingDetails) => {
    setBookingSuccessNotice(`Место успешно забронировано: Ряд ${details.rowNumber}, Кресло ${details.seatNumber}. Билет сохранен в личном кабинете.`);
    setTimeout(() => {
      setBookingSuccessNotice(null);
    }, 6000);
  };

  const handleBuyPass = (pass: TicketPass) => {
    setBookingSuccessNotice(`Абонемент «${pass.name}» успешно оформлен и добавлен в ваш личный кабинет.`);
    setTimeout(() => {
      setBookingSuccessNotice(null);
    }, 6000);
  };

  return (
    <div className="min-h-screen bg-cinema-black text-cinema-cream flex flex-col font-sans selection:bg-cinema-wine selection:text-cinema-cream relative">
      {/* Toast Notice for actions */}
      {bookingSuccessNotice && (
        <div className="fixed top-20 right-4 z-50 max-w-md p-4 rounded-xl bg-emerald-950 border border-emerald-500/50 text-emerald-200 text-xs font-mono shadow-2xl flex items-center justify-between gap-3 animate-in fade-in slide-in-from-top-4">
          <span>{bookingSuccessNotice}</span>
          <button
            onClick={() => setBookingSuccessNotice(null)}
            className="text-emerald-400 hover:text-white"
          >
            ✕
          </button>
        </div>
      )}

      {/* Global Header */}
      <KinozalHeader
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {activeTab === "hero" && (
          <HeroSection
            onOpenSecret={() => setActiveTab("secret")}
            onOpenSchedule={() => setActiveTab("schedule")}
            onOpenFilm={handleOpenFilmDetails}
            onBookFilm={handleStartBooking}
          />
        )}

        {activeTab === "schedule" && (
          <ProgramView
            onOpenFilm={handleOpenFilmDetails}
            onBookFilm={handleStartBooking}
          />
        )}

        {activeTab === "secret" && (
          <SecretScreeningView
            onBookSecret={() => {
              // Convert secret screening to mock film item for booking
              const secretAsFilm = FILMS_DATABASE[0]; // fallback template
              handleStartBooking(secretAsFilm);
            }}
            onOpenFilmModal={handleOpenFilmDetails}
          />
        )}

        {activeTab === "club" && (
          <ClubView
            onOpenFilm={handleOpenFilmDetails}
            onBookFilm={handleStartBooking}
          />
        )}

        {activeTab === "venue" && <VenueView />}

        {activeTab === "passes" && <PassesView onBuyPass={handleBuyPass} />}

        {activeTab === "cabinet" && (
          <CabinetView onBrowseProgram={() => setActiveTab("schedule")} />
        )}

        {activeTab === "blog" && <BlogView />}
      </main>

      {/* Global Footer */}
      <KinozalFooter />

      {/* Modals */}
      <FilmModal
        film={selectedFilmForDetails}
        isOpen={!!selectedFilmForDetails}
        onClose={() => setSelectedFilmForDetails(null)}
        onBook={handleStartBooking}
      />

      <BookingModal
        film={selectedFilmForBooking}
        isOpen={!!selectedFilmForBooking}
        onClose={() => setSelectedFilmForBooking(null)}
        onSuccess={handleBookingSuccess}
      />

      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectFilm={handleOpenFilmDetails}
      />
    </div>
  );
}
