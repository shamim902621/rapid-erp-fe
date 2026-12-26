"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export default function NotificationsPage() {
  const [read, setRead] = useState(false);
  const notifications = [
    ["TRD-000001 is approved and waits for a vehicle or route", "26 Dec 2026, 5:18 PM"],
    ["TRD-000001 is approved and waits for a vehicle or route", "26 Dec 2026, 5:17 PM"],
    ["Marketing today: 1 new lead(s) yesterday (top source: WALK_IN), 0 post(s) to put live, 0 campaigns waiting for approval, 0 question(s) from the marketing agent. See Marketing > AI team > This week", "26 Dec 2026, 5:12 AM"],
  ];
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <header className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#91a5aa]">MISBA</p>
          <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">Notifications</h1>
        </div>
        <button type="button" onClick={() => setRead(true)} className="h-[32px] rounded-[5px] border border-[#1d3d43] px-3 text-[9px]">
          Mark all as read
        </button>
      </header>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold">Phone notifications</p>
        <p className="mt-2 text-[9px] text-[#789096]">Get a notice on this phone or computer when a delivery or visit is given to you.</p>
        <label className="mt-3 flex items-center gap-2 text-[9px]"><input type="checkbox" />Turn on phone notifications</label>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="flex items-center border-b border-[#15383d] px-4 py-3">
          <p className="text-[10px] font-semibold">Notifications</p>
          {read && <span className="ml-auto text-[9px] text-[#78d699]">All read</span>}
        </header>
        {notifications.map(([message, time], index) => (
          <div key={`${message}-${index}`} className="flex items-start gap-3 border-b border-[#15383d] px-4 py-3 last:border-b-0">
            <span className={`mt-0.5 grid size-4 shrink-0 place-items-center rounded-full ${read ? "border border-[#1d3d43] text-[#789096]" : "bg-[#224d53] text-white"}`}>
              {read && <Check size={10} />}
            </span>
            <p className="min-w-0 flex-1 text-[9px] leading-4">{message}</p>
            <span className="ml-3 shrink-0 text-[8px] text-[#789096]">{time}</span>
          </div>
        ))}
      </section>
    </div>
  );
}
