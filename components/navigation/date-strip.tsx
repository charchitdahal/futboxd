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

const DAY_COUNT = 9;

export function DateStrip({ selectedDate, onSelect, liveOnly, onToggleLive }: DateStripProps) {
  const days = useMemo(() => {
    const base = new Date();
    const start = new Date(base);
    start.setDate(base.getDate() - 4);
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
    <section className="rounded-3xl border border-white/5 bg-[#0b0f1f]/90 p-5 shadow-[0_15px_35px_rgba(5,7,22,0.45)]">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-white/70">
        <div className="inline-flex items-center gap-2 font-medium text-white">
          <Calendar className="h-4 w-4" /> Match Days
        </div>
        <button
          type="button"
          onClick={() => onToggleLive(!liveOnly)}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] transition",
            liveOnly
              ? "border-white/40 bg-white/15 text-white"
              : "border-white/10 bg-transparent text-white/60 hover:border-white/30 hover:text-white"
          )}
        >
          <Radio className={cn("h-3.5 w-3.5", liveOnly ? "text-white" : "text-white/60")} /> Live
        </button>
      </div>
      <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
        {days.map((day) => {
          const isActive = selectedDate === day.value;
          return (
            <button
              key={day.value}
              onClick={() => onSelect(day.value)}
              className={cn(
                "min-w-[92px] rounded-2xl border px-4 py-3 text-left transition-all",
                isActive
                  ? "border-transparent bg-gradient-to-br from-[#5f2eea] via-[#4b6bff] to-[#18e0c0] text-white shadow-[0_15px_35px_rgba(18,20,50,0.45)]"
                  : "border-white/5 bg-white/5 text-white/80 hover:border-white/25"
              )}
            >
              <p className="text-xs uppercase tracking-[0.3em] text-white/70">{day.label}</p>
              <p className="text-base font-semibold text-white">{day.dateLabel}</p>
              {day.isToday && <span className="text-[11px] text-white/80">Today</span>}
            </button>
          );
        })}
      </div>
    </section>
  );
}
