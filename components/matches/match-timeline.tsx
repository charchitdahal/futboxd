import { MatchDetail, MatchEvent } from "@/types/match";
import { cn } from "@/lib/utils";
import { ArrowDownUp, CircleDot, Square, SquareIcon } from "lucide-react";
import { ReactElement } from "react";

interface MatchTimelineProps {
  match: MatchDetail;
}

const eventIconMap: Record<MatchEvent["type"], ReactElement> = {
  goal: <CircleDot className="h-4 w-4 text-primary" />,
  yellow: <Square className="h-4 w-4 text-[#fada5e]" />,
  red: <Square className="h-4 w-4 text-[#ff6b6b]" />,
  substitution: <ArrowDownUp className="h-4 w-4 text-[#5efce8]" />,
  var: <SquareIcon className="h-4 w-4 text-[#7c6cff]" />,
  other: <CircleDot className="h-4 w-4 text-white/40" />,
};

export function MatchTimeline({ match }: MatchTimelineProps) {
  const events = match.events ?? [];

  return (
    <div className="relative mx-auto max-w-3xl py-10">
      <div className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#5efce8] via-[#7c6cff] to-transparent" aria-hidden />
      <div className="space-y-8">
        <TimelineMarker label="Kickoff" />
        {events.map((event) => (
          <TimelineEvent key={event.id} event={event} />
        ))}
        <TimelineMarker label="Full Time" />
      </div>
    </div>
  );
}

function TimelineMarker({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center text-[11px] uppercase tracking-[0.4em] text-white/50">
      {label}
    </div>
  );
}

function TimelineEvent({ event }: { event: MatchEvent }) {
  const isHome = event.teamSide === "home";

  const card = (
    <div
      className={cn(
        "inline-flex max-w-sm flex-col gap-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3",
        isHome ? "items-start text-left" : "items-end text-right"
      )}
    >
      <p className="text-sm font-semibold text-white">{event.player}</p>
      <p className="text-xs text-white/70">{event.detail}</p>
      {event.assist && <p className="text-[11px] text-white/60">Ast: {event.assist}</p>}
    </div>
  );

  return (
    <div className="flex items-start gap-4 text-sm text-white/90">
      <div className="flex flex-1 justify-start">{isHome ? card : <span />}</div>
      <div className="flex flex-col items-center gap-1 text-xs font-semibold text-white">
        <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] uppercase tracking-wide text-white/80">{event.time}</span>
        {eventIconMap[event.type] ?? eventIconMap.other}
      </div>
      <div className="flex flex-1 justify-end">{!isHome ? card : <span />}</div>
    </div>
  );
}
