import { AdsPage, AnalystPage, BudgetPage, CalendarPage } from "../../components";

const sections = ["calendar", "ads", "budget", "analyst"] as const;

export function generateStaticParams() {
  return sections.map((section) => ({ section }));
}

export default async function CampaignSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (section === "calendar") return <CalendarPage />;
  if (section === "ads") return <AdsPage />;
  if (section === "budget") return <BudgetPage />;
  if (section === "analyst") return <AnalystPage />;
  return null;
}
