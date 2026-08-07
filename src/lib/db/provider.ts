import { sqlite } from "../sqlite.ts";
import { assertStorageProviderSupported, createSqliteStorage, type StorageAdapter } from "./storage.ts";

const sqliteStorage: StorageAdapter = createSqliteStorage(sqlite);

export function createStorageAdapter(): StorageAdapter {
  assertStorageProviderSupported();
  return sqliteStorage;
}
