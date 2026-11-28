"use client";

import React from "react";
import Image from "next/image";
import { TRAINERS } from "@/data/opora";
import { Award, GraduationCap, Clock, Calendar, ArrowRight } from "lucide-react";

interface TrainersViewProps {
  onFilterScheduleByTrainer: (trainerId: string) => void;
}

export function TrainersView({ onFilterScheduleByTrainer }: TrainersViewProps) {
  return (
    <section id="trainers-section" className="py-8 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 w-full">
      
      {/* Header */}
      <div className="border-b border-border pb-6">
        <span className="text-xs font-semibold text-sage-700 uppercase tracking-widest block">
          КОМАНДА СТУДИИ «ОПОРА»
        </span>
        <h2 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-foreground mt-1">
          Наши тренеры
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-2xl font-sans">
          Без глянцевых поз и абстрактных лозунгов. Только профильное высшее физкультурное или педагогическое образование, конкретные международные сертификаты и прямая прямая речь от первого лица.
        </p>
      </div>

      {/* Trainers Cards Grid */}
      <div className="mt-8 space-y-8">
        {TRAINERS.map((trainer) => (
          <div
            key={trainer.id}
            className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xs hover:border-sage-500/50 transition-all flex flex-col md:flex-row gap-6 md:gap-8 items-start"
          >
            {/* Trainer Photo & Experience badge */}
            <div className="w-full sm:w-56 shrink-0 space-y-3">
              <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden border border-border bg-secondary">
                <Image
                  src={trainer.photoUrl}
                  alt={trainer.name}
                  width={400}
                  height={500}
                  unoptimized
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="rounded-lg bg-secondary/80 p-2.5 text-center text-xs">
                <span className="text-muted-foreground block text-[10px] uppercase font-medium">Стаж в профессии:</span>
                <span className="font-serif text-base font-bold text-foreground">{trainer.experienceYears} лет практики</span>
              </div>
            </div>

            {/* Trainer Bio & Credentials */}
            <div className="flex-1 space-y-4">
              
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  {trainer.directionLabels.map((lbl, idx) => (
                    <span
                      key={idx}
                      className="rounded-full bg-sage-100 dark:bg-sage-950 px-2.5 py-0.5 text-[11px] font-semibold text-sage-800 dark:text-sage-200"
                    >
                      {lbl}
                    </span>
                  ))}
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">
                  {trainer.name}
                </h3>
                <p className="text-xs text-muted-foreground font-medium">
                  {trainer.role}
                </p>
              </div>

              {/* First-person honest bio */}
              <blockquote className="rounded-xl border-l-4 border-sage-600 bg-secondary/40 p-4 text-xs sm:text-sm text-foreground/90 font-sans italic leading-relaxed">
                «{trainer.firstPersonBio}»
              </blockquote>

              {/* Education & Certificates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans pt-2 border-t border-border/70">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 font-semibold text-foreground text-xs">
                    <GraduationCap className="h-4 w-4 text-sage-600" />
                    <span>Базовое образование:</span>
                  </div>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {trainer.education}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 font-semibold text-foreground text-xs">
                    <Award className="h-4 w-4 text-sage-600" />
                    <span>Сертификаты и курсы:</span>
                  </div>
                  <ul className="space-y-1 text-muted-foreground text-xs">
                    {trainer.certificates.map((cert, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-sage-600 shrink-0 mt-1.5" />
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Working Hours & CTA link to schedule */}
              <div className="pt-3 border-t border-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4 text-sage-600 shrink-0" />
                  <span>Ведет группы: <strong className="text-foreground">{trainer.scheduleSchedule}</strong></span>
                </div>

                <button
                  type="button"
                  onClick={() => onFilterScheduleByTrainer(trainer.id)}
                  className="rounded-lg bg-secondary hover:bg-sage-100 dark:hover:bg-sage-950 px-4 py-2 font-semibold text-sage-800 dark:text-sage-200 transition-colors flex items-center justify-center gap-1.5 border border-border"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Расписание тренера</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
