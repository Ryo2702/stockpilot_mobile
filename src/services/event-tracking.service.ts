import type { SQLiteDatabase } from "expo-sqlite";

import createId from "@/utils/createId";

export type EventProperty = string | number | boolean | null;
export type EventProperties = Record<string, EventProperty>;

type EventDatabase = Pick<SQLiteDatabase, "runAsync">;

/** Event keys other parts of the app react to. */
export const APP_EVENT_KEYS = {
  exitRequested: "app_exit_requested",
} as const;

export type AppEventListener = (properties: EventProperties) => void;

const listenersByKey = new Map<string, Set<AppEventListener>>();

/** Listen for one event key; returns a function that removes the listener. */
export function addAppEventListener(eventKey: string, listener: AppEventListener) {
  const key = eventKey.trim();
  const listeners = listenersByKey.get(key) ?? new Set<AppEventListener>();
  listeners.add(listener);
  listenersByKey.set(key, listeners);

  return () => {
    listeners.delete(listener);
    if (!listeners.size) listenersByKey.delete(key);
  };
}

export function emitAppEvent(eventKey: string, properties: EventProperties = {}) {
  for (const listener of [...(listenersByKey.get(eventKey.trim()) ?? [])]) {
    try {
      listener(properties);
    } catch {
      // ponytail: one failing listener must not stop the others.
    }
  }
}

export async function trackAppEvent(
  db: EventDatabase,
  eventName: string,
  properties: EventProperties = {},
) {
  const name = eventName.trim();
  if (!name) return;

  emitAppEvent(name, properties);

  try {
    await db.runAsync(
      `INSERT INTO app_events (id, event_name, properties_json, created_at)
       VALUES (?, ?, ?, ?)`,
      createId("event"),
      name,
      JSON.stringify(properties),
      new Date().toISOString(),
    );
  } catch {
    // ponytail: event logging is non-critical; never block the action being tracked.
  }
}
