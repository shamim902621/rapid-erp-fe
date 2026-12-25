"use client";

import {
  AnalyticsHeader,
  ChartPanel,
  DateControls,
  EmptyGrid,
  MetricsGrid,
  ReportPanel,
} from "./components";
import { overviewSection } from "./data";

export default function AnalyticsOverviewPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <AnalyticsHeader title={overviewSection.title} />
      <div className="mt-[24px]">
        <DateControls />
      </div>
      <div className="mt-[20px]">
        <MetricsGrid metrics={overviewSection.metrics} />
      </div>
      <div className="mt-[20px]">
        <ChartPanel title={overviewSection.chartTitle} height="h-[220px]" />
      </div>
      <div className="mt-[20px]">
        <ReportPanel title="Forecast and unusual days" empty="No unusual days in the period." />
      </div>
      <div className="mt-[20px]">
        <EmptyGrid titles={["By channel", "By location", "Best sellers"]} />
      </div>
      <div className="mt-[20px]">
        <ReportPanel title="Best sellers (top 20)" empty="Nothing in this period." exportCsv />
      </div>
      <div className="mt-[20px]">
        <ReportPanel
          title="Slowest sellers (sold the least)"
          empty="Only items sold at least once in the period."
        />
      </div>
      <div className="mt-[20px]">
        <ReportPanel title="Busy hours" empty="Nothing in this period." />
      </div>
      <div className="mt-[20px]">
        <ReportPanel
          title="Latest sales"
          empty="Nothing in this period."
          columns={["NUMBER", "DAY", "LOCATION", "NET"]}
          exportCsv
        />
      </div>
    </div>
  );
}
