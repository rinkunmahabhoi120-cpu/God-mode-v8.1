import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4 bg-zinc-950 text-zinc-300">
      <p className="text-6xl font-bold text-zinc-700">404</p>
      <p className="text-lg font-medium text-white">Page not found</p>
      <Link
        href="/dashboard"
        className="mt-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-500"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}
