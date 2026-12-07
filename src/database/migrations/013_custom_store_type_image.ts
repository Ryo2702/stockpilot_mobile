import type { DatabaseExecutor, Migration } from "../migrate";

async function hasCustomStoreTypeImage(db: DatabaseExecutor) {
  return (await db.getAllAsync<{ name: string }>("PRAGMA table_info(stores)"))
    .some(({ name }) => name === "custom_store_type_image");
}

export const customStoreTypeImageMigration: Migration = {
  version: 13,
  name: "custom_store_type_image",
  isApplied: hasCustomStoreTypeImage,
  async up(db) {
    if (!await hasCustomStoreTypeImage(db)) {
      await db.execAsync("ALTER TABLE stores ADD COLUMN custom_store_type_image TEXT NULL;");
    }
  },
};
