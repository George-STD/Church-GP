"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { EPISODE_COUNT, type EpisodeId } from "@/types/theophany";

const STORAGE_KEY = "theophanies-watched-episodes-v1";
const EMPTY_IDS: EpisodeId[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedIds: EpisodeId[] = EMPTY_IDS;

function isValidEpisodeId(n: unknown): n is EpisodeId {
  return typeof n === "number" && Number.isInteger(n) && n >= 1 && n <= EPISODE_COUNT;
}

function readWatchedSnapshot(): EpisodeId[] {
  if (typeof window === "undefined") return EMPTY_IDS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedIds;
    cachedRaw = raw;
    if (!raw) {
      cachedIds = EMPTY_IDS;
      return cachedIds;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      cachedIds = EMPTY_IDS;
      return cachedIds;
    }
    const unique = Array.from(new Set(parsed.filter(isValidEpisodeId))).sort((a, b) => a - b);
    cachedIds = unique.length > 0 ? unique : EMPTY_IDS;
    return cachedIds;
  } catch {
    return EMPTY_IDS;
  }
}

function writeWatchedIds(ids: EpisodeId[]) {
  const unique = Array.from(new Set(ids.filter(isValidEpisodeId))).sort((a, b) => a - b);
  const raw = JSON.stringify(unique);
  cachedRaw = raw;
  cachedIds = unique.length > 0 ? unique : EMPTY_IDS;
  try {
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    /* ignore quota / private-mode storage errors */
  }
  listeners.forEach((cb) => cb());
}

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      onStoreChange();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener("storage", handleStorage);
  };
}

function getServerSnapshot(): EpisodeId[] {
  return EMPTY_IDS;
}

export function useWatchedEpisodes() {
  const watchedIds = useSyncExternalStore(subscribe, readWatchedSnapshot, getServerSnapshot);

  const watchedSet = useMemo(() => new Set<EpisodeId>(watchedIds), [watchedIds]);

  const isWatched = useCallback((id: EpisodeId) => watchedSet.has(id), [watchedSet]);

  const toggleWatched = useCallback((id: EpisodeId) => {
    const current = readWatchedSnapshot();
    const exists = current.includes(id);
    writeWatchedIds(exists ? current.filter((item) => item !== id) : [...current, id]);
  }, []);

  const setWatched = useCallback((id: EpisodeId, watched: boolean) => {
    const current = readWatchedSnapshot();
    const exists = current.includes(id);
    if (watched && !exists) {
      writeWatchedIds([...current, id]);
    } else if (!watched && exists) {
      writeWatchedIds(current.filter((item) => item !== id));
    }
  }, []);

  const count = watchedIds.length;
  const percentage = Math.round((count / EPISODE_COUNT) * 100);

  return {
    watchedIds,
    watchedSet,
    isWatched,
    toggleWatched,
    setWatched,
    count,
    total: EPISODE_COUNT,
    percentage,
  };
}
