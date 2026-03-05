"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { DateStrip } from "@/components/navigation/date-strip";
import { FollowingToggle } from "@/components/matches/following-toggle";
import { MatchList } from "@/components/matches/match-list";
import { MatchDetail } from "@/types/match";
import { Loader2 } from "lucide-react";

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

  const matches = (data?.matches ?? []).filter((match) => {
    if (!liveOnly) return true;
    return match.fixture.statusShort !== "NS";
  });

  return (
    <main className="flex flex-1 flex-col gap-4 pb-28 lg:pb-0">
      <DateStrip
        selectedDate={selectedDate}
        onSelect={(date) => setSelectedDate(date)}
        liveOnly={liveOnly}
        onToggleLive={setLiveOnly}
      />
      <FollowingToggle active={followingOnly} onToggle={setFollowingOnly} />
      {isFetching ? (
        <div className="flex flex-1 items-center justify-center py-20 text-muted-foreground">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Fetching fixtures
        </div>
      ) : (
        <MatchList matches={matches} showFollowingOnly={followingOnly} />
      )}
    </main>
  );
}
