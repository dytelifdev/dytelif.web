"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { OfferingPaths } from "@/i18n/routes";

const AlternatePaths = createContext<readonly OfferingPaths[]>([]);

/**
 * Pages added in Studio, in both languages, for the language switches below it (the header's
 * and the phone menu's): the code alone cannot pair their addresses.
 */
export function AlternatePathsProvider({ paths, children }: { paths: OfferingPaths[]; children: ReactNode }) {
  return <AlternatePaths value={paths}>{children}</AlternatePaths>;
}

export function useAlternatePaths() {
  return useContext(AlternatePaths);
}
