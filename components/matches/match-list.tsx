import { groupMatchesByLeague } from "@/lib/match-helpers";
import { MatchDetail } from "@/types/match";
import { LeagueGroup } from "./league-group";

interface MatchListProps {
  matches: MatchDetail[];
  showFollowingOnly: boolean;
}

export function MatchList({ matches, showFollowingOnly }: MatchListProps) {
  const filtered = showFollowingOnly ? matches.filter((match) => match.isFollowing) : matches;
  const grouped = groupMatchesByLeague(filtered);

  if (!grouped.length) {
    return (
      <div className="rounded-2xl border border-dashed border-border/60 bg-[#0f0f0f] p-6 text-center text-sm text-muted-foreground">
        No matches for this selection yet. Pull to refresh later today.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {grouped.map((group) => (
        <LeagueGroup key={group.league.id} group={group} />
      ))}
    </div>
  );
}
