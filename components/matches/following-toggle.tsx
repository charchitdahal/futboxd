import { BellRing } from "lucide-react";
import { cn } from "@/lib/utils";

interface FollowingToggleProps {
  active: boolean;
  onToggle: (value: boolean) => void;
}

export function FollowingToggle({ active, onToggle }: FollowingToggleProps) {
  return (
    <button
      type="button"
      onClick={() => onToggle(!active)}
      className={cn(
        "flex w-full items-center justify-between rounded-3xl border px-5 py-4 text-left transition",
        active
          ? "border-transparent bg-gradient-to-r from-[#5f2eea] via-[#4b6bff] to-[#18e0c0] text-white shadow-[0_20px_45px_rgba(18,20,50,0.45)]"
          : "border-white/5 bg-[#0a0e1d] text-white/70 hover:border-white/20"
      )}
    >
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-white/60">Following</p>
        <p className="text-base font-semibold text-white">Surface my teams first</p>
      </div>
      <div className={cn("rounded-full border p-3", active ? "border-white/50 bg-white/10" : "border-white/10 bg-white/5") }>
        <BellRing className={cn("h-5 w-5", active ? "text-white" : "text-white/70")} />
      </div>
    </button>
  );
}
