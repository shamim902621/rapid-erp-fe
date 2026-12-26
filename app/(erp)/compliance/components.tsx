"use client";

import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";

export function AuditHeader({ title, addHref, addLabel }: { title: string; addHref?: string; addLabel?: string }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#91a5aa]">Internal audit</p>
        <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">{title}</h1>
      </div>
      {addHref && (
        <Link href={addHref} className="inline-flex h-[34px] items-center gap-2 rounded-[5px] bg-[#4bad4b] px-3.5 text-[11px] font-semibold text-white">
          <Plus size={14} />{addLabel}
        </Link>
      )}
    </header>
  );
}

export function AuditsPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <AuditHeader title="Audits" addHref="/compliance/audits/new" addLabel="Plan an audit" />
      <section className="mt-5 overflow-hidden rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">Audits</header>
        <p className="py-12 text-center text-[10px] text-[#789096]">No audits yet.</p>
      </section>
    </div>
  );
}

export function PlanAuditPage() {
  const field = "mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white";
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <AuditHeader title="Audits" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="mb-4 text-[10px] font-semibold">Plan an audit</p>
        <div className="grid gap-4 lg:grid-cols-2">
          <label className="text-[9px] text-[#91a5aa]">Title<input required placeholder="Cash handling" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Area<select className={field}><option>Sales</option><option>Purchasing</option><option>Inventory</option><option selected>Cash and bank</option><option>Accounting</option><option>People and payroll</option><option>IT and access</option><option>Store operations</option><option>Other</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Location<select className={field}><option>Company-wide</option><option>Main Store</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Lead auditor<select className={field}><option>Nobody</option><option>Shankar</option><option selected>akash kumar</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Period from<input type="date" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Period to<input type="date" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Planned for<input type="date" defaultValue="2026-12-26" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa] lg:col-span-2">Scope<textarea rows={3} className="mt-1 w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 py-2 text-[10px] text-white" /></label>
        </div>
        <button type="button" className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Plan an audit</button>
      </section>
    </div>
  );
}

export function FindingsPage() {
  const [status, setStatus] = useState("Any status");
  const [severity, setSeverity] = useState("Low");
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <AuditHeader title="Findings" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="mb-3 text-[10px] font-semibold">Findings</p>
        <div className="grid gap-3 md:grid-cols-[1fr_180px_90px]">
          <select value={status} onChange={(event) => setStatus(event.target.value)} className="h-[36px] rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white">
            {["Any status","Waiting for a response","Being fixed","Resolved, to verify","Closed"].map((item) => <option key={item}>{item}</option>)}
          </select>
          <select value={severity} onChange={(event) => setSeverity(event.target.value)} className="h-[36px] rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white">
            {["Low","Medium","High","Critical"].map((item) => <option key={item}>{item}</option>)}
          </select>
          <button type="button" className="h-[36px] rounded-[5px] border border-[#1d3d43] text-[10px]">Show</button>
        </div>
        <p className="py-12 text-center text-[10px] text-[#789096]">No findings.</p>
      </section>
    </div>
  );
}

export function ActionsPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <AuditHeader title="My actions" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">My actions</header>
        <p className="px-4 py-3 text-[9px] text-[#91a5aa]">Findings given to you to fix: the most serious and the oldest first.</p>
        <p className="py-12 text-center text-[10px] text-[#789096]">Nothing for you to fix.</p>
      </section>
    </div>
  );
}

export function ControlsPage() {
  const field = "mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white";
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <AuditHeader title="Controls" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="mb-4 text-[10px] font-semibold">Controls</p>
        <p className="py-8 text-center text-[10px] text-[#789096]">No controls yet. List the checks your company relies on.</p>
        <div className="mt-4 border-t border-[#15383d] pt-4">
          <p className="mb-3 text-[10px] font-semibold">Add a control</p>
          <div className="grid gap-4 lg:grid-cols-2">
            <label className="text-[9px] text-[#91a5aa]">Name<input defaultValue="Daily cash count" className={field} /></label>
            <label className="text-[9px] text-[#91a5aa]">Area<select className={field}><option>Cash and bank</option><option>Sales</option><option>Purchasing</option><option>Inventory</option><option>Accounting</option><option>People and payroll</option><option>IT and access</option><option>Store operations</option><option>Other</option></select></label>
            <label className="text-[9px] text-[#91a5aa]">How often<select className={field}><option>Daily</option><option>Weekly</option><option>Monthly</option><option>Quarterly</option><option>Yearly</option></select></label>
            <label className="text-[9px] text-[#91a5aa]">Risk<select className={field}><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select></label>
            <label className="text-[9px] text-[#91a5aa]">Owner<select className={field}><option>Nobody</option><option>Shankar</option><option>akash kumar</option></select></label>
            <label className="text-[9px] text-[#91a5aa]">Arabic name<input dir="rtl" className={field} /></label>
            <label className="text-[9px] text-[#91a5aa] lg:col-span-2">What the control does<textarea rows={3} className="mt-1 w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 py-2 text-[10px] text-white" /></label>
          </div>
          <label className="mt-3 flex items-center gap-2 text-[9px]"><input type="checkbox" />Key control</label>
          <button type="button" className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Add a control</button>
        </div>
      </section>
    </div>
  );
}

export function AuditAnalyticsPage() {
  const dashboards = [
    ["Internal audit", "Open findings by severity, owner, overdue actions, audits by stage; how counts have passed."],
    ["Where to audit next", "Each location and area scored by its open findings, high and critical count, and months since its last closed audit."],
  ];
  const reports = [
    ["Findings", "Every finding with its severity, owner, due date and status."],
    ["Overdue actions", "Findings still open or fixed after their due date, the most serious first."],
    ["Control tests", "Every control test with its sample, exceptions and result."],
    ["Audits", "Every audit with its stage, timings and pass rate."],
    ["Results by area", "Tests passed and failed and findings by severity, per area."],
  ];
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <AuditHeader title="Analytics" />
      <p className="mt-5 text-[10px] font-semibold">Dashboards</p>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {dashboards.map(([title, description]) => (
          <section key={title} className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[11px] font-semibold">{title}</p>
            <p className="mt-3 text-[9px] leading-4 text-[#789096]">{description}</p>
          </section>
        ))}
      </div>
      <p className="mt-5 text-[10px] font-semibold">Reports</p>
      <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {reports.map(([title, description]) => (
          <Link key={title} href="/compliance/analytics/reports" className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4 hover:border-[#285c63]">
            <p className="text-[11px] font-semibold">{title}</p>
            <p className="mt-3 text-[9px] leading-4 text-[#789096]">{description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function AuditReportPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <AuditHeader title="Analytics" />
      <Link href="/compliance/analytics" className="mt-4 inline-flex h-[30px] items-center rounded-[5px] border border-[#1d3d43] px-3 text-[9px]">← All reports</Link>
      <section className="mt-4 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">Report</header>
        <p className="py-12 text-center text-[10px] text-[#789096]">No audit data in this period.</p>
      </section>
    </div>
  );
}
