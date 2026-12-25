"use client";

import { useState } from "react";
import { Grid2X2 } from "lucide-react";

export type Metric = {
  label: string;
  value: string;
  detail?: string;
};

export type ReportPanel = {
  title: string;
  empty?: string;
  columns?: string[];
  rows?: string[][];
};

export function DateControls() {
  const [active, setActive] = useState("Last 30 days");
  const [from, setFrom] = useState("2026-11-26");
  const [to, setTo] = useState("2026-12-25");

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex flex-wrap rounded-[6px] border border-[#1a4147] bg-[#061d21] p-1">
        {["Today", "Last 7 days", "Last 30 days", "This month", "Last month", "This year"].map(
          (label) => (
            <button
              key={label}
              onClick={() => setActive(label)}
              className={`h-[28px] rounded-[5px] px-3 text-[10px] ${
                active === label
                  ? "bg-[#d8e0e2] text-[#10242a]"
                  : "text-[#9bb0b4] hover:text-white"
              }`}
            >
              {label}
            </button>
          ),
        )}
      </div>
      <div className="ml-auto flex items-center gap-2">
        <label className="text-[10px] text-[#9bb0b4]">
          From
          <input
            type="date"
            value={from}
            onChange={(event) => setFrom(event.target.value)}
            className="ml-2 h-[31px] rounded-[5px] border border-[#1a4147] bg-[#061d21] px-2 text-[10px] text-[#dce5e6]"
          />
        </label>
        <label className="text-[10px] text-[#9bb0b4]">
          To
          <input
            type="date"
            value={to}
            onChange={(event) => setTo(event.target.value)}
            className="ml-2 h-[31px] rounded-[5px] border border-[#1a4147] bg-[#061d21] px-2 text-[10px] text-[#dce5e6]"
          />
        </label>
        <button className="h-[31px] rounded-[5px] border border-[#1a4147] bg-[#061d21] px-3 text-[10px]">
          Show
        </button>
      </div>
    </div>
  );
}

export function AnalyticsHeader({ title }: { title: string }) {
  return (
    <div className="flex items-start">
      <div>
        <p className="text-[9px] font-semibold uppercase text-[#91a5aa]">Analytics</p>
        <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">{title}</h1>
      </div>
      <div className="ml-auto">
        <button className="flex h-[31px] items-center gap-2 rounded-[5px] border border-[#1a4147] bg-[#061d21] px-3 text-[10px] text-[#b8c9cc]">
          <Grid2X2 size={13} />
          Arrange
        </button>
      </div>
    </div>
  );
}

export function MetricsGrid({ metrics }: { metrics: Metric[] }) {
  return (
    <div className="grid gap-[12px] sm:grid-cols-2 xl:grid-cols-5">
      {metrics.map((metric) => (
        <section
          key={metric.label}
          className="min-h-[68px] rounded-[7px] border border-[#15383d] bg-[#08252a] px-[14px] py-[12px]"
        >
          <p className="text-[10px] text-[#78a9ad]">{metric.label}</p>
          <p className="mt-1 text-[16px] font-semibold">{metric.value}</p>
          {metric.detail && (
            <p className="mt-1 text-[9px] text-[#789096]">{metric.detail}</p>
          )}
        </section>
      ))}
    </div>
  );
}

export function ChartPanel({
  title,
  exportCsv = false,
  height = "h-[188px]",
}: {
  title: string;
  exportCsv?: boolean;
  height?: string;
}) {
  return (
    <section className={`rounded-[7px] border border-[#15383d] bg-[#08252a] ${height}`}>
      <div className="flex h-[40px] items-center border-b border-[#15383d] px-4">
        <h2 className="text-[11px] font-semibold text-[#f1d46a]">{title}</h2>
        {exportCsv && (
          <button className="ml-auto text-[10px] text-[#dce5e6]">Export CSV</button>
        )}
      </div>
      <div className="px-4 py-3">
        <div className="flex items-center gap-4 text-[9px] text-[#789096]">
          <span className="flex items-center gap-1">
            <span className="size-2 rounded-full bg-[#47a0af]" /> This period
          </span>
          <span className="flex items-center gap-1">
            <span className="size-2 rounded-full bg-[#60767b]" /> Period before
          </span>
        </div>
        <p className="mt-4 text-[17px] text-[#dce5e6]">AED 0</p>
        <div className="mt-4 h-px border-t border-dashed border-[#1d454b]" />
      </div>
    </section>
  );
}

export function ReportPanel({
  title,
  empty = "Nothing in this period.",
  columns,
  rows,
  exportCsv = false,
}: ReportPanel & { exportCsv?: boolean }) {
  return (
    <section className="rounded-[7px] border border-[#15383d] bg-[#08252a]">
      <div className="flex h-[40px] items-center border-b border-[#15383d] px-4">
        <h2 className="text-[11px] font-semibold text-[#f1d46a]">{title}</h2>
        {exportCsv && (
          <button className="ml-auto text-[10px] text-[#dce5e6]">Export CSV</button>
        )}
      </div>
      {columns && (
        <div
          className="grid border-b border-[#15383d] px-4 py-3 text-[9px] font-semibold uppercase text-[#789096]"
          style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}
        >
          {columns.map((column) => (
            <span key={column}>{column}</span>
          ))}
        </div>
      )}
      {rows && rows.length > 0 ? (
        rows.map((row, index) => (
          <div
            key={index}
            className="grid border-b border-[#15383d] px-4 py-3 text-[10px] last:border-0"
            style={{ gridTemplateColumns: `repeat(${row.length}, minmax(0, 1fr))` }}
          >
            {row.map((cell, cellIndex) => (
              <span key={cellIndex}>{cell}</span>
            ))}
          </div>
        ))
      ) : (
        <p className="px-4 py-4 text-[10px] text-[#789096]">{empty}</p>
      )}
    </section>
  );
}

export function EmptyGrid({ titles }: { titles: string[] }) {
  return (
    <div className="grid gap-[12px] md:grid-cols-2 xl:grid-cols-3">
      {titles.map((title) => (
        <ReportPanel key={title} title={title} />
      ))}
    </div>
  );
}
