import { notFound } from "next/navigation";
import {
  FleetApprovalsPage,
  FleetContractsPage,
  FleetDriversPage,
  FleetExpensesPage,
  FleetRosterPage,
  FleetRoutesPage,
  FleetSchedulePage,
  FleetVehiclesPage,
  FleetVendorsPage,
  TripRequestsPage,
} from "../components";

const sections = [
  "approvals",
  "schedule",
  "trip-requests",
  "roster",
  "routes",
  "vehicles",
  "drivers",
  "vendors",
  "contracts",
  "expenses",
] as const;

export function generateStaticParams() {
  return sections.map((section) => ({ section }));
}

export default async function FleetSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (section === "approvals") return <FleetApprovalsPage />;
  if (section === "schedule") return <FleetSchedulePage />;
  if (section === "trip-requests") return <TripRequestsPage />;
  if (section === "roster") return <FleetRosterPage />;
  if (section === "routes") return <FleetRoutesPage />;
  if (section === "vehicles") return <FleetVehiclesPage />;
  if (section === "drivers") return <FleetDriversPage />;
  if (section === "vendors") return <FleetVendorsPage />;
  if (section === "contracts") return <FleetContractsPage />;
  if (section === "expenses") return <FleetExpensesPage />;
  notFound();
}
