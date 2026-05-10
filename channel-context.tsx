"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

interface ChannelContextValue {
  activeChannel: string | null;
  setActiveChannel: (channel: string) => void;
  channels: string[];
  addChannel: (channel: string) => void;
  removeChannel: (channel: string) => void;
}

const ChannelContext = createContext<ChannelContextValue | null>(null);

const DEFAULT_CHANNELS = [
  "USA Channel 1",
  "USA Channel 2",
  "UK Channel 1",
  "CA Channel 1",
];

export function ChannelProvider({ children }: { children: ReactNode }) {
  const [activeChannel, setActiveChannelState] = useState<string>("USA Channel 1");
  const [channels, setChannels] = useState<string[]>(DEFAULT_CHANNELS);

  const setActiveChannel = useCallback((channel: string) => {
    setActiveChannelState(channel);
  }, []);

  const addChannel = useCallback((channel: string) => {
    setChannels((prev) => (prev.includes(channel) ? prev : [...prev, channel]));
  }, []);

  const removeChannel = useCallback((channel: string) => {
    setChannels((prev) => prev.filter((c) => c !== channel));
    setActiveChannelState((prev) => (prev === channel ? channels[0] ?? null : prev));
  }, [channels]);

  return (
    <ChannelContext.Provider value={{ activeChannel, setActiveChannel, channels, addChannel, removeChannel }}>
      {children}
    </ChannelContext.Provider>
  );
}

export function useChannel(): ChannelContextValue {
  const ctx = useContext(ChannelContext);
  if (!ctx) throw new Error("useChannel must be used within ChannelProvider");
  return ctx;
}
