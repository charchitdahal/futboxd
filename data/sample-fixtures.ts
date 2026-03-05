import { MatchDetail } from "@/types/match";

export const sampleMatches: MatchDetail[] = [
  {
    id: 1033444,
    league: {
      id: 39,
      name: "England - Premier League",
      country: "England",
      flag: "https://media-3.api-sports.io/flags/gb.svg",
    },
    fixture: {
      date: "2024-03-05T19:30:00Z",
      statusShort: "FT",
      statusElapsed: 90,
    },
    teams: {
      home: {
        id: 33,
        name: "Manchester United",
        logo: "https://media-1.api-sports.io/football/teams/33.png",
      },
      away: {
        id: 40,
        name: "Liverpool",
        logo: "https://media-3.api-sports.io/football/teams/40.png",
      },
    },
    goals: {
      home: 2,
      away: 2,
    },
    events: [
      {
        id: "evt-1",
        time: "23'",
        detail: "Goal",
        player: "M. Rashford",
        teamSide: "home",
        type: "goal",
        assist: "B. Fernandes",
      },
      {
        id: "evt-2",
        time: "45'+3",
        detail: "Yellow Card",
        player: "Casemiro",
        teamSide: "home",
        type: "yellow",
      },
      {
        id: "evt-3",
        time: "65'",
        detail: "Goal",
        player: "M. Salah",
        teamSide: "away",
        type: "goal",
      },
      {
        id: "evt-4",
        time: "78'",
        detail: "Substitution",
        player: "H. Maguire",
        assist: "L. Martinez",
        teamSide: "home",
        type: "substitution",
      },
    ],
    isFollowing: true,
  },
  {
    id: 1039992,
    league: {
      id: 140,
      name: "Spain - La Liga",
      country: "Spain",
      flag: "https://media-3.api-sports.io/flags/es.svg",
    },
    fixture: {
      date: "2024-03-05T21:00:00Z",
      statusShort: "75",
      statusElapsed: 75,
    },
    teams: {
      home: {
        id: 529,
        name: "Real Madrid",
        logo: "https://media-2.api-sports.io/football/teams/541.png",
      },
      away: {
        id: 530,
        name: "Barcelona",
        logo: "https://media-3.api-sports.io/football/teams/529.png",
      },
    },
    goals: {
      home: 3,
      away: 1,
    },
    events: [
      {
        id: "evt-5",
        time: "10'",
        detail: "Goal",
        player: "V. Junior",
        teamSide: "home",
        type: "goal",
      },
      {
        id: "evt-6",
        time: "34'",
        detail: "Yellow Card",
        player: "R. Araujo",
        teamSide: "away",
        type: "yellow",
      },
      {
        id: "evt-7",
        time: "52'",
        detail: "Red Card",
        player: "I. Martinez",
        teamSide: "away",
        type: "red",
      },
      {
        id: "evt-8",
        time: "70'",
        detail: "Substitution",
        player: "Rodrygo",
        assist: "Joselu",
        teamSide: "home",
        type: "substitution",
      },
    ],
  },
];
