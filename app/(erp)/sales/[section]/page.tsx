import { notFound } from "next/navigation";
import { SalesPage, type SalesMode } from "../components";

const modes: SalesMode[] = [
  "quotations",
  "proforma",
  "orders",
  "approvals",
  "deliveries",
  "schedule",
  "delivery-slots",
  "my-deliveries",
  "invoices",
  "customer-credits",
  "exports",
  "analytics",
];

export function generateStaticParams() {
  return modes.map((section) => ({ section }));
}

export default async function SalesSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!modes.includes(section as SalesMode)) notFound();
  return <SalesPage mode={section as SalesMode} />;
}
