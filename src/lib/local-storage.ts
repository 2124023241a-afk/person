"use client";

import { useSyncExternalStore } from "react";

export interface StorageStore<T> {
  get(): T | null;
  subscribe(onChange: () => void): () => void;
  write(value: T | null): void;
}

export function createStorageStore<T>(
  key: string,
  parse: (raw: string | null) => T | null,
  serialize: (value: T) => string = (value) => JSON.stringify(value)
): StorageStore<T> {
  let value: T | null = null;
  if (typeof window !== "undefined") {
    try {
      value = parse(window.localStorage.getItem(key));
    } catch {
      value = null;
    }
  }

  const listeners = new Set<() => void>();

  return {
    get() {
      return value;
    },
    subscribe(onChange) {
      listeners.add(onChange);
      return () => {
        listeners.delete(onChange);
      };
    },
    write(next) {
      value = next;
      try {
        if (next === null) {
          window.localStorage.removeItem(key);
        } else {
          window.localStorage.setItem(key, serialize(next));
        }
      } catch {
        // Ignore storage failures (private mode, quota, etc.).
      }
      for (const listener of listeners) listener();
    },
  };
}

export function useStorageValue<T>(store: StorageStore<T>): T | null {
  return useSyncExternalStore(store.subscribe, store.get, () => null);
}
