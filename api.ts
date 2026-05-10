const WEBHOOK_BASE = "https://rinkun1.app.n8n.cloud/webhook";

export const ENDPOINTS = {
  main: `${WEBHOOK_BASE}/godmode-v8`,
  log: `${WEBHOOK_BASE}/godmode-v8-log`,
  error: `${WEBHOOK_BASE}/godmode-v8-error`,
} as const;

export interface WebhookPayload {
  action: string;
  channel?: string;
  params?: Record<string, unknown>;
}

export interface AnalyticsResponse {
  status: "success" | "error";
  channel: string;
  analytics: {
    subscribers: number;
    views: number;
    watch_time: number;
    estimated_revenue: number;
  };
  videos: Array<{
    title: string;
    views: number;
    likes: number;
    comments: number;
    ctr: number;
    revenue: number;
  }>;
  ideas: Array<{
    title: string;
    score: number;
    category: string;
  }>;
}

async function post<T>(url: string, body: unknown, timeout = 30000): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    }

    return res.json() as Promise<T>;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchChannelAnalytics(channel: string): Promise<AnalyticsResponse> {
  return post<AnalyticsResponse>(ENDPOINTS.main, {
    action: "get_analytics",
    channel,
  });
}

export async function fetchAllChannels(): Promise<AnalyticsResponse[]> {
  return post<AnalyticsResponse[]>(ENDPOINTS.main, {
    action: "get_all_channels",
  });
}

export async function generateIdeas(channel: string, params?: Record<string, unknown>): Promise<AnalyticsResponse> {
  return post<AnalyticsResponse>(ENDPOINTS.main, {
    action: "generate_ideas",
    channel,
    params,
  });
}

export async function generateContent(payload: WebhookPayload): Promise<AnalyticsResponse> {
  return post<AnalyticsResponse>(ENDPOINTS.main, payload);
}

export async function logEvent(event: Record<string, unknown>): Promise<void> {
  try {
    await post(ENDPOINTS.log, { ...event, timestamp: new Date().toISOString() });
  } catch {
    // non-blocking
  }
}

export async function reportError(error: unknown, context?: Record<string, unknown>): Promise<void> {
  try {
    await post(ENDPOINTS.error, {
      error: error instanceof Error ? error.message : String(error),
      context,
      timestamp: new Date().toISOString(),
    });
  } catch {
    // non-blocking
  }
}
