import { DatabaseSync } from "node:sqlite";
import { join } from "path";
import { assertStorageProviderSupported, createSqliteStorage } from "./db/storage.ts";
import { configureSqliteDatabase } from "./sqlite-config.ts";

export const dbPath = process.env.DB_PATH || join(process.cwd(), "dev.db");
assertStorageProviderSupported();
export const sqlite = new DatabaseSync(dbPath);

configureSqliteDatabase(sqlite);

export const storage = createSqliteStorage(sqlite);
