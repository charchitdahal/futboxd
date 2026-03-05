"use client";

import { Calendar, Radio } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMemo } from "react";

interface DateStripProps {
  selectedDate: string;
  onSelect: (value: string) => void;
  liveOnly: boolean;
  onToggleLive: (value: boolean) => void;
}

const DAY_COUNT = 7;

export function DateStrip({ selectedDate, onSelect, liveOnly, onToggleLive }: DateStripProps) {
  const days = useMemo(() => {
    const base = new Date();
    const start = new Date(base);
    start.setDate(base.getDate() - 3);
    return Array.from({ length: DAY_COUNT }, (_, index) => {
      const day = new Date(start);
      day.setDate(start.getDate() + index);
      return {
        label: day.toLocaleDateString("en", { weekday: "short" }),
        dateLabel: day.toLocaleDateString("en", { month: "short", day: "numeric" }),
        value: day.toISOString().slice(0, 10),
        isToday: day.toDateString() === base.toDateString(),
      };
    });
  }, []);

  return (
    <div className="flex w-full flex-col gap-3 rounded-2xl bg-card/80 p-4">
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <div className="inline-flex items-center gap-2 font-medium text-foreground">
          <Calendar className="h-4 w-4" />
          Match Days
        </div>
        <button
          onClick={() => onToggleLive(!liveOnly)}
          className={cn(
            "inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs uppercase tracking-wide transition",
            liveOnly ? "bg-primary/10 text-primary" : "text-muted-foreground"
          )}
        >
          <Radio className="h-3.5 w-3.5" /> Live
        </button>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {days.map((day) => {
          const isActive = selectedDate === day.value;
          return (
            <button
              key={day.value}
              onClick={() => onSelect(day.value)}
              className={cn(
                "min-w-[86px] rounded-2xl border border-transparent bg-[#111] px-4 py-2 text-left transition",
                isActive && "border-primary/60 bg-primary/10 text-primary",
                day.isToday && !isActive && "border-border/40"
              )}
            >
              <p className="text-xs uppercase tracking-wide text-muted-foreground">{day.label}</p>
              <p className="text-base font-semibold">{day.dateLabel}</p>
              {day.isToday && <span className="text-[11px] text-primary">Today</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
