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

  return (
    <Link
      href={`/match/${match.id}`}
      className="group flex items-center justify-between rounded-2xl bg-[#111] p-4 transition hover:bg-[#161616]"
    >
      <div className="flex min-w-[44px] flex-col items-start text-xs font-semibold text-muted-foreground">
        <span className={cn("rounded-full px-2 py-1 text-[11px]", status === "FT" && "bg-emerald-500/10 text-emerald-400")}>{status}</span>
      </div>
      <div className="flex w-full flex-col gap-2 px-3 text-sm font-semibold">
        <TeamRow
          name={match.teams.home.name}
          logo={match.teams.home.logo}
          score={match.goals.home}
          isWinner={(match.goals.home ?? 0) > (match.goals.away ?? 0)}
        />
        <TeamRow
          name={match.teams.away.name}
          logo={match.teams.away.logo}
          score={match.goals.away}
          isWinner={(match.goals.away ?? 0) > (match.goals.home ?? 0)}
        />
      </div>
      <div className="text-right text-xs uppercase tracking-wide text-muted-foreground">
        {new Date(match.fixture.date).toLocaleTimeString("en", { hour: "numeric", minute: "2-digit" })}
      </div>
    </Link>
  );
}

interface TeamRowProps {
  name: string;
  logo?: string | null;
  score: number | null;
  isWinner: boolean;
}

function TeamRow({ name, logo, score, isWinner }: TeamRowProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-8 w-8 overflow-hidden rounded-full bg-[#1f1f1f]">
        {logo && (
          <Image src={logo} alt={name} fill sizes="32px" className="object-cover" />
        )}
      </div>
      <span className="flex-1 text-base font-medium text-foreground">{name}</span>
      <span className={cn("text-lg font-bold text-foreground", isWinner && "text-primary")}>{score ?? "-"}</span>
    </div>
  );
}
