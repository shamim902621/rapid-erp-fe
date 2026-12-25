import { notFound } from "next/navigation";
import { ModulePage } from "../../module-ui";
import { crmConfigs } from "../data";
import {
  AttentionPage,
  CRMPlannerPage,
  CRMIntegrationsPage,
  CRMSettingsPage,
  LeadAssignmentPage,
  LeadsPage,
  StagesPage,
  TeamPage,
  VisitsPage,
} from "../components";

const customSections = [
  "leads",
  "activities",
  "visits",
  "attention",
  "team",
  "stages",
  "assignment",
  "response",
  "scoring",
  "web-form",
  "integrations",
] as const;

export function generateStaticParams() {
  return Array.from(
    new Set([
      ...Object.keys(crmConfigs).filter((section) => section !== "customers"),
      ...customSections,
    ]),
  ).map((section) => ({ section }));
}

export default async function CRMSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (section === "leads") return <LeadsPage />;
  if (section === "activities") return <CRMPlannerPage />;
  if (section === "visits") return <VisitsPage />;
  if (section === "attention") return <AttentionPage />;
  if (section === "team") return <TeamPage />;
  if (section === "stages") return <StagesPage />;
  if (section === "assignment") return <LeadAssignmentPage />;
  if (section === "response") return <CRMSettingsPage mode="response" />;
  if (section === "scoring") return <CRMSettingsPage mode="scoring" />;
  if (section === "web-form") return <CRMSettingsPage mode="web-form" />;
  if (section === "integrations") return <CRMIntegrationsPage />;

  const config = crmConfigs[section];
  if (!config) notFound();
  return <ModulePage config={config} />;
}
