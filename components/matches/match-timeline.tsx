import { MatchDetail, MatchEvent } from "@/types/match";
import { cn } from "@/lib/utils";
import { ArrowDownUp, CircleDot, Square, SquareIcon } from "lucide-react";
import { ReactElement } from "react";

interface MatchTimelineProps {
  match: MatchDetail;
}

const eventIconMap: Record<MatchEvent["type"], ReactElement> = {
  goal: <CircleDot className="h-4 w-4 text-primary" />,
  yellow: <Square className="h-4 w-4 text-yellow-400" />,
  red: <Square className="h-4 w-4 text-red-500" />,
  substitution: <ArrowDownUp className="h-4 w-4 text-emerald-400" />,
  var: <SquareIcon className="h-4 w-4 text-blue-400" />,
  other: <CircleDot className="h-4 w-4 text-foreground/40" />,
};

export function MatchTimeline({ match }: MatchTimelineProps) {
  const events = match.events ?? [];

  return (
    <div className="relative mx-auto max-w-3xl">
      <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-border/40" aria-hidden />
      <div className="space-y-6 py-8">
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
    <div className="flex items-center justify-center text-xs uppercase tracking-[0.3em] text-muted-foreground">
      {label}
    </div>
  );
}

function TimelineEvent({ event }: { event: MatchEvent }) {
  const isHome = event.teamSide === "home";

  return (
    <div className="flex items-center text-sm text-foreground/90">
      <div className={cn("flex-1 pr-6", !isHome && "order-2 pl-6 pr-0 text-right")}> 
        <p className="font-semibold">{event.player}</p>
        <p className="text-xs text-muted-foreground">{event.detail}</p>
        {event.assist && <p className="text-[11px] text-muted-foreground/80">Ast: {event.assist}</p>}
      </div>
      <div className="relative flex flex-col items-center gap-1 text-xs font-semibold text-primary uppercase">
        <span>{event.time}</span>
        {eventIconMap[event.type] ?? eventIconMap.other}
      </div>
    </div>
  );
}
