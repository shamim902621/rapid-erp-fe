import { notFound } from "next/navigation";
import {
  AnalyticsHeader,
  ChartPanel,
  DateControls,
  MetricsGrid,
  ReportPanel,
} from "../components";
import { analyticsSections } from "../data";

export function generateStaticParams() {
  return Object.keys(analyticsSections).map((section) => ({ section }));
}

export default async function AnalyticsSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const data = analyticsSections[section];
  if (!data) notFound();

  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <AnalyticsHeader title={data.title} />
      <div className="mt-[24px]">
        <DateControls />
      </div>
      <div className="mt-[20px]">
        <MetricsGrid metrics={data.metrics} />
      </div>
      <div className="mt-[20px]">
        <ChartPanel title={data.chartTitle} exportCsv={section === "sales"} />
      </div>
      <div className="mt-[20px] grid gap-[12px] md:grid-cols-2 xl:grid-cols-3">
        {data.reportPanels.slice(0, 3).map((panel) => (
          <ReportPanel key={panel.title} {...panel} />
        ))}
      </div>
      {data.reportPanels.slice(3).map((panel) => (
        <div key={panel.title} className="mt-[20px]">
          <ReportPanel {...panel} exportCsv={panel.title.includes("Latest") || panel.title.includes("Dead")} />
        </div>
      ))}
    </div>
  );
}
