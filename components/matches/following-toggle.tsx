import { BellRing } from "lucide-react";
import { cn } from "@/lib/utils";

interface FollowingToggleProps {
  active: boolean;
  onToggle: (value: boolean) => void;
}

export function FollowingToggle({ active, onToggle }: FollowingToggleProps) {
  return (
    <button
      onClick={() => onToggle(!active)}
      className={cn(
        "flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition",
        active ? "border-primary/60 bg-primary/10 text-primary" : "border-border/40 bg-[#0f0f0f] text-muted-foreground"
      )}
    >
      <div>
        <p className="text-xs uppercase tracking-[0.2em]">Following</p>
        <p className="text-base font-semibold text-foreground">Surface my teams first</p>
      </div>
      <div className="rounded-full bg-primary/10 p-2 text-primary">
        <BellRing className="h-5 w-5" />
      </div>
    </button>
  );
}
