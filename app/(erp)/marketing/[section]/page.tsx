import { notFound } from "next/navigation";
import {
  AccountsPage,
  AdsInCampaignsPage,
  AnalystPage,
  ArticlesPage,
  BudgetPage,
  CalendarPage,
  CampaignsPage,
  ConsentPage,
  CreativePage,
  JourneysPage,
  MarketingTeamPage,
  ProfilePage,
  SEOPage,
  SegmentsPage,
  SurveysPage,
} from "../components";

const sections = [
  "team",
  "campaigns",
  "calendar",
  "ads",
  "budget",
  "analyst",
  "articles",
  "creative",
  "journeys",
  "surveys",
  "segments",
  "consent",
  "profile",
  "research",
  "competitors",
  "accounts",
  "seo",
] as const;

export function generateStaticParams() {
  return sections.map((section) => ({ section }));
}

export default async function MarketingSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (section === "team") return <MarketingTeamPage />;
  if (section === "campaigns") return <CampaignsPage />;
  if (section === "calendar") return <CalendarPage />;
  if (section === "ads") return <AdsInCampaignsPage />;
  if (section === "budget") return <BudgetPage />;
  if (section === "analyst") return <AnalystPage />;
  if (section === "articles") return <ArticlesPage />;
  if (section === "creative") return <CreativePage />;
  if (section === "journeys") return <JourneysPage />;
  if (section === "surveys") return <SurveysPage />;
  if (section === "segments") return <SegmentsPage />;
  if (section === "consent") return <ConsentPage />;
  if (section === "profile") return <ProfilePage />;
  if (section === "research") return <ProfilePage initialTab="Research" />;
  if (section === "competitors") return <ProfilePage initialTab="Competitors" />;
  if (section === "accounts") return <AccountsPage />;
  if (section === "seo") return <SEOPage />;
  notFound();
}
