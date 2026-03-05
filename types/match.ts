export interface LeagueInfo {
  id: number;
  name: string;
  country: string;
  flag?: string | null;
}

export interface TeamInfo {
  id: number;
  name: string;
  logo?: string | null;
}

export interface MatchEvent {
  id: string | number;
  time: string;
  detail: string;
  player?: string | null;
  assist?: string | null;
  teamSide: "home" | "away";
  type: "goal" | "yellow" | "red" | "substitution" | "var" | "other";
}

export interface MatchDetail {
  id: number;
  league: LeagueInfo;
  fixture: {
    date: string;
    statusShort: string;
    statusElapsed?: number | null;
  };
  teams: {
    home: TeamInfo;
    away: TeamInfo;
  };
  goals: {
    home: number | null;
    away: number | null;
  };
  events?: MatchEvent[];
  isFollowing?: boolean;
}

export interface LeagueGroup {
  league: LeagueInfo;
  matches: MatchDetail[];
}
