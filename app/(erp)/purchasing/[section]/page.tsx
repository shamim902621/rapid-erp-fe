import { notFound } from "next/navigation";
import { PurchasingPage, type PurchasingMode } from "../components";

const modes: PurchasingMode[] = [
  "requisitions",
  "rfqs",
  "approvals",
  "replenish",
  "reorder",
  "shipments",
  "receipts",
  "invoices",
  "returns",
  "debit-notes",
  "credit-notes",
  "rebates",
  "claims",
  "suppliers",
  "costing",
  "finance",
  "reconcile",
  "analytics",
];

export function generateStaticParams() {
  return modes.map((section) => ({ section }));
}

export default async function PurchasingSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!modes.includes(section as PurchasingMode)) notFound();
  return <PurchasingPage mode={section as PurchasingMode} />;
}
