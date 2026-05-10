"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html>
      <body className="flex h-screen flex-col items-center justify-center gap-6 bg-zinc-950 text-zinc-300">
        <AlertTriangle className="h-12 w-12 text-red-500" />
        <div className="text-center">
          <h1 className="text-xl font-bold text-white">Something went wrong</h1>
          <p className="mt-1 text-sm text-zinc-500">{error.message}</p>
        </div>
        <button
          onClick={reset}
          className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-500"
        >
          <RefreshCw className="h-4 w-4" /> Try again
        </button>
      </body>
    </html>
  );
}
