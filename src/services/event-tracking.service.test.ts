import { describe, expect, it } from "@jest/globals";
import type { SQLiteDatabase } from "expo-sqlite";

import { addAppEventListener, trackAppEvent } from "./event-tracking.service";

describe("event tracking service", () => {
  it("stores a named event with its properties without blocking the caller", async () => {
    let parameters: unknown[] = [];
    const database = {
      runAsync: async (_query: string, ...values: unknown[]) => {
        parameters = values;
      },
    } as unknown as SQLiteDatabase;

    await trackAppEvent(database, "button_pressed", {
      kind: "button",
      label: "Save changes",
      variant: "primary",
    });

    expect(parameters[0]).toEqual(expect.any(String));
    expect(parameters[1]).toBe("button_pressed");
    expect(JSON.parse(String(parameters[2]))).toEqual({
      kind: "button",
      label: "Save changes",
      variant: "primary",
    });
    expect(parameters[3]).toEqual(expect.any(String));
  });

  it("notifies listeners for their event key until removed, even if storing fails", async () => {
    const failingDatabase = {
      runAsync: async () => {
        throw new Error("database unavailable");
      },
    } as unknown as SQLiteDatabase;
    const received: unknown[] = [];
    const remove = addAppEventListener("app_exit_requested", (properties) => received.push(properties));

    await trackAppEvent(failingDatabase, "button_pressed", { label: "Other" });
    await trackAppEvent(failingDatabase, "app_exit_requested", { source: "test" });
    remove();
    await trackAppEvent(failingDatabase, "app_exit_requested", { source: "after removal" });

    expect(received).toEqual([{ source: "test" }]);
  });
});
