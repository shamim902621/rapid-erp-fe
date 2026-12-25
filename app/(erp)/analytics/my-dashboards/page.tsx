"use client";

import { useState } from "react";
import { AnalyticsHeader } from "../components";

export default function MyDashboardsPage() {
  const [name, setName] = useState("");
  const [dashboards, setDashboards] = useState(["name 1"]);

  function addDashboard() {
    const trimmed = name.trim();
    if (!trimmed) return;
    setDashboards((current) => [...current, trimmed]);
    setName("");
  }

  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <AnalyticsHeader title="My dashboards" />
      <section className="mt-[24px] rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <div className="flex h-[40px] items-center border-b border-[#15383d] px-4">
          <h2 className="text-[11px] font-semibold text-[#f1d46a]">My dashboards</h2>
        </div>
        <div className="p-4">
          <p className="text-[10px] text-[#789096]">
            Make your own dashboards from any chart or figure you may see; open a dashboard,
            press Arrange, then + on a block.
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {dashboards.map((dashboard) => (
              <button
                key={dashboard}
                className="h-[72px] rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-left"
              >
                <span className="block text-[11px] text-[#dce5e6]">{dashboard}</span>
                <span className="mt-1 block text-[9px] text-[#789096]">0 blocks</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-[20px] rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <div className="flex h-[40px] items-center border-b border-[#15383d] px-4">
          <h2 className="text-[11px] font-semibold text-[#f1d46a]">New dashboard</h2>
        </div>
        <div className="p-4">
          <label className="block text-[10px] text-[#dce5e6]">
            Name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[11px] text-white outline-none focus:border-[#47a0af]"
            />
          </label>
          <div className="mt-4 flex justify-end">
            <button
              onClick={addDashboard}
              className="h-[32px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold"
            >
              New dashboard
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
