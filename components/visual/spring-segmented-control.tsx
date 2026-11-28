"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  badge?: string | number;
}

interface SpringSegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (val: T) => void;
  className?: string;
}

export function SpringSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  className,
}: SpringSegmentedControlProps<T>) {
  return (
    <div
      className={cn(
        "relative inline-flex items-center rounded-xl bg-secondary p-1 border border-border/80 shadow-inner select-none",
        className
      )}
    >
      {options.map((opt) => {
        const isSelected = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={cn(
              "relative z-10 flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer",
              isSelected
                ? "bg-white text-sage-900 shadow-sm dark:bg-card dark:text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <span>{opt.label}</span>
            {opt.badge !== undefined && (
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.2 text-[10px] font-mono",
                  isSelected
                    ? "bg-sage-100 text-sage-800 dark:bg-sage-900 dark:text-sage-200"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {opt.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
