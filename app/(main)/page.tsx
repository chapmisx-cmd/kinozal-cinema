"use client";

import React, { useState, useEffect } from "react";
import { OporaHeader } from "@/components/opora/opora-header";
import { HeroSection } from "@/components/opora/hero-section";
import { ScheduleView } from "@/components/opora/schedule-view";
import { TrainersView } from "@/components/opora/trainers-view";
import { PricesView } from "@/components/opora/prices-view";
import { ClientCabinetView } from "@/components/opora/client-cabinet-view";
import { BlogView } from "@/components/opora/blog-view";
import { OporaFooter } from "@/components/opora/opora-footer";
import { SessionDetailsModal } from "@/components/opora/session-details-modal";
import { BookingModal } from "@/components/opora/booking-modal";
import { AdminCmsModal } from "@/components/opora/admin-cms-modal";
import { GlobalSearchModal } from "@/components/opora/global-search-modal";

import {
  INITIAL_SESSIONS,
  TRAINERS,
  INITIAL_USER_PROFILE,
  INITIAL_USER_BOOKINGS,
  BLOG_ARTICLES,
  TrainingSession,
  UserBooking,
} from "@/data/opora";

export default function OporaAppPage() {
  const [activeTab, setActiveTab] = useState<"main" | "schedule" | "trainers" | "prices" | "cabinet" | "blog">("main");
  
  // Data states
  const [sessions, setSessions] = useState<TrainingSession[]>(INITIAL_SESSIONS);
  const [userProfile, setUserProfile] = useState(INITIAL_USER_PROFILE);
  const [userBookings, setUserBookings] = useState<UserBooking[]>(INITIAL_USER_BOOKINGS);

  // Filter pass-through from trainer card to schedule
  const [trainerScheduleFilter, setTrainerScheduleFilter] = useState<string | null>(null);

  // Modals
  const [selectedSessionForDetails, setSelectedSessionForDetails] = useState<TrainingSession | null>(null);
  const [selectedSessionForBooking, setSelectedSessionForBooking] = useState<TrainingSession | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Dark Mode state
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Actions
  const handleConfirmBooking = (session: TrainingSession) => {
    // 1. Decrement spots
    setSessions((prev) =>
      prev.map((s) => (s.id === session.id ? { ...s, spotsLeft: Math.max(0, s.spotsLeft - 1) } : s))
    );

    // 2. Add to user bookings
    const newBooking: UserBooking = {
      id: "bk-" + Date.now(),
      sessionId: session.id,
      sessionTitle: session.title,
      dateStr: session.dateStr,
      timeStart: session.timeStart,
      room: session.room,
      trainerName: session.trainer.name,
      status: "active",
      bookedAt: new Date().toLocaleString("ru-RU"),
      canCancelUntil: `${session.dateStr} 3 ч. до старта`,
      pricePaidRub: userProfile.remainingSessions > 0 ? 0 : session.priceSingleRub,
    };
    setUserBookings((prev) => [newBooking, ...prev]);

    // 3. Decrement user pass if available
    if (userProfile.remainingSessions > 0) {
      setUserProfile((prev) => ({
        ...prev,
        remainingSessions: Math.max(0, prev.remainingSessions - 1),
      }));
    }
  };

  const handleCancelBooking = (bookingId: string) => {
    setUserBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: "cancelled" } : b))
    );
    // Return session to pass
    setUserProfile((prev) => ({
      ...prev,
      remainingSessions: prev.remainingSessions + 1,
    }));
  };

  const handleToggleFreeze = () => {
    setUserProfile((prev) => ({
      ...prev,
      isFrozen: !prev.isFrozen,
    }));
  };

  const handleUpdatePhone = (newPhone: string) => {
    setUserProfile((prev) => ({
      ...prev,
      userPhone: newPhone,
    }));
  };

  // Admin CMS handlers
  const handleToggleCancelSession = (sessionId: string) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, isCancelled: !s.isCancelled } : s))
    );
  };

  const handleUpdateSpots = (sessionId: string, newSpots: number) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, spotsLeft: newSpots } : s))
    );
  };

  const handleCreateSession = (newSession: TrainingSession) => {
    setSessions((prev) => [newSession, ...prev]);
  };

  const handleFilterScheduleByTrainer = (trainerId: string) => {
    setTrainerScheduleFilter(trainerId);
    setActiveTab("schedule");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      
      {/* Header */}
      <OporaHeader
        activeTab={activeTab}
        onSelectTab={(tab) => {
          if (tab === "schedule") setTrainerScheduleFilter(null);
          setActiveTab(tab);
        }}
        onOpenCabinet={() => setActiveTab("cabinet")}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        userPhone={userProfile.userPhone}
      />

      {/* Main View Area */}
      <main className="flex-1 flex flex-col">
        {activeTab === "main" && (
          <>
            <HeroSection
              todaySessions={sessions}
              onSelectSession={(s) => setSelectedSessionForDetails(s)}
              onBookSession={(s) => setSelectedSessionForBooking(s)}
              onGoToSchedule={() => setActiveTab("schedule")}
              onGoToTrainers={() => setActiveTab("trainers")}
              onGoToPrices={() => setActiveTab("prices")}
            />
            <ScheduleView
              sessions={sessions}
              onSelectSession={(s) => setSelectedSessionForDetails(s)}
              onBookSession={(s) => setSelectedSessionForBooking(s)}
              initialTrainerFilter={trainerScheduleFilter}
            />
            <TrainersView onFilterScheduleByTrainer={handleFilterScheduleByTrainer} />
            <PricesView
              onBuyPass={(p) => {
                alert(`Оформление абонемента «${p.name}» на сумму ${p.priceRub.toLocaleString("ru-RU")} ₽. Оплата через СБП или картой без скрытых подписок.`);
              }}
            />
            <BlogView />
          </>
        )}

        {activeTab === "schedule" && (
          <ScheduleView
            sessions={sessions}
            onSelectSession={(s) => setSelectedSessionForDetails(s)}
            onBookSession={(s) => setSelectedSessionForBooking(s)}
            initialTrainerFilter={trainerScheduleFilter}
          />
        )}

        {activeTab === "trainers" && (
          <TrainersView onFilterScheduleByTrainer={handleFilterScheduleByTrainer} />
        )}

        {activeTab === "prices" && (
          <PricesView
            onBuyPass={(p) => {
              alert(`Оформление абонемента «${p.name}» на сумму ${p.priceRub.toLocaleString("ru-RU")} ₽. Оплата через СБП или картой без скрытых подписок.`);
            }}
          />
        )}

        {activeTab === "cabinet" && (
          <ClientCabinetView
            profile={userProfile}
            bookings={userBookings}
            onCancelBooking={handleCancelBooking}
            onToggleFreeze={handleToggleFreeze}
            onUpdatePhone={handleUpdatePhone}
            onGoToSchedule={() => setActiveTab("schedule")}
          />
        )}

        {activeTab === "blog" && <BlogView />}
      </main>

      {/* Footer */}
      <OporaFooter
        onGoToSchedule={() => setActiveTab("schedule")}
        onGoToTrainers={() => setActiveTab("trainers")}
        onGoToPrices={() => setActiveTab("prices")}
        onGoToBlog={() => setActiveTab("blog")}
      />

      {/* MODALS */}
      <SessionDetailsModal
        session={selectedSessionForDetails}
        isOpen={!!selectedSessionForDetails}
        onClose={() => setSelectedSessionForDetails(null)}
        onBookSession={(s) => setSelectedSessionForBooking(s)}
      />

      <BookingModal
        session={selectedSessionForBooking}
        isOpen={!!selectedSessionForBooking}
        onClose={() => setSelectedSessionForBooking(null)}
        onConfirmBooking={handleConfirmBooking}
        userPhone={userProfile.userPhone}
        userName={userProfile.userName}
        userPassRemaining={userProfile.remainingSessions}
      />

      <AdminCmsModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        sessions={sessions}
        onToggleCancelSession={handleToggleCancelSession}
        onUpdateSpots={handleUpdateSpots}
        onCreateSession={handleCreateSession}
      />

      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        sessions={sessions}
        trainers={TRAINERS}
        articles={BLOG_ARTICLES}
        onSelectSession={(s) => setSelectedSessionForDetails(s)}
        onSelectTrainer={(id) => handleFilterScheduleByTrainer(id)}
        onSelectArticle={() => {
          setActiveTab("blog");
        }}
      />

    </div>
  );
}
