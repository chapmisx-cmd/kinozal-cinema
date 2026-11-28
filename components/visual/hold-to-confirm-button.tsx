"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export interface HoldToConfirmButtonProps {
  onCommit?: () => void;
  onConfirmed?: () => void;
  holdDurationMs?: number;
  label?: string;
  confirmLabel?: string;
  className?: string;
}

export function HoldToConfirmButton({
  onCommit,
  onConfirmed,
  holdDurationMs = 1200,
  label = "Удерживайте для подтверждения",
  confirmLabel = "Подтверждено",
  className,
}: HoldToConfirmButtonProps) {
  const handleAction = onConfirmed || onCommit || (() => {});
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const timerRef = React.useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = React.useRef<number>(0);

  const startHold = () => {
    setIsHolding(true);
    startTimeRef.current = Date.now();

    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const p = Math.min(1, elapsed / holdDurationMs);
      setProgress(p);

      if (p >= 1) {
        clearInterval(timerRef.current!);
        setIsHolding(false);
        handleAction();
        setTimeout(() => setProgress(0), 1000);
      }
    }, 20);
  };

  const cancelHold = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setIsHolding(false);
    setProgress(0);
  };

  return (
    <button
      type="button"
      onPointerDown={startHold}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      className={cn(
        "relative overflow-hidden rounded-xl border border-blue-600/30 bg-blue-50 dark:bg-blue-950/40 px-4 py-2.5 text-xs font-semibold text-blue-800 dark:text-blue-200 select-none cursor-pointer transition-all active:scale-[0.98]",
        className
      )}
    >
      {/* Progress fill */}
      <div
        className="absolute inset-y-0 left-0 bg-blue-600/30 transition-all duration-75"
        style={{ width: `${progress * 100}%` }}
      />
      <span className="relative z-10">
        {progress >= 1 ? confirmLabel : isHolding ? `Держите... ${Math.round(progress * 100)}%` : label}
      </span>
    </button>
  );
}
