"use client";

import React, { useRef, useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface SlideToBookProps {
  label?: string;
  confirmingLabel?: string;
  doneLabel?: string;
  onConfirm: () => Promise<void> | void;
  disabled?: boolean;
  className?: string;
}

export function SlideToBook({
  label = "Проведите для записи в 1 клик",
  confirmingLabel = "Бронирование слота...",
  doneLabel = "Запись подтверждена",
  onConfirm,
  disabled = false,
  className,
}: SlideToBookProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [dragProgress, setDragProgress] = useState(0); // 0 to 1
  const [isDragging, setIsDragging] = useState(false);
  const [status, setStatus] = useState<"idle" | "confirming" | "done">("idle");
  const startXRef = useRef(0);
  const trackWidthRef = useRef(0);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (disabled || status !== "idle") return;
    const track = trackRef.current;
    if (!track) return;

    trackWidthRef.current = track.offsetWidth - 52;
    startXRef.current = e.clientX;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || status !== "idle") return;
    const deltaX = e.clientX - startXRef.current;
    const progress = Math.max(0, Math.min(1, deltaX / trackWidthRef.current));
    setDragProgress(progress);
  };

  const handlePointerUp = async () => {
    if (!isDragging || status !== "idle") return;
    setIsDragging(false);

    if (dragProgress >= 0.85) {
      setDragProgress(1);
      setStatus("confirming");
      try {
        await onConfirm();
        setStatus("done");
      } catch {
        setStatus("idle");
        setDragProgress(0);
      }
    } else {
      setDragProgress(0);
    }
  };

  return (
    <div
      ref={trackRef}
      className={cn(
        "relative h-13 w-full rounded-xl border border-cinema-gold/40 bg-cinema-graphite shadow-lg overflow-hidden select-none",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      {/* Background fill */}
      <div
        className="absolute inset-y-0 left-0 bg-cinema-wine/40 transition-all duration-75"
        style={{ width: `${dragProgress * 100}%` }}
      />

      {/* Label */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-12">
        <span className="font-sans text-xs font-semibold text-cinema-cream transition-opacity">
          {status === "idle" && (
            <span className="inline-flex items-center gap-1.5 text-cinema-gold font-mono tracking-wider text-[11px] font-bold uppercase">
              {label} <ArrowRight className="h-3.5 w-3.5 animate-pulse text-cinema-gold" />
            </span>
          )}
          {status === "confirming" && (
            <span className="inline-flex items-center gap-1.5 text-cinema-cream">
              <Loader2 className="h-4 w-4 animate-spin text-cinema-gold" />
              {confirmingLabel}
            </span>
          )}
          {status === "done" && (
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-bold">
              <Check className="h-4 w-4 text-emerald-400" />
              {doneLabel}
            </span>
          )}
        </span>
      </div>

      {/* Thumb */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          transform: `translateX(${dragProgress * (trackWidthRef.current || 200)}px)`,
          transition: isDragging ? "none" : "transform 0.25s ease-out",
        }}
        className={cn(
          "absolute top-1 bottom-1 left-1 w-11 rounded-lg bg-cinema-wine border border-cinema-gold/60 text-cinema-cream flex items-center justify-center shadow-sm cursor-grab active:cursor-grabbing active:scale-95 transition-shadow hover:bg-cinema-wineBright",
          status === "done" && "bg-emerald-600 text-white"
        )}
      >
        {status === "confirming" ? (
          <Loader2 className="h-4 w-4 animate-spin text-cinema-cream" />
        ) : status === "done" ? (
          <Check className="h-4 w-4 text-white stroke-[3]" />
        ) : (
          <ArrowRight className="h-4 w-4 text-cinema-gold font-bold" />
        )}
      </div>
    </div>
  );
}
