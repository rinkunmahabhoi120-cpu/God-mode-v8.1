import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { StatCardProps } from "@/types";

export default function StatCard({ label, value, trend, trendUp, icon }: StatCardProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-5 transition-all hover:border-white/10 hover:bg-white/[0.05]">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">{label}</p>
        {icon && <span className="text-zinc-600">{icon}</span>}
      </div>
      <p className="text-2xl font-bold tracking-tight text-white">{value}</p>
      {trend && (
        <div
          className={cn(
            "flex items-center gap-1 text-xs font-medium",
            trendUp ? "text-emerald-400" : "text-red-400"
          )}
        >
          {trendUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          {trend} vs last month
        </div>
      )}
    </div>
  );
}
