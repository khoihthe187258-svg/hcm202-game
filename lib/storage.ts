"use client";

const SAVE_KEY = "hcm-game-save-v1";
const MUTE_KEY = "hcm-game-muted-v1";

export type GameSave = {
  completed: string[];
  bossComplete: boolean;
  victoryReached: boolean;
  reflections: Record<string, "A" | "B">;
  lastPlayed: string;
};

export function loadSave(): GameSave | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as Partial<GameSave>;
    if (!data || !Array.isArray(data.completed)) return null;
    return {
      completed: data.completed,
      bossComplete: data.bossComplete ?? false,
      victoryReached: data.victoryReached ?? false,
      reflections: data.reflections ?? {},
      lastPlayed: data.lastPlayed ?? new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveProgress(partial: Partial<GameSave>): void {
  if (typeof window === "undefined") return;
  try {
    const current = loadSave() ?? {
      completed: [],
      bossComplete: false,
      victoryReached: false,
      reflections: {},
      lastPlayed: new Date().toISOString(),
    };
    const next: GameSave = {
      ...current,
      ...partial,
      reflections: {
        ...(current.reflections ?? {}),
        ...(partial.reflections ?? {}),
      },
      lastPlayed: new Date().toISOString(),
    };
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(next));
  } catch {
    // Silently fail on quota / privacy
  }
}

export function clearSave(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(SAVE_KEY);
  } catch {}
}

export function hasSave(): boolean {
  const s = loadSave();
  return !!s && (s.completed.length > 0 || s.bossComplete || s.victoryReached);
}

export function loadMuted(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(MUTE_KEY) === "1";
  } catch {
    return false;
  }
}

export function saveMuted(muted: boolean): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
  } catch {}
}
