"use client";

import { ModulePage } from "../module-ui";
import { ecommerceConfigs } from "./data";

export default function EcommercePage() {
  return <ModulePage config={ecommerceConfigs.orders} />;
}
