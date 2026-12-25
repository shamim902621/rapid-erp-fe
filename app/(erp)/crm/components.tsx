"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";

export function CRMHeader({
  title,
  description,
  action,
  onAction,
}: {
  title: string;
  description?: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex items-start">
      <div>
        <p className="text-[9px] font-semibold uppercase text-[#91a5aa]">CRM</p>
        <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">{title}</h1>
        {description && (
          <p className="mt-2 max-w-[1100px] text-[10px] leading-4 text-[#789096]">{description}</p>
        )}
      </div>
      {action && (
        <button
          onClick={onAction}
          className="ml-auto h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold"
        >
          + {action}
        </button>
      )}
    </div>
  );
}

export function CRMDrawer({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-[80] bg-black/55">
      <section className="absolute right-0 top-0 h-full w-full max-w-[390px] overflow-y-auto border-l border-[#15383d] bg-[#08252a] p-5 shadow-2xl">
        <div className="flex items-center">
          <h2 className="text-[14px] font-semibold">{title}</h2>
          <button aria-label="Close" onClick={onClose} className="ml-auto text-[#91a5aa]">
            <X size={18} />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}

function Field({ label, type = "text" }: { label: string; type?: string }) {
  return (
    <label className="block text-[10px] text-[#dce5e6]">
      {label}
      <input
        type={type}
        className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[11px]"
      />
    </label>
  );
}

export function CustomersPage() {
  const [open, setOpen] = useState(false);
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <CRMHeader
        title="Customers"
        description="The people and companies you sell to, with their payment terms, credit limit and price list."
        action="Add customer"
        onAction={() => setOpen(true)}
      />
      <div className="mt-5 flex h-[42px] items-center rounded-[7px] border border-[#15383d] bg-[#08252a] px-3">
        <Search size={14} className="text-[#789096]" />
        <span className="ml-2 text-[10px] text-[#789096]">Search</span>
        <button className="ml-auto h-[30px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Search</button>
      </div>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <div className="grid grid-cols-6 border-b border-[#15383d] px-4 py-3 text-[9px] font-semibold text-[#789096]">
          <span>NAME</span><span>CODE</span><span>PHONE</span><span>CREDIT LIMIT (BASE CURRENCY)</span><span>DOCUMENTS</span><span>STATUS</span>
        </div>
        <p className="py-8 text-center text-[10px] text-[#789096]">No customers yet. Add your first customer.</p>
      </section>
      {open && (
        <CRMDrawer title="Add customer" onClose={() => setOpen(false)}>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <Field label="Name" /><Field label="Name (Arabic)" />
            <Field label="Phone" />
            <label className="text-[10px]">Type<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Business</option></select></label>
            <Field label="Contact person" /><Field label="Their role" />
            <Field label="Email" /><Field label="Alternate phone" />
            <Field label="Code" /><Field label="VAT TRN" />
            <label className="text-[10px]">Currency<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>AED</option></select></label>
            <Field label="Payment terms (days)" />
            <Field label="Credit limit (base currency)" />
            <label className="text-[10px]">Price list<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>The usual price lists</option></select></label>
            <Field label="Address" /><Field label="Address (Arabic)" />
            <Field label="City" /><Field label="Birthday (day and month)" />
            <Field label="Emirate" /><Field label="Jurisdiction" />
            <Field label="Country" />
            <label className="text-[10px]">Legal registration type<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Choose</option></select></label>
            <Field label="Legal registration number" /><Field label="Issuing authority" />
            <Field label="Passport country code" /><Field label="E-invoicing address (TIN)" />
            <label className="col-span-2 text-[10px]">Note<textarea rows={3} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2" /></label>
          </div>
          <button onClick={() => setOpen(false)} className="mt-5 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save</button>
        </CRMDrawer>
      )}
    </div>
  );
}

export function LeadsPage() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState("Board");
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <CRMHeader title="Leads" action="New lead" onAction={() => setOpen(true)} />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <div className="flex flex-wrap items-center gap-3">
          <button className="h-[30px] rounded-full bg-[#dce5e6] px-3 text-[10px] text-[#10242a]">My open leads</button>
          <div className="flex h-[30px] items-center rounded-[5px] border border-[#15383d] px-3 text-[10px]"><Search size={13} className="mr-2"/>Search</div>
          <button className="ml-auto h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[10px]">Filters</button>
          <button className="h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[10px]">Columns</button>
          <button className="h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[10px]">Save this view</button>
          <button onClick={() => setView(view === "Board" ? "List" : "Board")} className="h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[10px]">{view}</button>
        </div>
        <p className="mt-4 text-[10px] text-[#789096]">Drag a lead between Not contacted, Contacted and Ready to convert. Convert it, or mark it Not converted with the reason, on its page.</p>
      </section>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {["Not contacted", "Contacted", "Ready to convert"].map((stage) => (
          <section key={stage} className="min-h-[180px] rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[11px] font-semibold text-[#f1d46a]">{stage}</p>
            <p className="mt-8 text-center text-[10px] text-[#789096]">No leads.</p>
          </section>
        ))}
      </div>
      {open && (
        <CRMDrawer title="New lead" onClose={() => setOpen(false)}>
          <div className="mt-5 space-y-4">
            <label className="block text-[10px]">Read a message or business card<textarea rows={4} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2" /></label>
            <Field label="Name" /><Field label="Phone" /><Field label="Company" />
            <label className="block text-[10px]">Source<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Walk-in</option></select></label>
            <Field label="Campaign code" /><Field label="Expected value" />
            <label className="block text-[10px]">Owner<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Shankar</option></select></label>
            <label className="block text-[10px]">Email<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Not asked yet</option></select></label>
            <label className="block text-[10px]">WhatsApp<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Not asked yet</option></select></label>
            <button onClick={() => setOpen(false)} className="h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save</button>
          </div>
        </CRMDrawer>
      )}
    </div>
  );
}

export function CRMPlannerPage() {
  const [tab, setTab] = useState("My planner");
  const [open, setOpen] = useState(false);
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <CRMHeader title="My planner" />
      <div className="mt-5 flex gap-5 border-b border-[#15383d]">
        {["My planner", "Given to me", "Tasks I gave"].map((item) => (
          <button key={item} onClick={() => setTab(item)} className={`pb-3 text-[10px] ${tab === item ? "border-b-2 border-[#dce5e6] text-white" : "text-[#789096]"}`}>{item}</button>
        ))}
      </div>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] text-[#789096]">Your visits, meetings, calls, to-dos and follow-ups in one place.</p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {["0 overdue", "0 due today", "0 visits today"].map((label) => <div key={label} className="rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-3 text-[10px]">{label}</div>)}
        </div>
        <button onClick={() => setOpen(true)} className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">+ New to-do</button>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[11px] font-semibold text-[#f1d46a]">Today</p>
        <p className="mt-4 text-[10px] text-[#789096]">Nothing planned.</p>
      </section>
      {open && (
        <CRMDrawer title="New to-do" onClose={() => setOpen(false)}>
          <div className="mt-5 space-y-4">
            <label className="block text-[10px]">Type<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Task</option></select></label>
            <Field label="Subject" /><Field label="Day" type="date" /><Field label="Time" type="time" />
            <label className="block text-[10px]">Priority<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Normal</option></select></label>
            <label className="block text-[10px]">For<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Shankar</option></select></label>
            <Field label="Details" />
            <button onClick={() => setOpen(false)} className="h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">New to-do</button>
          </div>
        </CRMDrawer>
      )}
    </div>
  );
}

export function VisitsPage() {
  const [open, setOpen] = useState(false);
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <CRMHeader title="Visits" action="Plan a visit" onAction={() => setOpen(true)} />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <div className="grid gap-3 md:grid-cols-4">
          <label className="text-[10px]">Day<input type="date" defaultValue="2026-12-25" className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3" /></label>
          <label className="text-[10px]">Person<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Shankar</option></select></label>
          <label className="text-[10px]">Period<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>This day</option></select></label>
          <button className="mt-[22px] h-[36px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Show</button>
        </div>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[11px] font-semibold text-[#f1d46a]">Done: 0 / 0</p>
        <p className="mt-4 text-[10px] text-[#789096]">No visits on this day.</p>
      </section>
      {open && (
        <CRMDrawer title="Plan a visit" onClose={() => setOpen(false)}>
          <div className="mt-5 space-y-4">
            <label className="block text-[10px]">Customer or lead<div className="mt-2 flex h-[36px] items-center rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><Search size={13} className="mr-2"/>Search</div></label>
            <Field label="Day" type="date" /><Field label="Time" type="time" />
            <label className="block text-[10px]">Person<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Shankar</option></select></label>
            <label className="block text-[10px]">Purpose<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Choose</option></select></label>
            <button onClick={() => setOpen(false)} className="h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Plan a visit</button>
          </div>
        </CRMDrawer>
      )}
    </div>
  );
}

export function AttentionPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <CRMHeader title="Needs attention" />
      {[
        ["Drifting away", ["CUSTOMER", "USUALLY EVERY", "QUIET FOR", "VALUE (12 MONTHS)", "CALL"]],
        ["Who to visit", ["CUSTOMER", "GROUP", "VALUE (12 MONTHS)", "LAST VISIT", "CALL"]],
      ].map(([title, columns]) => (
        <section key={title as string} className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
          <div className="border-b border-[#15383d] px-4 py-3 text-[11px] font-semibold text-[#f1d46a]">{title}</div>
          <div className="grid border-b border-[#15383d] px-4 py-3 text-[9px] font-semibold text-[#789096]" style={{gridTemplateColumns:`repeat(${(columns as string[]).length}, minmax(0,1fr))`}}>
            {(columns as string[]).map((column) => <span key={column}>{column}</span>)}
          </div>
          <p className="py-8 text-center text-[10px] text-[#789096]">Nothing here.</p>
        </section>
      ))}
    </div>
  );
}

export function TeamPage() {
  const [tab, setTab] = useState("Today");
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <CRMHeader title="My team" />
      <div className="mt-5 flex gap-5 border-b border-[#15383d]">
        {["Today", "Performance", "Targets"].map((item) => (
          <button key={item} onClick={() => setTab(item)} className={`pb-3 text-[10px] ${tab === item ? "border-b-2 border-[#dce5e6]" : "text-[#789096]"}`}>{item}</button>
        ))}
      </div>
      {tab === "Today" ? (
        <>
          <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[11px] font-semibold text-[#f1d46a]">Whose work</p>
            <p className="mt-3 text-[10px] text-[#789096]">Nobody reports to you yet.</p>
          </section>
          <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[11px] font-semibold text-[#f1d46a]">Today</p>
            <div className="mt-4 grid grid-cols-6 border-b border-[#15383d] px-3 py-3 text-[9px] font-semibold text-[#789096]">
              <span>PERSON</span><span>VISITS</span><span>NOW</span><span>DUE TODAY</span><span>OVERDUE</span><span>LAST STEP</span>
            </div>
            {["Shankar", "akash kumar"].map((person) => (
              <div key={person} className="grid grid-cols-6 px-3 py-4 text-[10px]"><span>{person}</span><span>0 / 0</span><span>Not on a visit</span><span>0</span><span>0</span><span>Nothing recorded today</span></div>
            ))}
          </section>
        </>
      ) : tab === "Performance" ? (
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <div className="grid grid-cols-10 border-b border-[#15383d] px-3 py-3 text-[9px] font-semibold text-[#789096]">
            <span>PERSON</span><span>PLANNED</span><span>DONE</span><span>MISSED</span><span>VISITS DONE %</span><span>MINUTES</span><span>CALLS</span><span>MEETINGS</span><span>NEW LEADS</span><span>DEALS WON</span>
          </div>
          <p className="py-8 text-center text-[10px] text-[#789096]">No performance data yet.</p>
        </section>
      ) : (
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="text-[10px] text-[#789096]">Monthly targets for each person.</p>
          {["Shankar", "akash kumar"].map((person) => (
            <div key={person} className="mt-4 grid grid-cols-2 gap-3"><p className="text-[11px] font-semibold">{person}</p><p className="text-[10px] text-[#789096]">No target set</p></div>
          ))}
        </section>
      )}
    </div>
  );
}

export function StagesPage() {
  const [open, setOpen] = useState(false);
  const stages = [
    ["Discovery", "10%", "Open"],
    ["Needs analysis", "30%", "Open"],
    ["Proposal", "60%", "Open"],
    ["Negotiation", "80%", "Open"],
    ["Won", "100%", "Won"],
    ["Lost", "0%", "Lost"],
  ];
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <CRMHeader title="Stages" description="Stages are the steps of your sales process, with the chance of winning at each." action="Add stage" onAction={() => setOpen(true)} />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <div className="grid grid-cols-4 border-b border-[#15383d] px-4 py-3 text-[9px] font-semibold text-[#789096]"><span>STAGE</span><span>CHANCE OF WINNING %</span><span>TYPE</span><span>STATUS</span></div>
        {stages.map(([stage, chance, type]) => (
          <div key={stage} className="grid grid-cols-4 border-b border-[#15383d] px-4 py-4 text-[10px] last:border-0"><span>{stage}</span><span>{chance}</span><span>{type}</span><span className="text-[#4cd081]">Active</span></div>
        ))}
      </section>
      {open && (
        <CRMDrawer title="Add stage" onClose={() => setOpen(false)}>
          <div className="mt-5 space-y-4">
            <Field label="Stage" /><Field label="Stage (Arabic)" /><Field label="Chance of winning %" />
            <label className="block text-[10px]">Type<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Open</option></select></label>
            <button onClick={() => setOpen(false)} className="h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save</button>
          </div>
        </CRMDrawer>
      )}
    </div>
  );
}

export function LeadAssignmentPage() {
  const [open, setOpen] = useState(false);
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <CRMHeader title="Lead assignment" description="Rules decide who gets a new lead when nobody is chosen. Only people working now get leads." action="New rule" onAction={() => setOpen(true)} />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <p className="py-8 text-center text-[10px] text-[#789096]">No rules yet. New leads stay with the person who adds them.</p>
      </section>
      {open && (
        <CRMDrawer title="New rule" onClose={() => setOpen(false)}>
          <div className="mt-5 space-y-4">
            <Field label="Rule name" />
            <label className="block text-[10px]">Source<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Any</option></select></label>
            <Field label="Campaign code" />
            <label className="block text-[10px]">Location<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Any</option></select></label>
            <label className="block text-[10px]">Give to<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>One person</option></select></label>
            <label className="flex items-center gap-2 text-[10px]"><input type="checkbox"/>Only people working now</label>
            <label className="flex items-center gap-2 text-[10px]"><input type="checkbox"/>In use</label>
            <button onClick={() => setOpen(false)} className="h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save</button>
          </div>
        </CRMDrawer>
      )}
    </div>
  );
}

export function CRMSettingsPage({ mode }: { mode: "response" | "scoring" | "web-form" }) {
  const title = mode === "response" ? "Lead response target" : mode === "scoring" ? "Your ideal customer" : "Website enquiry form";
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <CRMHeader title={title} />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        {mode === "response" ? (
          <>
            <p className="text-[11px] font-semibold text-[#f1d46a]">Default target</p>
            <label className="mt-4 block text-[10px]">Within a day<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Within a day</option></select></label>
            <label className="mt-4 flex gap-2 text-[10px]"><input type="checkbox"/>Only the opening hours of the lead&apos;s location</label>
            <label className="mt-4 block text-[10px]">Hours for leads with no location<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Count every hour for them</option></select></label>
          </>
        ) : mode === "scoring" ? (
          <>
            <p className="text-[11px] font-semibold text-[#f1d46a]">Your ideal customer</p>
            <label className="mt-4 block text-[10px]">Business or person<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Both are fine</option></select></label>
            <Field label="Company words" /><Field label="Expected value from" /><Field label="Expected value up to" />
          </>
        ) : (
          <>
            <p className="text-[11px] font-semibold text-[#f1d46a]">Website enquiry form</p>
            <Field label="Web address" />
            <label className="mt-4 block text-[10px]">Leads belong to<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>No one</option></select></label>
            <label className="mt-4 block text-[10px]">Text above the form<textarea rows={4} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2" /></label>
            <label className="mt-4 flex gap-2 text-[10px]"><input type="checkbox" defaultChecked/>Open to the public</label>
            <label className="mt-4 flex gap-2 text-[10px]"><input type="checkbox" defaultChecked/>Ask for the company name</label>
            <label className="mt-4 flex gap-2 text-[10px]"><input type="checkbox" defaultChecked/>Ask for an email</label>
          </>
        )}
        <button className="mt-5 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save</button>
      </section>
    </div>
  );
}

export function CRMIntegrationsPage() {
  const cards = [
    ["Meta Ads lead forms", "Choose which Facebook Pages send their lead form answers to CRM."],
    ["WhatsApp", "A message from a new number becomes a lead in CRM."],
    ["Website enquiry form", "A form for your website: each enquiry becomes a lead."],
    ["Website chat", "Your website chatbot makes leads from conversations."],
    ["Social media", "Lead ads on Facebook and Instagram come through Meta Ads lead forms."],
    ["Phone system", "Click-to-call from leads and customers."],
  ];
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <CRMHeader title="Integrations" description="Connections that bring leads into CRM, and the phone system your team calls from." />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[11px] font-semibold text-[#f1d46a]">Lead sources (fetching leads in)</p>
        <p className="mt-3 text-[10px] text-[#789096]">Each of these pushes leads into CRM. New leads follow your lead assignment rules.</p>
      </section>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {cards.map(([title, description]) => (
          <section key={title} className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <div className="flex items-center"><p className="text-[11px] font-semibold">{title}</p><span className="ml-auto text-[9px] text-[#789096]">Not connected</span></div>
            <p className="mt-3 text-[10px] leading-4 text-[#789096]">{description}</p>
            <button className="mt-4 h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[10px]">Open →</button>
          </section>
        ))}
      </div>
    </div>
  );
}
