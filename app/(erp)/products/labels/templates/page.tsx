"use client";

import Link from "next/link";
import { useState } from "react";
import { Plus, Printer } from "lucide-react";

export default function LabelTemplatesPage() {
  const [open, setOpen] = useState(false);
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <p className="text-[9px] font-semibold uppercase text-[#91a5aa]">Products</p>
      <div className="mt-1 flex items-start">
        <div>
          <h1 className="text-[23px] font-semibold">Labels</h1>
          <p className="mt-2 text-[10px] text-[#789096]">
            Your own labels: the size, what shows, in which order, how big and where. Only people
            allowed to customise can change them.
          </p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="ml-auto h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold"
        >
          <Plus size={13} className="mr-1 inline" />New label template
        </button>
      </div>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <div className="grid grid-cols-3 border-b border-[#15383d] px-4 py-3 text-[9px] font-semibold text-[#789096]">
          <span>NAME</span><span>PAPER</span><span>LABEL SIZE</span>
        </div>
        <div className="grid min-h-[150px] place-items-center text-center">
          <div><Printer size={24} className="mx-auto text-[#789096]" /><p className="mt-3 text-[10px] text-[#789096]">No label templates yet. The built-in sizes are used.</p></div>
        </div>
      </section>
      {open && (
        <div className="fixed inset-0 z-[80] bg-black/55">
          <section className="absolute right-0 top-0 h-full w-full max-w-[390px] border-l border-[#15383d] bg-[#08252a] p-5">
            <div className="flex items-center"><h2 className="text-[14px] font-semibold">New label template</h2><button onClick={() => setOpen(false)} className="ml-auto">×</button></div>
            <label className="mt-5 block text-[10px]">Name<input className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3" /></label>
            <label className="mt-4 block text-[10px]">Start from<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Roll, 50 × 25 mm</option></select></label>
            <Link href="/products/labels/templates/default" onClick={() => setOpen(false)} className="mt-4 inline-flex h-[34px] items-center rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Create</Link>
          </section>
        </div>
      )}
    </div>
  );
}
