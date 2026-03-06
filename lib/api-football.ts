import { unstable_cache } from "next/cache";
import { MatchDetail, MatchEvent, TeamInfo } from "@/types/match";
import { sampleMatches } from "@/data/sample-fixtures";

const SPORTSDB_BASE = "https://www.thesportsdb.com/api/v1/json";
const RAPIDAPI_BASE = "https://api-football-v1.p.rapidapi.com/v3";
const CACHE_TTL = 60 * 10; // 10 minutes

interface SportsDbResponse {
  events: SportsDbEvent[] | null;
}

interface SportsDbEvent {
  idEvent: string;
  dateEvent?: string | null;
  strTimestamp?: string | null;
  strTime?: string | null;
  strStatus?: string | null;
  strLeague?: string | null;
  strCountry?: string | null;
  idLeague?: string | null;
  idHomeTeam?: string | null;
  idAwayTeam?: string | null;
  strHomeTeam?: string | null;
  strAwayTeam?: string | null;
  strHomeTeamBadge?: string | null;
  strAwayTeamBadge?: string | null;
  intHomeScore?: string | null;
  intAwayScore?: string | null;
  strSeason?: string | null;
  strVenue?: string | null;
}

interface ApiResponse<T> {
  response: T[];
}

interface ApiFixture {
  fixture: {
    id: number;
    date: string;
    status: { short: string; elapsed?: number | null };
  };
  league: {
    id: number;
    name: string;
    country: string;
    flag?: string | null;
  };
  teams: {
    home: TeamInfo;
    away: TeamInfo;
  };
  goals: {
    home: number | null;
    away: number | null;
  };
  events?: ApiEvent[];
}

interface ApiEvent {
  time: { elapsed: number; extra?: number };
  detail?: string;
  type?: string;
  player?: { name?: string };
  assist?: { name?: string };
  team?: { id?: number };
}

async function fetchFromSportsDb<T>(endpoint: string, search: Record<string, string>): Promise<T | null> {
  const apiKey = process.env.THESPORTSDB_API_KEY;
  if (!apiKey) {
    return null;
  }

  const url = new URL(`${SPORTSDB_BASE}/${apiKey}/${endpoint}`);
  Object.entries(search).forEach(([key, value]) => url.searchParams.set(key, value));

  const response = await fetch(url, {
    next: { revalidate: CACHE_TTL },
  });

  if (!response.ok) {
    throw new Error(`TheSportsDB error (${response.status})`);
  }

  return (await response.json()) as T;
}

async function fetchRapidApiFixture<T>(endpoint: string, search: Record<string, string>): Promise<ApiResponse<T> | null> {
  const apiKey = process.env.RAPIDAPI_KEY;
  const rapidHost = process.env.RAPIDAPI_HOST || "api-football-v1.p.rapidapi.com";

  if (!apiKey) {
    return null;
  }

  const url = new URL(`${RAPIDAPI_BASE}/${endpoint}`);
  Object.entries(search).forEach(([key, value]) => url.searchParams.set(key, value));

  const response = await fetch(url, {
    headers: {
      "x-rapidapi-key": apiKey,
      "x-rapidapi-host": rapidHost,
    },
    next: {
      revalidate: CACHE_TTL,
    },
  });

  if (!response.ok) {
    throw new Error(`RapidAPI fixtures error (${response.status})`);
  }

  return (await response.json()) as ApiResponse<T>;
}

function mapSportsDbEvents(events?: SportsDbEvent[] | null): MatchDetail[] {
  if (!events) return [];

  return events.map((event) => {
    const homeScore = event.intHomeScore !== null && event.intHomeScore !== undefined ? Number(event.intHomeScore) : null;
    const awayScore = event.intAwayScore !== null && event.intAwayScore !== undefined ? Number(event.intAwayScore) : null;

    const statusShort = inferStatus(event.strStatus, homeScore, awayScore);
    const fixtureDate = event.dateEvent || event.strTimestamp || new Date().toISOString();

    return {
      id: Number(event.idEvent) || Number(event.idEvent?.replace(/^\D+/g, "")) || Date.parse(fixtureDate),
      league: {
        id: Number(event.idLeague) || 0,
        name: event.strLeague || "League",
        country: event.strCountry || "International",
      },
      fixture: {
        date: fixtureDate,
        statusShort,
        statusElapsed: null,
      },
      teams: {
        home: {
          id: Number(event.idHomeTeam) || 0,
          name: event.strHomeTeam || "Home",
          logo: event.strHomeTeamBadge || undefined,
        },
        away: {
          id: Number(event.idAwayTeam) || 0,
          name: event.strAwayTeam || "Away",
          logo: event.strAwayTeamBadge || undefined,
        },
      },
      goals: {
        home: homeScore,
        away: awayScore,
      },
    } as MatchDetail;
  });
}

function inferStatus(status?: string | null, homeScore?: number | null, awayScore?: number | null) {
  if (status && status.trim().length) return status.trim();
  if (homeScore !== null || awayScore !== null) return "FT";
  return "NS";
}

function buildTimeline(payload?: ApiResponse<ApiFixture> | null): MatchDetail | null {
  const base = mapRapidFixtures(payload)?.[0];
  if (!base) return null;

  const events: MatchEvent[] = payload?.response?.[0]?.events?.map((event, index) => ({
    id: `${event.time?.elapsed}-${index}`,
    time: event.time?.extra ? `${event.time.elapsed}' +${event.time.extra}` : `${event.time?.elapsed ?? 0}'`,
    detail: event.detail ?? event.type ?? "Event",
    player: event.player?.name,
    assist: event.assist?.name,
    teamSide: event.team?.id === base.teams.home.id ? "home" : "away",
    type:
      event.type === "Card" && event.detail === "Red Card"
        ? "red"
        : event.type === "Card"
        ? "yellow"
        : event.type === "subst"
        ? "substitution"
        : event.type === "Goal"
        ? "goal"
        : "other",
  })) ?? [];

  return {
    ...base,
    events,
  };
}

function mapRapidFixtures(payload?: ApiResponse<ApiFixture> | null): MatchDetail[] {
  if (!payload?.response) return [];

  return payload.response.map((item) => ({
    id: item.fixture.id,
    league: {
      id: item.league.id,
      name: [item.league.country, item.league.name].filter(Boolean).join(" - ") || "League",
      country: item.league.country,
      flag: item.league.flag,
    },
    fixture: {
      date: item.fixture.date,
      statusShort: item.fixture.status.short,
      statusElapsed: item.fixture.status.elapsed,
    },
    teams: item.teams,
    goals: item.goals,
  }));
}

const cachedSportsDbFixtures = unstable_cache(
  async (date: string) => {
    try {
      const payload = await fetchFromSportsDb<SportsDbResponse>("eventsday.php", { d: date, s: "Soccer" });
      const matches = mapSportsDbEvents(payload?.events);
      return matches.length ? matches : sampleMatches;
    } catch (error) {
      console.error("TheSportsDB fixtures error", error);
      return sampleMatches;
    }
  },
  ["sportsdb-fixtures"],
  {
    revalidate: CACHE_TTL,
    tags: ["fixtures"],
  }
);

const cachedRapidFixture = unstable_cache(
  async (fixtureId: string) => {
    try {
      const payload = await fetchRapidApiFixture<ApiFixture>("fixtures", { id: fixtureId });
      if (!payload) {
        return sampleMatches.find((match) => `${match.id}` === fixtureId) ?? sampleMatches[0];
      }
      return buildTimeline(payload) ?? sampleMatches[0];
    } catch (error) {
      console.error("RapidAPI fixture error", error);
      return sampleMatches.find((match) => `${match.id}` === fixtureId) ?? sampleMatches[0];
    }
  },
  ["rapid-fixture-detail"],
  {
    revalidate: CACHE_TTL,
    tags: ["fixture-detail"],
  }
);

export async function getFixtures(date: string) {
  return cachedSportsDbFixtures(date);
}

export async function getFixtureDetail(id: string) {
  return cachedRapidFixture(id);
}
