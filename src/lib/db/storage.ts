import type { DatabaseSync } from "node:sqlite";

export interface StorageRunResult {
  changes: number;
  lastInsertRowid?: number | bigint;
}

export interface StorageStatement {
  get(...params: unknown[]): unknown;
  all(...params: unknown[]): unknown[];
  run(...params: unknown[]): StorageRunResult;
}

export interface StorageAdapter {
  prepare(sql: string): StorageStatement;
  exec(sql: string): void;
}

export function assertStorageProviderSupported(): void {
  const url = (process.env.DATABASE_URL || "").trim();
  if (url && !/^(file:|sqlite:)/i.test(url)) {
    throw new Error(
      "DATABASE_URL points to an external provider but the PostgreSQL adapter is not implemented yet. Remove DATABASE_URL or wait for the migration in docs/SCALING.md."
    );
  }
}

export function createSqliteStorage(db: DatabaseSync): StorageAdapter {
  return {
    prepare(sql: string) {
      return db.prepare(sql) as unknown as StorageStatement;
    },
    exec(sql: string) {
      db.exec(sql);
    },
  };
}
