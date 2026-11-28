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
        "relative h-13 w-full rounded-xl border border-sage-600/40 bg-secondary/80 shadow-xs overflow-hidden select-none",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      {/* Background fill */}
      <div
        className="absolute inset-y-0 left-0 bg-sage-600/20 transition-all duration-75"
        style={{ width: `${dragProgress * 100}%` }}
      />

      {/* Label */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-12">
        <span className="font-sans text-xs font-semibold text-foreground transition-opacity">
          {status === "idle" && (
            <span className="inline-flex items-center gap-1.5 text-sage-900 dark:text-sage-100">
              {label} <ArrowRight className="h-3.5 w-3.5 animate-pulse text-sage-600" />
            </span>
          )}
          {status === "confirming" && (
            <span className="inline-flex items-center gap-1.5 text-sage-800 dark:text-sage-200">
              <Loader2 className="h-4 w-4 animate-spin text-sage-600" />
              {confirmingLabel}
            </span>
          )}
          {status === "done" && (
            <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 font-bold">
              <Check className="h-4 w-4 text-emerald-600" />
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
          "absolute top-1 bottom-1 left-1 w-11 rounded-lg bg-sage-700 text-white flex items-center justify-center shadow-sm cursor-grab active:cursor-grabbing active:scale-95 transition-shadow",
          status === "done" && "bg-emerald-600 text-white"
        )}
      >
        {status === "confirming" ? (
          <Loader2 className="h-4 w-4 animate-spin text-white" />
        ) : status === "done" ? (
          <Check className="h-4 w-4 text-white stroke-[3]" />
        ) : (
          <ArrowRight className="h-4 w-4 text-white font-bold" />
        )}
      </div>
    </div>
  );
}
