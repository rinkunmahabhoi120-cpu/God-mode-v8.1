"use client";

import { useState } from "react";
import { Wand2, Send } from "lucide-react";
import { useWebhook } from "@/lib/hooks";
import { useChannel } from "@/lib/channel-context";
import { InlineError, Spinner } from "@/components/States";

export default function GeneratePanel() {
  const { activeChannel } = useChannel();
  const { loading, error, execute } = useWebhook();
  const [prompt, setPrompt] = useState("");

  const handleSubmit = async () => {
    if (!prompt.trim() || !activeChannel) return;
    await execute({ action: "generate_ideas", channel: activeChannel, params: { prompt } });
    setPrompt("");
  };

  return (
    <div className="rounded-xl border border-white/5 bg-white/[0.02] p-5">
      <div className="mb-4 flex items-center gap-2">
        <Wand2 className="h-4 w-4 text-violet-400" />
        <h3 className="text-sm font-semibold text-white">Quick Generate</h3>
      </div>
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        rows={3}
        placeholder="Enter a topic or idea..."
        className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-300 placeholder:text-zinc-600 focus:border-violet-500/50 focus:outline-none"
      />
      {error && <InlineError message={error} className="mt-2" />}
      <button
        onClick={handleSubmit}
        disabled={loading || !prompt.trim()}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-violet-600 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
      >
        {loading ? <><Spinner size="sm" /> Generating...</> : <><Send className="h-3.5 w-3.5" /> Generate</>}
      </button>
    </div>
  );
}
