"use client";

import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { DateStrip } from "@/components/navigation/date-strip";
import { FollowingToggle } from "@/components/matches/following-toggle";
import { MatchList } from "@/components/matches/match-list";
import { MatchDetail } from "@/types/match";
import { Loader2, MapPin, Radio } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatStatus } from "@/lib/match-helpers";

async function fetchMatches(date: string) {
  const response = await fetch(`/api/matches?date=${date}`);
  if (!response.ok) throw new Error("Unable to load matches");
  return response.json() as Promise<{ matches: MatchDetail[]; date: string }>;
}

export function HomeScreen() {
  const initialDate = new Date().toISOString().slice(0, 10);
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [followingOnly, setFollowingOnly] = useState(false);
  const [liveOnly, setLiveOnly] = useState(false);

  const { data, isFetching } = useQuery({
    queryKey: ["matches", selectedDate],
    queryFn: () => fetchMatches(selectedDate),
    staleTime: 1000 * 60 * 5,
  });

  const allMatches = useMemo(() => data?.matches ?? [], [data?.matches]);

  const matches = useMemo(() => {
    if (!liveOnly) return allMatches;
    return allMatches.filter((match) => match.fixture.statusShort !== "NS");
  }, [allMatches, liveOnly]);

  const featuredMatch = matches[0] ?? allMatches[0];

  return (
    <main className="flex flex-1 flex-col gap-6 pb-32 lg:pb-16">
      <HeroMatch match={featuredMatch} isLoading={isFetching && !featuredMatch} />

      <DateStrip selectedDate={selectedDate} onSelect={setSelectedDate} liveOnly={liveOnly} onToggleLive={setLiveOnly} />

      <FollowingToggle active={followingOnly} onToggle={setFollowingOnly} />

      {isFetching && !data ? (
        <div className="flex flex-1 items-center justify-center rounded-3xl border border-white/5 bg-black/20 py-20 text-sm text-muted-foreground">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Fetching fixtures
        </div>
      ) : (
        <MatchList matches={matches} showFollowingOnly={followingOnly} />
      )}
    </main>
  );
}

function HeroMatch({ match, isLoading }: { match?: MatchDetail; isLoading: boolean }) {
  if (isLoading) {
    return (
      <div className="h-56 rounded-3xl bg-gradient-to-br from-[#5f2eea]/60 via-[#4b6bff]/40 to-[#18e0c0]/60 p-6 text-sm text-white/70">
        Loading featured match…
      </div>
    );
  }

  if (!match) {
    return (
      <div className="rounded-3xl border border-white/5 bg-[#0b0f1f] p-6 text-muted-foreground">
        No fixtures scheduled for this window—select another day to explore live matches.
      </div>
    );
  }

  const status = formatStatus(match);
  const isLive = status !== "NS" && status !== "FT";

  return (
    <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#5f2eea] via-[#4b6bff] to-[#18e0c0] p-1 shadow-[0_25px_65px_rgba(18,20,50,0.35)]">
      <div className="flex flex-col gap-6 rounded-[calc(1.5rem-4px)] bg-black/20 p-6 text-white lg:flex-row lg:items-end">
        <div className="flex-1 space-y-4">
          <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-white/70">
            {isLive && <span className="flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold text-white"><Radio className="h-3 w-3" /> Live</span>}
            {match.league.name}
          </div>
          <div className="grid gap-4 text-center text-sm font-semibold text-white md:grid-cols-[1fr_auto_1fr]">
            <HeroTeamCard
              variant="home"
              name={match.teams.home.name}
              logo={match.teams.home.logo}
              score={match.goals.home}
              isWinner={(match.goals.home ?? 0) > (match.goals.away ?? 0)}
            />
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/70">{status}</p>
              <p className="text-4xl font-black leading-snug">{match.goals.home ?? "-"} : {match.goals.away ?? "-"}</p>
              <p className="text-xs text-white/70">
                {new Date(match.fixture.date).toLocaleString("en", {
                  weekday: "short",
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </p>
            </div>
            <HeroTeamCard
              variant="away"
              name={match.teams.away.name}
              logo={match.teams.away.logo}
              score={match.goals.away}
              isWinner={(match.goals.away ?? 0) > (match.goals.home ?? 0)}
            />
          </div>
        </div>
        <div className="flex w-full flex-col gap-3 rounded-2xl border border-white/20 bg-white/5 p-4 text-sm text-white lg:w-60">
          <p className="text-xs uppercase tracking-[0.35em] text-white/70">Match Info</p>
          <div className="flex items-center gap-2 text-sm text-white/90">
            <MapPin className="h-4 w-4" /> {match.league.country ?? "International"}
          </div>
          <div className="flex items-center justify-between text-xs uppercase tracking-wide text-white/70">
            <span>Season</span>
            <span className="text-white">{match.league.name.split(" - ")[1] ?? match.league.name}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroTeamCard({
  variant,
  name,
  logo,
  score,
  isWinner,
}: {
  variant: "home" | "away";
  name: string;
  logo?: string | null;
  score: number | null;
  isWinner: boolean;
}) {
  return (
    <div className={cn("flex flex-col items-center gap-2", variant === "home" ? "text-left md:text-left" : "text-right md:text-right")}> 
      <div className="relative h-16 w-16 overflow-hidden rounded-2xl bg-white/10">
        {logo && <Image src={logo} alt={name} fill sizes="64px" className="object-cover" />}
      </div>
      <p className="text-xs uppercase tracking-[0.35em] text-white/70">{variant === "home" ? "Home" : "Away"}</p>
      <p className="text-lg font-bold">{name}</p>
      <p className={cn("text-3xl font-black", isWinner ? "text-white" : "text-white/70")}>{score ?? "-"}</p>
    </div>
  );
}
