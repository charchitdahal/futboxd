import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { MatchDetail } from "@/types/match";
import { formatStatus } from "@/lib/match-helpers";

interface MatchCardProps {
  match: MatchDetail;
}

export function MatchCard({ match }: MatchCardProps) {
  const status = formatStatus(match);
  const kickoff = new Date(match.fixture.date).toLocaleTimeString("en", { hour: "numeric", minute: "2-digit" });

  return (
    <Link
      href={`/match/${match.id}`}
      className="group relative overflow-hidden rounded-3xl border border-white/5 bg-[#0b1022]/70 p-5 transition hover:border-white/20 hover:bg-[#0d1329]"
    >
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/60">
        <span>{match.league.name}</span>
        <span className={cn("rounded-full px-3 py-1 text-[11px] font-semibold", status === "FT" ? "bg-white/10 text-white" : status !== "NS" ? "bg-primary/20 text-primary" : "bg-white/5 text-white/70")}>{status}</span>
      </div>
      <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
        <TeamBlock
          name={match.teams.home.name}
          logo={match.teams.home.logo}
          score={match.goals.home}
          align="left"
          isWinner={(match.goals.home ?? 0) > (match.goals.away ?? 0)}
        />
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-white/60">{status}</p>
          <p className="text-3xl font-black text-white">{match.goals.home ?? "-"} : {match.goals.away ?? "-"}</p>
        </div>
        <TeamBlock
          name={match.teams.away.name}
          logo={match.teams.away.logo}
          score={match.goals.away}
          align="right"
          isWinner={(match.goals.away ?? 0) > (match.goals.home ?? 0)}
        />
      </div>
      <div className="mt-4 flex items-center justify-between text-xs text-white/60">
        <span>{kickoff}</span>
        <span className="inline-flex items-center gap-1 text-white/70 transition group-hover:text-white">View details →</span>
      </div>
    </Link>
  );
}

function TeamBlock({
  name,
  logo,
  score,
  align,
  isWinner,
}: {
  name: string;
  logo?: string | null;
  score: number | null;
  align: "left" | "right";
  isWinner: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-3", align === "right" && "flex-row-reverse text-right")}> 
      <div className="relative h-12 w-12 overflow-hidden rounded-2xl bg-white/5">
        {logo && <Image src={logo} alt={name} fill sizes="48px" className="object-cover" />}
      </div>
      <div className={cn("flex flex-1 flex-col", align === "right" && "items-end text-right")}>
        <p className="text-sm font-semibold text-white">{name}</p>
        <p className="text-xs uppercase tracking-[0.3em] text-white/50">{align === "right" ? "Away" : "Home"}</p>
      </div>
      <div className={cn("text-2xl font-black", isWinner ? "text-white" : "text-white/50")}>{score ?? "-"}</div>
    </div>
  );
}
