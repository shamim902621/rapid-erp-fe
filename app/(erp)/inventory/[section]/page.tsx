import { notFound } from "next/navigation";
import { InventoryPage, type InventoryMode } from "../components";

const modes: InventoryMode[] = [
  "moves",
  "lots",
  "holds",
  "valuations",
  "adjustments",
  "transfers",
  "counts",
  "issues",
  "assembly",
  "reorder",
  "alerts",
  "transfer-ideas",
  "markdown",
  "range-planner",
  "analytics",
];

export function generateStaticParams() {
  return modes.map((section) => ({ section }));
}

export default async function InventorySectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!modes.includes(section as InventoryMode)) notFound();
  return <InventoryPage mode={section as InventoryMode} />;
}
