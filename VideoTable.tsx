import { formatNumber, formatCurrency, cn } from "@/lib/utils";
import type { Video } from "@/types";

export default function VideoTable({ videos }: { videos: Video[] }) {
  if (!videos.length) {
    return <p className="py-8 text-center text-sm text-zinc-500">No videos found.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-white/5">
            {["Title", "Views", "Likes", "Comments", "CTR", "Revenue"].map((h) => (
              <th
                key={h}
                className={cn(
                  "pb-3 text-xs font-semibold uppercase tracking-widest text-zinc-500",
                  h === "Title" ? "text-left" : "text-right"
                )}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.04]">
          {videos.map((v, i) => (
            <tr key={i} className="transition-colors hover:bg-white/[0.02]">
              <td className="max-w-xs py-3 pr-4">
                <p className="truncate font-medium text-zinc-200">{v.title}</p>
              </td>
              <td className="py-3 text-right text-zinc-400">{formatNumber(v.views)}</td>
              <td className="py-3 text-right text-zinc-400">{formatNumber(v.likes)}</td>
              <td className="py-3 text-right text-zinc-400">{formatNumber(v.comments)}</td>
              <td className="py-3 text-right">
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-xs font-semibold",
                    v.ctr >= 7
                      ? "bg-emerald-500/15 text-emerald-400"
                      : v.ctr >= 4
                      ? "bg-amber-500/15 text-amber-400"
                      : "bg-zinc-500/15 text-zinc-400"
                  )}
                >
                  {v.ctr}%
                </span>
              </td>
              <td className="py-3 text-right font-semibold text-emerald-400">
                {formatCurrency(v.revenue)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
