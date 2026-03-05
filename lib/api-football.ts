import { unstable_cache } from "next/cache";
import { MatchDetail, MatchEvent, TeamInfo } from "@/types/match";
import { sampleMatches } from "@/data/sample-fixtures";

const API_BASE = "https://v3.football.api-sports.io";
const CACHE_TTL = 60 * 10; // 10 minutes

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

async function fetchFromApiFootball<T>(endpoint: string, search: Record<string, string>): Promise<ApiResponse<T> | null> {
  const apiKey = process.env.APIFOOTBALL_API_KEY;
  if (!apiKey) {
    return null;
  }

  const url = new URL(`${API_BASE}/${endpoint}`);
  Object.entries(search).forEach(([key, value]) => url.searchParams.set(key, value));

  const response = await fetch(url, {
    headers: {
      "x-apisports-key": apiKey,
    },
    next: {
      revalidate: CACHE_TTL,
    },
  });

  if (!response.ok) {
    throw new Error(`API-Football error (${response.status})`);
  }

  return (await response.json()) as ApiResponse<T>;
}

function mapFixturesResponse(payload?: ApiResponse<ApiFixture> | null): MatchDetail[] {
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

function buildTimeline(payload?: ApiResponse<ApiFixture> | null): MatchDetail | null {
  const base = mapFixturesResponse(payload)?.[0];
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

const cachedFixtures = unstable_cache(
  async (date: string) => {
    try {
      const payload = await fetchFromApiFootball<ApiFixture>("fixtures", { date });
      if (!payload) {
        return sampleMatches;
      }
      const matches = mapFixturesResponse(payload);
      return matches.length ? matches : sampleMatches;
    } catch (error) {
      console.error("API-Football fixtures error", error);
      return sampleMatches;
    }
  },
  ["fixtures"],
  {
    revalidate: CACHE_TTL,
    tags: ["fixtures"],
  }
);

const cachedFixtureDetail = unstable_cache(
  async (fixtureId: string) => {
    try {
      const payload = await fetchFromApiFootball<ApiFixture>("fixtures", { id: fixtureId });
      if (!payload) {
        return sampleMatches.find((match) => `${match.id}` === fixtureId);
      }
      return buildTimeline(payload) ?? sampleMatches[0];
    } catch (error) {
      console.error("API-Football fixture error", error);
      return sampleMatches.find((match) => `${match.id}` === fixtureId) ?? sampleMatches[0];
    }
  },
  ["fixture-detail"],
  {
    revalidate: CACHE_TTL,
    tags: ["fixture-detail"],
  }
);

export async function getFixtures(date: string) {
  return cachedFixtures(date);
}

export async function getFixtureDetail(id: string) {
  return cachedFixtureDetail(id);
}
