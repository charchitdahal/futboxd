import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import { getFixtureDetail } from "@/lib/api-football";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MatchTimeline } from "@/components/matches/match-timeline";
import { notFound } from "next/navigation";

interface MatchDetailPageProps {
  params: { id: string };
}

export default async function MatchDetailPage({ params }: MatchDetailPageProps) {
  const match = await getFixtureDetail(params.id);
  if (!match) {
    notFound();
  }

  return (
    <div className="space-y-8 pb-20">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
        <ChevronLeft className="h-4 w-4" /> Back to matches
      </Link>

      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#5f2eea] via-[#4b6bff] to-[#18e0c0] p-1 shadow-[0_25px_65px_rgba(18,20,50,0.35)]">
        <div className="rounded-[calc(1.5rem-4px)] bg-black/20 p-6 text-white">
          <p className="text-xs uppercase tracking-[0.35em] text-white/70">{match.league.name}</p>
          <div className="mt-6 grid gap-6 text-center text-white lg:grid-cols-[1fr_auto_1fr]">
            <TeamScoreCard
              align="left"
              name={match.teams.home.name}
              logo={match.teams.home.logo}
              score={match.goals.home}
            />
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/70">{match.fixture.statusShort}</p>
              <p className="text-5xl font-black leading-tight">
                {match.goals.home ?? "-"} : {match.goals.away ?? "-"}
              </p>
              <p className="text-sm text-white/80">
                {new Date(match.fixture.date).toLocaleString("en", {
                  weekday: "short",
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </p>
            </div>
            <TeamScoreCard
              align="right"
              name={match.teams.away.name}
              logo={match.teams.away.logo}
              score={match.goals.away}
            />
          </div>
        </div>
      </section>

      <Tabs defaultValue="facts" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5 rounded-2xl border border-white/5 bg-[#0b1022]/80 p-1">
          {tabItems.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="rounded-xl text-xs font-semibold uppercase tracking-[0.25em] text-white/60 data-[state=active]:bg-white/10 data-[state=active]:text-white"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="facts">
          <MatchTimeline match={match} />
        </TabsContent>
        {tabItems
          .filter((tab) => tab.value !== "facts")
          .map((tab) => (
            <TabsContent key={tab.value} value={tab.value}>
              <PlaceholderBlock title={tab.label} />
            </TabsContent>
          ))}
      </Tabs>
    </div>
  );
}

const tabItems = [
  { value: "facts", label: "Facts" },
  { value: "commentary", label: "Commentary" },
  { value: "lineup", label: "Lineup" },
  { value: "table", label: "Table" },
  { value: "stats", label: "Stats" },
];

interface TeamScoreCardProps {
  name: string;
  logo?: string | null;
  score: number | null;
  align: "left" | "right";
}

function TeamScoreCard({ name, logo, score, align }: TeamScoreCardProps) {
  return (
    <div className={align === "right" ? "ml-auto text-right" : "mr-auto text-left"}>
      <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-3xl bg-white/10">
        {logo && <Image src={logo} alt={name} fill sizes="80px" className="object-cover" />}
      </div>
      <p className="mt-3 text-xs uppercase tracking-[0.3em] text-white/70">{align === "right" ? "Away" : "Home"}</p>
      <p className="text-2xl font-bold text-white">{name}</p>
      <p className="text-4xl font-black text-white/90">{score ?? "-"}</p>
    </div>
  );
}

function PlaceholderBlock({ title }: { title: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-white/10 bg-[#080b18] p-10 text-center text-sm text-white/60">
      {title} view coming next.
    </div>
  );
}
