"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { formatNumber } from "@/lib/utils";
import type { Video } from "@/types";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-white/10 bg-zinc-900 px-3 py-2 text-xs shadow-xl">
      <p className="mb-1 max-w-[160px] truncate font-semibold text-zinc-200">{label}</p>
      <p className="text-violet-400">Views: {formatNumber(payload[0]?.value ?? 0)}</p>
    </div>
  );
};

export default function AnalyticsChart({ videos }: { videos: Video[] }) {
  const data = videos.slice(0, 7).map((v) => ({
    name: v.title.length > 18 ? v.title.slice(0, 18) + "…" : v.title,
    views: v.views,
  }));

  return (
    <div className="rounded-xl border border-white/5 bg-white/[0.02]">
      <div className="border-b border-white/5 px-6 py-4">
        <h2 className="text-sm font-semibold text-white">Views by Video</h2>
      </div>
      <div className="p-4">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data} barSize={28}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fill: "#71717a", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#71717a", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => formatNumber(v)}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
            <Bar dataKey="views" radius={[4, 4, 0, 0]}>
              {data.map((_, i) => (
                <Cell
                  key={i}
                  fill={i === 0 ? "#7c3aed" : `rgba(124,58,237,${0.7 - i * 0.08})`}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
