import { AlertTriangle, RefreshCw, Loader2, Wifi, WifiOff } from "lucide-react";
import { cn } from "@/lib/utils";

// ── Spinner ────────────────────────────────────────────────────────────────

interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Spinner({ size = "md", className }: SpinnerProps) {
  const sizeMap = { sm: "h-4 w-4", md: "h-6 w-6", lg: "h-10 w-10" };
  return (
    <Loader2
      className={cn("animate-spin text-zinc-400", sizeMap[size], className)}
    />
  );
}

// ── Full-page loading ──────────────────────────────────────────────────────

export function PageLoader({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="flex h-full min-h-[400px] flex-col items-center justify-center gap-4 text-zinc-500">
      <Spinner size="lg" />
      <p className="text-sm tracking-wide">{label}</p>
    </div>
  );
}

// ── Card skeleton ──────────────────────────────────────────────────────────

export function CardSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-xl border border-white/5 bg-white/[0.03] p-6",
        className
      )}
    >
      <div className="mb-4 h-3 w-1/3 rounded bg-white/10" />
      <div className="mb-2 h-8 w-2/3 rounded bg-white/10" />
      <div className="h-3 w-1/2 rounded bg-white/[0.06]" />
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="animate-pulse space-y-2">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-4 rounded-lg border border-white/5 bg-white/[0.02] px-4 py-3"
        >
          <div className="h-3 w-2/5 rounded bg-white/10" />
          <div className="ml-auto h-3 w-16 rounded bg-white/10" />
          <div className="h-3 w-16 rounded bg-white/10" />
          <div className="h-3 w-16 rounded bg-white/10" />
        </div>
      ))}
    </div>
  );
}

export function ChartSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-xl border border-white/5 bg-white/[0.03]",
        className
      )}
    >
      <div className="border-b border-white/5 px-6 py-4">
        <div className="h-4 w-1/4 rounded bg-white/10" />
      </div>
      <div className="flex h-48 items-end gap-2 px-6 pb-6 pt-4">
        {Array.from({ length: 7 }).map((_, i) => (
          <div
            key={i}
            className="flex-1 rounded-t bg-white/10"
            style={{ height: `${30 + Math.random() * 60}%` }}
          />
        ))}
      </div>
    </div>
  );
}

// ── Error states ──────────────────────────────────────────────────────────

interface ErrorCardProps {
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorCard({ message = "Something went wrong", onRetry, className }: ErrorCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4 rounded-xl border border-red-500/20 bg-red-500/5 px-6 py-10 text-center",
        className
      )}
    >
      <AlertTriangle className="h-8 w-8 text-red-400" />
      <p className="max-w-xs text-sm text-zinc-400">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 transition-colors hover:bg-white/10"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Retry
        </button>
      )}
    </div>
  );
}

export function InlineError({ message, className }: { message: string; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-sm text-red-400", className)}>
      <AlertTriangle className="h-3.5 w-3.5 flex-shrink-0" />
      <span>{message}</span>
    </div>
  );
}

// ── Empty state ───────────────────────────────────────────────────────────

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-6 py-14 text-center",
        className
      )}
    >
      {icon && <div className="text-zinc-600">{icon}</div>}
      <p className="text-sm font-medium text-zinc-300">{title}</p>
      {description && <p className="max-w-xs text-xs text-zinc-500">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

// ── Connection badge ──────────────────────────────────────────────────────

export function ConnectionStatus({ connected }: { connected: boolean }) {
  return (
    <div
      className={cn(
        "flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
        connected
          ? "bg-emerald-500/10 text-emerald-400"
          : "bg-red-500/10 text-red-400"
      )}
    >
      {connected ? (
        <><Wifi className="h-3 w-3" /> Live</>
      ) : (
        <><WifiOff className="h-3 w-3" /> Offline</>
      )}
    </div>
  );
}
