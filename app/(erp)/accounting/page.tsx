"use client";

import { ModulePage } from "../module-ui";
import { accountingConfigs } from "./data";

export default function AccountingPage() {
  return <ModulePage config={accountingConfigs.balances} />;
}
