"use client";

import { useState } from "react";

export default function NewSupplierRebatePage() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <p className="text-[9px] font-semibold uppercase text-[#91a5aa]">Purchasing</p>
      <h1 className="mt-1 text-[23px] font-semibold">Supplier rebates</h1>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <h2 className="text-[11px] font-semibold text-[#f1d46a]">New supplier rebate</h2>
        <label className="mt-4 block text-[10px]">Supplier<div className="mt-2 flex h-[36px] items-center rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">Search</div></label>
        <label className="mt-4 block text-[10px]">Name<input className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3" /></label>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <label className="text-[10px]">From<input type="date" defaultValue="2026-01-01" className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3" /></label>
          <label className="text-[10px]">To<input type="date" defaultValue="2026-12-31" className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3" /></label>
        </div>
        <label className="mt-4 block text-[10px]">Conditions<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Counts</option></select></label>
        <label className="mt-4 block text-[10px]">Counts<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Everything bought from the supplier</option></select></label>
        <label className="mt-4 block text-[10px]">Items, brands or categories<textarea rows={3} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2" /></label>
        <label className="mt-4 block text-[10px]">Terms<textarea rows={3} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2" /></label>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <label className="text-[10px]">Slabs measured on<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Amount before tax</option></select></label>
          <label className="text-[10px]">Slabs work<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Progressive</option></select></label>
        </div>
        <label className="mt-4 block text-[10px]">Slabs<textarea rows={3} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2" /></label>
        <label className="mt-4 block text-[10px]">Note<textarea rows={3} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2" /></label>
        <button onClick={() => setSaved(true)} className="mt-5 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Create</button>
        {saved && <p className="mt-3 text-[10px] text-[#4cd081]">Supplier rebate saved locally.</p>}
      </section>
    </div>
  );
}
