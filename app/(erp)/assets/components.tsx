"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

export function AssetsHeader({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#91a5aa]">Fixed assets</p>
        <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">{title}</h1>
      </div>
      {action}
    </header>
  );
}

export function AssetRegisterPage() {
  const [status, setStatus] = useState("All statuses");
  const [klass, setKlass] = useState("All classes");
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <AssetsHeader
        title="Asset register"
        action={<button type="button" className="inline-flex h-[34px] items-center gap-2 rounded-[5px] bg-[#4bad4b] px-3.5 text-[11px] font-semibold text-white"><Plus size={14} />Add asset class first</button>}
      />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold">Asset register</p>
        <p className="mt-1 text-[9px] text-[#789096]">Add an asset class first.</p>
        <div className="mt-4 grid gap-2 md:grid-cols-[1fr_180px_180px_90px]">
          <input placeholder="Search" className="h-[36px] rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white" />
          <select value={status} onChange={(event) => setStatus(event.target.value)} className="h-[36px] rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white">
            <option>All statuses</option><option>Active</option><option>Disposed</option>
          </select>
          <select value={klass} onChange={(event) => setKlass(event.target.value)} className="h-[36px] rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white">
            <option>All classes</option>
          </select>
          <button type="button" className="h-[36px] rounded-[5px] border border-[#1d3d43] text-[10px]">Show</button>
        </div>
        <p className="py-12 text-center text-[10px] text-[#789096]">No assets yet.</p>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">Fleet vehicles</header>
        <p className="px-4 py-3 text-[9px] text-[#789096]">Vehicles kept in Fleet. Owned vehicles can also be in the asset register for depreciation.</p>
        <div className="grid grid-cols-4 border-b border-[#15383d] px-4 py-3 text-[9px] uppercase text-[#91a5aa]">
          <span>Plate</span><span>Make</span><span>Ownership</span><span>Status</span>
        </div>
        <div className="grid grid-cols-4 px-4 py-3 text-[9px] text-[#c1d0d2]">
          <span>ab-123</span><span>-</span><span>Leased</span><span className="text-[#78d699]">Available</span>
        </div>
      </section>
    </div>
  );
}

export function DepreciationPage() {
  const [year, setYear] = useState("2026");
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <AssetsHeader title="Depreciation" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold">Run depreciation</p>
        <p className="mt-2 text-[9px] leading-4 text-[#789096]">
          Records: every asset in service up to the end of a month, at one entry in the books; dated the last day of the month.
        </p>
        <p className="mt-2 text-[9px] leading-4 text-[#789096]">
          Every asset in service is up to date: if one entry in the books is missed, a month later the entry is recorded twice.
        </p>
        <div className="mt-4 flex items-center gap-2 text-[9px]">
          <span>Up to the end of</span>
          <select value={year} onChange={(event) => setYear(event.target.value)} className="h-[36px] rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white">
            {["2026","2025","2024"].map((item) => <option key={item}>{item}-11</option>)}
          </select>
          <button type="button" className="h-[36px] rounded-[5px] border border-[#1d3d43] px-3 text-[10px]">Show</button>
        </div>
        <p className="mt-4 text-[9px] text-[#789096]">Nothing is due up to {year}-11.</p>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">Runs</header>
        <p className="py-12 text-center text-[10px] text-[#789096]">No runs yet.</p>
      </section>
    </div>
  );
}

export function AssetClassesPage() {
  const [name, setName] = useState("Furniture and fittings");
  const [method, setMethod] = useState("Straight line");
  const [costAccount, setCostAccount] = useState("1610 Furniture, fixtures and equipment");
  const [accumAccount, setAccumAccount] = useState("Standard: 1680 Accumulated depreciation");
  const [depAccount, setDepAccount] = useState("Standard: 6500 Depreciation");
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <AssetsHeader title="Asset classes" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold">Asset classes</p>
        <p className="mt-5 py-8 text-center text-[10px] text-[#789096]">No classes yet. Add one for example furniture, vehicles, computers.</p>
        <div className="mt-4 border-t border-[#15383d] pt-4">
          <p className="mb-4 text-[10px] font-semibold">Add a class</p>
          <div className="grid gap-4 lg:grid-cols-2">
            <label className="text-[9px] text-[#91a5aa]">Name<input value={name} onChange={(event) => setName(event.target.value)} className="mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white" /></label>
            <label className="text-[9px] text-[#91a5aa]">Arabic name<input dir="rtl" className="mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white" /></label>
            <label className="text-[9px] text-[#91a5aa]">Method<select value={method} onChange={(event) => setMethod(event.target.value)} className="mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white"><option>Straight line</option><option>Reducing balance</option></select></label>
            <label className="text-[9px] text-[#91a5aa]">Useful life (months)<input type="number" defaultValue="60" className="mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white" /></label>
            <label className="text-[9px] text-[#91a5aa]">Residual value (% of cost)<input type="number" defaultValue="0" className="mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white" /></label>
            <label className="text-[9px] text-[#91a5aa]">Yearly rate (%)<input type="number" defaultValue="20" className="mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white" /></label>
          </div>
          <details open className="mt-4 border-t border-[#15383d] pt-3">
            <summary className="cursor-pointer text-[9px] font-medium">Accounts</summary>
            <p className="mt-2 text-[9px] text-[#789096]">Bionic the posting accounts in Accounting &gt; Ledger settings:</p>
            <div className="mt-3 grid gap-4 lg:grid-cols-2">
              <label className="text-[9px] text-[#91a5aa]">Cost account<select value={costAccount} onChange={(event) => setCostAccount(event.target.value)} className="mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white"><option>1610 Furniture, fixtures and equipment</option><option>1620 Vehicles</option><option>1630 Computers</option></select></label>
              <label className="text-[9px] text-[#91a5aa]">Accumulated depreciation account<select value={accumAccount} onChange={(event) => setAccumAccount(event.target.value)} className="mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white"><option>Standard: 1680 Accumulated depreciation</option><option>1680 Accumulated depreciation</option></select></label>
              <label className="text-[9px] text-[#91a5aa] lg:col-span-2">Depreciation expense account<select value={depAccount} onChange={(event) => setDepAccount(event.target.value)} className="mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white"><option>Standard: 6500 Depreciation</option><option>6500 Depreciation</option></select></label>
            </div>
          </details>
          <button type="button" className="mt-4 h-[34px] w-full rounded-[5px] bg-[#4bad4b] text-[10px] font-semibold">Add a class</button>
        </div>
      </section>
    </div>
  );
}

export function AssetsAnalyticsPage() {
  const dashboards = [
    ["Fixed assets", "Every asset with cost, book value, ownership, location, missing depreciation in the period by class and location."],
    ["Replacement plan", "Assets in the whole depreciation within 12 months, or last ender: what to budget for replacing, cost and value."],
  ];
  const reports = [
    ["Asset register", "Every asset with cost, operational to date and book value."],
    ["Depreciation by month", "Depreciation recorded in the period, by month, class and location."],
    ["Assets by class", "Cost, depreciation and book value per class."],
    ["Assets by location", "Cost, depreciation and book value per location."],
    ["Assets bought", "Assets started in the period."],
    ["Disposals", "Assets sold or scrapped in the period with gain or loss."],
    ["Coming to the end of their life", "Assets in service whose fire ends within 12 months."],
  ];
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <AssetsHeader title="Analytics" />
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
          <button key={title} type="button" className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4 text-left">
            <p className="text-[11px] font-semibold">{title}</p>
            <p className="mt-3 text-[9px] leading-4 text-[#789096]">{description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
