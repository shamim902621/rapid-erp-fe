"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { CatalogState } from "./settings-catalog-data";
import { readCatalogSnapshot } from "./settings-catalog-data";

export function useSettingsCatalog<T>(
  storageKey: string,
  eventName: string,
  parseSnapshot: (snapshot: string) => CatalogState<T>,
) {
  const snapshot = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("storage", onStoreChange);
      window.addEventListener(eventName, onStoreChange);
      return () => {
        window.removeEventListener("storage", onStoreChange);
        window.removeEventListener(eventName, onStoreChange);
      };
    },
    () => readCatalogSnapshot(storageKey),
    () => "",
  );

  return useMemo(() => parseSnapshot(snapshot), [parseSnapshot, snapshot]);
}
