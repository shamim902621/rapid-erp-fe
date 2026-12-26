"use client";

import Link from "next/link";
import { Plus } from "lucide-react";

export function LegalHeader({
  title,
  action,
}: {
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#91a5aa]">Legal</p>
        <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">{title}</h1>
      </div>
      {action}
    </header>
  );
}

function AddLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="inline-flex h-[34px] items-center gap-2 rounded-[5px] bg-[#4bad4b] px-3.5 text-[11px] font-semibold text-white">
      <Plus size={14} />{label}
    </Link>
  );
}

export function UpcomingPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <LegalHeader title="Upcoming" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold">Dates to watch</p>
        <p className="mt-2 text-[9px] leading-4 text-[#789096]">
          The last days to give notice and the ends of contracts; force majeure in force, licence expiries and hearings in the next 90 days, and licences already expired.
        </p>
        <p className="py-12 text-center text-[10px] text-[#789096]">Nothing in the next 90 days.</p>
      </section>
    </div>
  );
}

export function ContractsPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <LegalHeader
        title="Contracts"
        action={<AddLink href="/legal/contracts/new" label="New contract" />}
      />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold">Contracts</p>
        <div className="mt-4 grid gap-2 md:grid-cols-[1fr_180px_90px]">
          <input placeholder="Search" className="h-[36px] rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white" />
          <select className="h-[36px] rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white">
            <option>Any status</option><option>Draft</option><option>Active</option><option>Ended</option>
          </select>
          <button type="button" className="h-[36px] rounded-[5px] border border-[#1d3d43] text-[10px]">Show</button>
        </div>
        <p className="py-12 text-center text-[10px] text-[#789096]">Nothing here yet.</p>
      </section>
    </div>
  );
}

export function NewContractPage() {
  const field = "mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white";
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <LegalHeader title="Contracts" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="mb-4 text-[10px] font-semibold">New contract</p>
        <div className="grid gap-4 lg:grid-cols-2">
          <label className="text-[9px] text-[#91a5aa] lg:col-span-2">Title<input required className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Type<select className={field}><option>Lease (premises)</option><option>Employment</option><option>Supplier</option><option>Customer</option><option>Service</option><option>Other</option></select></label>
          <div />
          <fieldset className="text-[9px] text-[#91a5aa]">
            <legend>Customer or supplier, or other party</legend>
            <label className="mt-2 flex items-center gap-2"><input type="radio" name="party" defaultChecked />Customer</label>
            <label className="mt-2 flex items-center gap-2"><input type="radio" name="party" />Search</label>
            <label className="mt-2 flex items-center gap-2"><input type="radio" name="party" />Name, phone, email or code</label>
            <label className="mt-2 flex items-center gap-2"><input type="radio" name="party" />Other party (name)</label>
          </fieldset>
          <fieldset className="text-[9px] text-[#91a5aa]">
            <legend>Supplier</legend>
            <label className="mt-2 flex items-center gap-2"><input type="radio" name="supplier" />Search</label>
            <label className="mt-2 flex items-center gap-2"><input type="radio" name="supplier" />Name, phone, email or code</label>
          </fieldset>
          <label className="text-[9px] text-[#91a5aa]">Value<input type="number" defaultValue="0" className={field} /><span className="mt-1 block text-[8px] text-[#789096]">In AED. Approval stops for contractor compare the amount.</span></label>
          <div />
          <label className="text-[9px] text-[#91a5aa]">Starts on<input type="date" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Ends on<input type="date" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Notice days before the end<input type="number" defaultValue="0" className={field} /><span className="mt-1 block text-[8px] text-[#789096]">At the contract says MISBA reminds the responsible person on the last day to give notice.</span></label>
          <label className="text-[9px] text-[#91a5aa]">Renewal term (months)<input type="number" defaultValue="12" className={field} /></label>
          <label className="flex items-center gap-2 text-[9px]"><input type="checkbox" />Renews by itself</label>
          <label className="text-[9px] text-[#91a5aa]">Location<select className={field}><option>Company-wide</option><option>Main Store</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Responsible<select className={field}><option>akash kumar</option><option>Shankar</option></select></label>
          <div />
          <details className="border-t border-[#15383d] pt-3 lg:col-span-2">
            <summary className="cursor-pointer text-[9px] font-medium">More details</summary>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <label className="text-[9px] text-[#91a5aa]">Arabic title<input dir="rtl" className={field} /></label>
              <label className="text-[9px] text-[#91a5aa]">Case number<input className={field} /></label>
            </div>
          </details>
          <label className="text-[9px] text-[#91a5aa] lg:col-span-2">Notes<textarea rows={4} className="mt-1 w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 py-2 text-[10px] text-white" /></label>
        </div>
        <button type="button" className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">New contract</button>
      </section>
    </div>
  );
}

export function LicencesPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <LegalHeader
        title="Licences and permits"
        action={<AddLink href="/legal/licenses/new" label="New licence or permit" />}
      />
      <section className="mt-5 overflow-hidden rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">Licences and permits</header>
        <p className="py-12 text-center text-[10px] text-[#789096]">Nothing here yet.</p>
      </section>
    </div>
  );
}

export function NewLicencePage() {
  const field = "mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white";
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <LegalHeader title="Licences and permits" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="mb-4 text-[10px] font-semibold">New licence or permit</p>
        <div className="grid gap-4 lg:grid-cols-2">
          <label className="text-[9px] text-[#91a5aa]">Name<input defaultValue="Trade licence" className={field} /><button type="button" className="mt-1 text-[9px] text-[#47a0af]">+ Add to this list</button></label>
          <label className="text-[9px] text-[#91a5aa]">Issued by<input className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Licence number<input className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Location<select className={field}><option>Company-wide</option><option>Main Store</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Issued on<input type="date" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Expires on<input type="date" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Remind days before!<input type="number" defaultValue="30" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Responsible<select className={field}><option>akash kumar</option><option>Shankar</option></select></label>
          <details className="border-t border-[#15383d] pt-3 lg:col-span-2">
            <summary className="cursor-pointer text-[9px] font-medium">More details</summary>
            <label className="mt-3 block text-[9px] text-[#91a5aa]">Arabic title<input dir="rtl" className={field} /></label>
          </details>
          <label className="text-[9px] text-[#91a5aa] lg:col-span-2">Notes<textarea rows={4} className="mt-1 w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 py-2 text-[10px] text-white" /></label>
        </div>
        <button type="button" className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">New licence or permit</button>
      </section>
    </div>
  );
}

export function CasesPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <LegalHeader
        title="Disputes and cases"
        action={<AddLink href="/legal/cases/new" label="New dispute or case" />}
      />
      <section className="mt-5 overflow-hidden rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">Disputes and cases</header>
        <p className="py-12 text-center text-[10px] text-[#789096]">Nothing here yet.</p>
      </section>
    </div>
  );
}

export function NewCasePage() {
  const field = "mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white";
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <LegalHeader title="Disputes and cases" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="mb-4 text-[10px] font-semibold">New dispute or case</p>
        <div className="grid gap-4 lg:grid-cols-2">
          <label className="text-[9px] text-[#91a5aa]">Title<input className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Type<select className={field}><option>With a customer</option><option>With a supplier</option><option>With an employee</option><option>With a government body</option><option>Other</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Our side<select className={field}><option>Claim against us</option><option>Claim by us</option><option>Defence</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Amount claimed (AED)<input type="number" defaultValue="0" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Customer<select className={field}><option>Search</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Supplier<select className={field}><option>Search</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Next hearing<input type="date" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Opened on<input type="date" defaultValue="2026-12-26" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Location<select className={field}><option>Company-wide</option><option>Main Store</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Responsible<select className={field}><option>akash kumar</option><option>Shankar</option></select></label>
          <details className="border-t border-[#15383d] pt-3 lg:col-span-2">
            <summary className="cursor-pointer text-[9px] font-medium">More details</summary>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <label className="text-[9px] text-[#91a5aa]">Court, committee or authority<select className={field}><option></option></select></label>
              <label className="text-[9px] text-[#91a5aa]">Case number<input className={field} /></label>
              <label className="text-[9px] text-[#91a5aa]">Lawyer or firm<input className={field} /></label>
            </div>
          </details>
        </div>
        <button type="button" className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">New dispute or case</button>
      </section>
    </div>
  );
}

export function LegalAnalyticsPage() {
  const dashboards = [
    ["Legal", "Contracts in force and their value, what ends soon, hearings coming, licences expiring, contract spending and overdue cases."],
    ["Case patterns", "Open cases running longer than your usual, what and which named disputes have closed, what is about to become due, and how closed cases count over time."],
  ];
  const reports = [
    ["Contracts", "Every contract with its party, value, dates and status."],
    ["Contracts ending", "Contracts in force ending within 120 days, with the last day to give notice."],
    ["Licences and permits", "Every licence and permit with its location, authority and expiry."],
    ["Contract value by type", "How many contracts in force and total value, per type."],
    ["Disputes and cases", "Every dispute with the amount claimed, status and outcome."],
  ];
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <LegalHeader title="Analytics" />
      <p className="mt-5 text-[10px] font-semibold">Dashboards</p>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {dashboards.map(([title, description]) => (
          <section key={title} className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[11px] font-semibold">{title}</p><p className="mt-3 text-[9px] leading-4 text-[#789096]">{description}</p>
          </section>
        ))}
      </div>
      <p className="mt-5 text-[10px] font-semibold">Reports</p>
      <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {reports.map(([title, description]) => (
          <Link key={title} href="/legal/analytics/reports" className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4 hover:border-[#285c63]">
            <p className="text-[11px] font-semibold">{title}</p><p className="mt-3 text-[9px] leading-4 text-[#789096]">{description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function LegalReportPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <LegalHeader title="Analytics" />
      <Link href="/legal/analytics" className="mt-4 inline-flex h-[30px] items-center rounded-[5px] border border-[#1d3d43] px-3 text-[9px]">← All reports</Link>
      <section className="mt-4 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">Report</header>
        <p className="py-12 text-center text-[10px] text-[#789096]">No legal data in this period.</p>
      </section>
    </div>
  );
}
