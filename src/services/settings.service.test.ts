jest.mock("expo-secure-store", () => ({
  deleteItemAsync: async () => undefined,
  getItemAsync: async () => null,
  isAvailableAsync: async () => false,
  setItemAsync: async () => undefined,
}));

jest.mock("expo-crypto", () => ({
  CryptoDigestAlgorithm: { SHA256: "SHA256" },
  digestStringAsync: async (_algorithm: string, value: string) => "digest:" + value,
  getRandomBytesAsync: async () => new Uint8Array(16).fill(7),
}));

jest.mock("expo-local-authentication", () => ({
  AuthenticationType: { FINGERPRINT: 1 },
  authenticateAsync: async () => ({ success: false }),
  hasHardwareAsync: async () => false,
  isEnrolledAsync: async () => false,
  supportedAuthenticationTypesAsync: async () => [],
}));

import {
  getAppPin,
  getAppSecuritySettings,
  getTutorialCompleted,
  resetAppSecurity,
  saveAppRememberPin,
  saveAppPin,
  saveAppSecurityRecovery,
  saveTutorialCompleted,
  verifyAppSecurityRecovery,
} from "./settings.service";

function createSettingsDatabase() {
  const values = new Map<string, string>();
  return {
    database: {
      getFirstAsync: async <T,>(_query: string, key: string) => (
        values.has(key) ? { valueJson: values.get(key)! } as T : null
      ),
      runAsync: async (query: string, key: string, valueJson?: string) => {
        if (query.startsWith("DELETE")) {
          values.delete(key);
        } else if (valueJson !== undefined) {
          values.set(key, valueJson);
        }
      },
    },
    values,
  };
}

describe("security recovery", () => {
  it("saves 2 or 3 answers and never stores an answer in plain text", async () => {
    const { database, values } = createSettingsDatabase();
    const answers = [
      { questionId: "favorite-food" as const, answer: "Pancit" },
      { questionId: "childhood-nickname" as const, answer: "Migs" },
      { questionId: "first-pet" as const, answer: "Bantay" },
    ];

    const settingsDatabase = database as unknown as SQLiteDatabase;
    await saveAppSecurityRecovery(settingsDatabase, answers);
    expect((await getAppSecuritySettings(settingsDatabase)).rememberPin).toBe(false);
    await saveAppRememberPin(settingsDatabase, true);

    expect(values.get("app_security")).not.toContain("Pancit");
    await expect(verifyAppSecurityRecovery(settingsDatabase, answers.map((entry) => ({
      ...entry,
      answer: "  " + entry.answer.toUpperCase() + "  ",
    })))).resolves.toBe(true);
    await expect(verifyAppSecurityRecovery(settingsDatabase, [
      ...answers.slice(0, 2),
      { questionId: "first-pet" as const, answer: "Wrong answer" },
    ])).resolves.toBe(false);
    await expect(verifyAppSecurityRecovery(settingsDatabase, answers.slice(0, 2))).resolves.toBe(false);
    await expect(getAppSecuritySettings(settingsDatabase)).resolves.toEqual(expect.objectContaining({
      rememberPin: true,
      recoveryQuestions: expect.arrayContaining([expect.objectContaining({ questionId: "favorite-food" })]),
    }));

    await saveAppSecurityRecovery(settingsDatabase, answers.slice(0, 2));
    expect((await getAppSecuritySettings(settingsDatabase)).recoveryQuestions).toHaveLength(2);
    await expect(verifyAppSecurityRecovery(settingsDatabase, answers.slice(0, 2))).resolves.toBe(true);
  });

  it("rejects fewer than 2 or more than 3 questions when saving", async () => {
    const { database } = createSettingsDatabase();
    const settingsDatabase = database as unknown as SQLiteDatabase;
    const answers = [
      { questionId: "favorite-food" as const, answer: "Pancit" },
      { questionId: "childhood-nickname" as const, answer: "Migs" },
      { questionId: "first-pet" as const, answer: "Bantay" },
      { questionId: "first-school" as const, answer: "Rizal Academy" },
    ];

    await expect(saveAppSecurityRecovery(settingsDatabase, answers.slice(0, 1))).rejects.toThrow("2 or 3");
    await expect(saveAppSecurityRecovery(settingsDatabase, answers)).rejects.toThrow("2 or 3");
  });

  it("still recovers with an older 5-question setup", async () => {
    const { database, values } = createSettingsDatabase();
    const settingsDatabase = database as unknown as SQLiteDatabase;
    const answers = [
      { questionId: "favorite-food" as const, answer: "Pancit" },
      { questionId: "childhood-nickname" as const, answer: "Migs" },
      { questionId: "first-pet" as const, answer: "Bantay" },
      { questionId: "first-school" as const, answer: "Rizal Academy" },
      { questionId: "favorite-teacher" as const, answer: "Santos" },
    ];
    values.set("app_security", JSON.stringify({
      fingerprintEnabled: false,
      recoveryQuestions: answers.map(({ questionId, answer }) => ({
        questionId,
        salt: "salt",
        answerDigest: "digest:salt:" + answer.toLowerCase(),
      })),
    }));

    await expect(verifyAppSecurityRecovery(settingsDatabase, answers)).resolves.toBe(true);
    await expect(verifyAppSecurityRecovery(settingsDatabase, answers.slice(0, 3))).resolves.toBe(false);
  });

  it("clears the PIN and recovery settings when security is reset", async () => {
    const { database, values } = createSettingsDatabase();
    const settingsDatabase = database as unknown as SQLiteDatabase;

    await saveAppPin(settingsDatabase, "1234");
    await saveAppRememberPin(settingsDatabase, true);
    expect(await getAppPin(settingsDatabase)).toBe("1234");

    await resetAppSecurity(settingsDatabase);

    await expect(getAppPin(settingsDatabase)).resolves.toBeNull();
    await expect(getAppSecuritySettings(settingsDatabase)).resolves.toEqual({
      fingerprintEnabled: false,
      rememberPin: false,
      recoveryQuestions: [],
    });
    expect(values.has("app_pin")).toBe(false);
    expect(values.has("app_security")).toBe(false);
  });
});
import { describe, expect, it, jest } from "@jest/globals";
import type { SQLiteDatabase } from "expo-sqlite";

describe("tutorial", () => {
  it("is not completed until finished or skipped", async () => {
    const { database } = createSettingsDatabase();
    const settingsDatabase = database as unknown as SQLiteDatabase;

    await expect(getTutorialCompleted(settingsDatabase)).resolves.toBe(false);
    await saveTutorialCompleted(settingsDatabase);
    await expect(getTutorialCompleted(settingsDatabase)).resolves.toBe(true);
  });
});
