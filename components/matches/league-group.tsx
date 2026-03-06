"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { LeagueGroup as LeagueGroupType } from "@/types/match";
import { cn } from "@/lib/utils";
import { MatchCard } from "./match-card";

interface LeagueGroupProps {
  group: LeagueGroupType;
}

export function LeagueGroup({ group }: LeagueGroupProps) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="space-y-3">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between rounded-3xl border border-white/5 bg-[#0b1022]/70 px-4 py-3 text-left text-sm font-semibold text-white"
      >
        <div className="flex items-center gap-3">
          {group.league.flag && (
            <span className="relative h-6 w-6 overflow-hidden rounded-full border border-white/10">
              <Image src={group.league.flag} alt={group.league.name} fill sizes="24px" />
            </span>
          )}
          <span>{group.league.name}</span>
        </div>
        <ChevronDown className={cn("h-4 w-4 transition", !isOpen && "rotate-180")}/>
      </button>
      {isOpen && (
        <div className="space-y-3">
          {group.matches.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      )}
    </div>
  );
}
