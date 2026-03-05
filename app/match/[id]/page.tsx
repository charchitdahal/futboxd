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
    <div className="space-y-6 pb-20">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white">
        <ChevronLeft className="h-4 w-4" /> Back to matches
      </Link>

      <div className="rounded-3xl bg-[#111] p-6">
        <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">{match.league.name}</p>
        <div className="mt-6 grid grid-cols-3 items-center gap-4 text-center text-white">
          <TeamScoreCard
            name={match.teams.home.name}
            logo={match.teams.home.logo}
            score={match.goals.home}
          />
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">{match.fixture.statusShort}</p>
            <p className="text-4xl font-black text-white">
              {match.goals.home ?? "-"} : {match.goals.away ?? "-"}
            </p>
            <p className="text-xs text-muted-foreground">
              {new Date(match.fixture.date).toLocaleString("en", {
                weekday: "short",
                hour: "numeric",
                minute: "2-digit",
              })}
            </p>
          </div>
          <TeamScoreCard
            name={match.teams.away.name}
            logo={match.teams.away.logo}
            score={match.goals.away}
            align="right"
          />
        </div>
      </div>

      <Tabs defaultValue="facts" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5 bg-[#111]">
          {tabItems.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} className="data-[state=active]:bg-primary/20">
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
  align?: "left" | "right";
}

function TeamScoreCard({ name, logo, score, align = "left" }: TeamScoreCardProps) {
  return (
    <div className={align === "right" ? "ml-auto text-right" : "mr-auto text-left"}>
      <div className="relative mx-auto h-16 w-16 overflow-hidden rounded-full bg-[#1f1f1f]">
        {logo && <Image src={logo} alt={name} fill sizes="64px" className="object-cover" />}
      </div>
      <p className="mt-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">{align === "right" ? "Away" : "Home"}</p>
      <p className="text-xl font-bold text-white">{name}</p>
      <p className="text-3xl font-black text-primary">{score ?? "-"}</p>
    </div>
  );
}

function PlaceholderBlock({ title }: { title: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-border/60 bg-[#0f0f0f] p-10 text-center text-sm text-muted-foreground">
      {title} view coming next.
    </div>
  );
}
