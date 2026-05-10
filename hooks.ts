import { useState, useEffect, useCallback, useRef } from "react";
import {
  fetchChannelAnalytics,
  fetchAllChannels,
  generateIdeas,
  generateContent,
  reportError,
  type AnalyticsResponse,
  type WebhookPayload,
} from "@/lib/api";

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useChannelAnalytics(channel: string | null): FetchState<AnalyticsResponse> {
  const [data, setData] = useState<AnalyticsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const fetch = useCallback(async () => {
    if (!channel) return;
    abortRef.current?.abort();
    abortRef.current = new AbortController();

    setLoading(true);
    setError(null);
    try {
      const res = await fetchChannelAnalytics(channel);
      setData(res);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to fetch analytics";
      setError(msg);
      reportError(err, { channel, hook: "useChannelAnalytics" });
    } finally {
      setLoading(false);
    }
  }, [channel]);

  useEffect(() => {
    fetch();
    return () => abortRef.current?.abort();
  }, [fetch]);

  return { data, loading, error, refetch: fetch };
}

export function useAllChannels(): FetchState<AnalyticsResponse[]> {
  const [data, setData] = useState<AnalyticsResponse[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchAllChannels();
      setData(res);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to fetch channels";
      setError(msg);
      reportError(err, { hook: "useAllChannels" });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  return { data, loading, error, refetch: fetch };
}

interface MutationState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  execute: (...args: unknown[]) => Promise<T | null>;
  reset: () => void;
}

export function useGenerateIdeas(channel: string | null): MutationState<AnalyticsResponse> {
  const [data, setData] = useState<AnalyticsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(async (params?: unknown) => {
    if (!channel) return null;
    setLoading(true);
    setError(null);
    try {
      const res = await generateIdeas(channel, params as Record<string, unknown>);
      setData(res);
      return res;
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to generate ideas";
      setError(msg);
      reportError(err, { channel, hook: "useGenerateIdeas" });
      return null;
    } finally {
      setLoading(false);
    }
  }, [channel]);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
  }, []);

  return { data, loading, error, execute, reset };
}

export function useWebhook(): MutationState<AnalyticsResponse> {
  const [data, setData] = useState<AnalyticsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(async (payload: unknown) => {
    setLoading(true);
    setError(null);
    try {
      const res = await generateContent(payload as WebhookPayload);
      setData(res);
      return res;
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Webhook call failed";
      setError(msg);
      reportError(err, { hook: "useWebhook" });
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
  }, []);

  return { data, loading, error, execute, reset };
}

export function usePolling<T>(
  fetcher: () => Promise<T>,
  intervalMs = 60000,
  enabled = true
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const run = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetcher();
      setData(res);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Polling error");
    } finally {
      setLoading(false);
    }
  }, [fetcher]);

  useEffect(() => {
    if (!enabled) return;
    run();
    timerRef.current = setInterval(run, intervalMs);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [run, intervalMs, enabled]);

  return { data, loading, error, refetch: run };
}
