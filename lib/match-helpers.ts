import { LeagueGroup, MatchDetail } from "@/types/match";

export function groupMatchesByLeague(matches: MatchDetail[]): LeagueGroup[] {
  const map = new Map<number, LeagueGroup>();

  matches.forEach((match) => {
    if (!match.league?.id) return;
    const group = map.get(match.league.id);
    if (group) {
      group.matches.push(match);
    } else {
      map.set(match.league.id, {
        league: match.league,
        matches: [match],
      });
    }
  });

  return Array.from(map.values()).sort((a, b) => a.league.name.localeCompare(b.league.name));
}

export function formatStatus(match: MatchDetail) {
  const short = match.fixture.statusShort;
  if (short === "NS") {
    return new Intl.DateTimeFormat("en", { hour: "numeric", minute: "2-digit" }).format(
      new Date(match.fixture.date)
    );
  }

  if (short === "FT") return "FT";
  return short;
}
