"use client";

import { ModulePage } from "../module-ui";
import { posConfigs } from "./data";

export default function PointOfSalePage() {
  return <ModulePage config={posConfigs.tills} />;
}
