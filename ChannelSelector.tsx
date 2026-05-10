"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  channels: string[];
  active: string;
  onChange: (channel: string) => void;
}

export default function ChannelSelector({ channels, active, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-300 transition-all hover:bg-white/10"
      >
        <span className="max-w-[120px] truncate">{active || "Select channel"}</span>
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-1.5 min-w-[180px] overflow-hidden rounded-xl border border-white/10 bg-zinc-900 shadow-2xl">
          {channels.map((c) => (
            <button
              key={c}
              onClick={() => { onChange(c); setOpen(false); }}
              className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm text-zinc-300 hover:bg-white/5"
            >
              <span className="truncate">{c}</span>
              {c === active && <Check className="ml-2 h-3.5 w-3.5 text-violet-400" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
