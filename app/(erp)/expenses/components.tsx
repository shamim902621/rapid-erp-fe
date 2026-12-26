"use client";

import Link from "next/link";
import { useState } from "react";
import { Download, Plus, ReceiptText } from "lucide-react";

export function ExpenseHeader({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#91a5aa]">
          Expense management
        </p>
        <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">{title}</h1>
        {description && (
          <p className="mt-2 max-w-[1000px] text-[11px] leading-4 text-[#91a5aa]">
            {description}
          </p>
        )}
      </div>
      {action}
    </header>
  );
}

export function ExpensesPage() {
  const [mine, setMine] = useState(true);
  const cards = [
    ["Spent or committed", "AED 0.00", "Spent or committed"],
    ["Waiting for approval", "AED 0.00", "Waiting for approval"],
    ["Approved, not yet paid", "AED 0.00", "Approved, not yet paid"],
    ["Paid", "AED 0.00", "Paid"],
    ["Owed back to employees", "AED 0.00", "Owed back to employees"],
    ["Tax that can be recovered", "AED 0.00", "Tax that can be recovered"],
  ];
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <ExpenseHeader
        title="Expenses"
        action={
          <div className="flex gap-2">
            <Link href="/expenses/new" className="inline-flex h-[34px] items-center gap-2 rounded-[5px] bg-[#4bad4b] px-3.5 text-[11px] font-semibold text-white">
              <Plus size={14} />New expense
            </Link>
            <button type="button" className="inline-flex h-[34px] items-center gap-2 rounded-[5px] border border-[#1d3d43] px-3 text-[11px] text-[#c1d0d2]">
              <Download size={13} />Download CSV
            </button>
          </div>
        }
        description=""
      />
      <div className="mt-5 flex gap-1 border-b border-[#15383d]">
        <button type="button" onClick={() => setMine(true)} className={`h-[34px] px-3 text-[10px] ${mine ? "border-b-2 border-[#61b36a] text-white" : "text-[#91a5aa]"}`}>
          Mine
        </button>
        <button type="button" onClick={() => setMine(false)} className={`h-[34px] px-3 text-[10px] ${!mine ? "border-b-2 border-[#61b36a] text-white" : "text-[#91a5aa]"}`}>
          Waiting for me
        </button>
      </div>
      <label className="mt-4 flex h-[36px] w-full max-w-[620px] items-center rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3">
        <input aria-label="Search expenses" placeholder="Search number, what it was for or who was paid" className="h-full min-w-0 flex-1 bg-transparent text-[10px] text-white outline-none placeholder:text-[#789096]" />
      </label>
      <button type="button" className="mt-3 h-[28px] rounded-[4px] border border-[#1d3d43] px-2 text-[9px] text-[#c1d0d2]">More filters</button>
      <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.06em] text-[#91a5aa]">Show</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {cards.map(([title, value]) => (
          <section key={title} className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-3">
            <p className="text-[9px] text-[#789096]">{title}</p>
            <p className="mt-1 text-[13px] font-semibold">{value}</p>
          </section>
        ))}
      </div>
      <section className="mt-4 overflow-hidden rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <p className="border-b border-[#15383d] px-4 py-3 text-[9px] text-[#91a5aa]">0 expense(s)</p>
        <div className="grid grid-cols-[1.2fr_1fr_1.4fr_1fr_1fr_1fr_1fr_1fr_0.7fr] border-b border-[#15383d] px-4 py-3 text-[9px] uppercase text-[#91a5aa]">
          <span>Number</span><span>Date</span><span>What it was for</span><span>Category</span><span>Department</span><span>Claimed for</span><span>Who paid</span><span>Total</span><span>Status</span>
        </div>
        <p className="py-12 text-center text-[10px] text-[#789096]">No expenses match.</p>
      </section>
    </div>
  );
}

export function NewExpensePage() {
  const [more, setMore] = useState(true);
  const fieldClass = "mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white outline-none";
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <ExpenseHeader title="New expense" description="" />
      <section className="mt-5 max-w-[980px] rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <label className="block text-[9px] text-[#91a5aa]">What was it for<input required className={fieldClass} placeholder="" /><span className="mt-1 block text-[8px] text-[#789096]">For example: Office printer paper, Taxi to the client, Facebook ads for May</span></label>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="block text-[9px] text-[#91a5aa]">Category<select required className={fieldClass}><option>Choose</option>{["Bank charges","Courier and postage","Fuel and vehicles","Marketing and advertising","Meals and entertainment","Office and admin","Other","Professional fees","Rent","Software and IT","Travel","Utilities"].map((item) => <option key={item}>{item}</option>)}</select><button type="button" className="mt-1 text-[9px] text-[#47a0af]">+ Add to this list</button></label>
          <label className="block text-[9px] text-[#91a5aa]">Date of the expense<input type="date" defaultValue="2026-12-26" className={fieldClass} /></label>
          <div>
            <label className="block text-[9px] text-[#91a5aa]">Amount<input inputMode="decimal" className={fieldClass} /><span className="mt-1 block text-[8px] leading-3 text-[#789096]">Ticked: type the total paid. Unticked: type the amount before tax.</span></label>
            <label className="mt-2 flex items-center gap-2 text-[9px]"><input type="checkbox" defaultChecked />Amount includes tax</label>
          </div>
          <label className="block text-[9px] text-[#91a5aa]">Currency<select className={fieldClass}><option>AED</option><option>SAR</option><option>USD</option></select></label>
          <label className="block text-[9px] text-[#91a5aa]">Tax code<select className={fieldClass}><option>Choose a tax code</option><option>No tax</option><option>5% · Standard rated 5%</option><option>5% · Reverse charge 5%</option><option>0% · Zero rated</option></select></label>
          <label className="block text-[9px] text-[#91a5aa]">Paid to (vendor or person)<input className={fieldClass} /></label>
          <label className="block text-[9px] text-[#91a5aa]">Who paid<select className={fieldClass}><option>The company paid</option><option>An employee paid (to be paid back)</option></select></label>
          <label className="block text-[9px] text-[#91a5aa]">How it was paid<select className={fieldClass}><option>Card</option><option>Cash</option><option>Bank transfer</option><option>Cheque</option><option>Other</option></select></label>
          <label className="block text-[9px] text-[#91a5aa]">Department<select className={fieldClass}><option>No department</option><option>dpt 1</option></select></label>
          <label className="block text-[9px] text-[#91a5aa]">Location<select className={fieldClass}><option>No location</option><option>Main Store</option></select></label>
          <label className="block text-[9px] text-[#91a5aa]">Claimed for<select className={fieldClass}><option>akash kumar (Me)</option><option>Shankar</option></select></label>
        </div>
        <details open={more} onToggle={(event) => setMore(event.currentTarget.open)} className="mt-5 border-t border-[#15383d] pt-3">
          <summary className="cursor-pointer text-[10px] font-medium text-[#47a0af]">More details</summary>
          <div className="mt-3 grid gap-4 lg:grid-cols-2">
            <label className="block text-[9px] text-[#91a5aa]">Receipt or invoice number<input className={fieldClass} /></label>
            <label className="block text-[9px] text-[#91a5aa]">Marketing campaign code<input className={fieldClass} /><span className="mt-1 block text-[8px] text-[#789096]">Type the campaign&apos;s code to count this spend against that campaign.</span></label>
            <label className="block text-[9px] text-[#91a5aa] sm:col-span-2">Notes<textarea rows={3} className="mt-1 w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 py-2 text-[10px] text-white" /></label>
          </div>
        </details>
        <button type="button" className="mt-5 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save as draft</button>
      </section>
    </div>
  );
}

export function PettyCashPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <ExpenseHeader
        title="Petty cash"
        description=""
        action={<button type="button" className="inline-flex h-[34px] items-center gap-2 rounded-[5px] bg-[#4bad4b] px-3 text-[10px] font-semibold"><Plus size={13} />Open a box</button>}
      />
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[["Open boxes", "0"], ["Cash in boxes", "AED 0.00"], ["Out on advances", "AED 0.00"], ["Waiting for approval", "0"]].map(([label, value]) => (
          <section key={label} className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4"><p className="text-[9px] text-[#789096]">{label}</p><p className="mt-2 text-[14px] font-semibold">{value}</p></section>
        ))}
      </div>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="flex h-[44px] items-center border-b border-[#15383d] px-4"><h2 className="text-[10px] font-semibold">Petty cash boxes</h2><button type="button" className="ml-auto text-[9px] text-[#91a5aa]">Show closed boxes</button></header>
        <p className="py-12 text-center text-[10px] text-[#789096]">No petty cash box yet.</p>
      </section>
    </div>
  );
}

export function OpenPettyCashPage() {
  const fieldClass = "mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white";
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <ExpenseHeader title="Open a box" description="" />
      <section className="mt-5 max-w-[980px] rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-[9px] text-[#91a5aa]">Name of the box<input className={fieldClass} placeholder="For example: Al Qouz showroom petty cash" /></label>
          <label className="block text-[9px] text-[#91a5aa]">Location<select className={fieldClass}><option>Every location (head office)</option><option>Main Store</option></select></label>
          <label className="block text-[9px] text-[#91a5aa]">Custodian (who holds the cash)<select className={fieldClass}><option>Choose</option><option>akash kumar (Me)</option><option>Shankar</option></select></label>
          <label className="block text-[9px] text-[#91a5aa]">Float<input className={fieldClass} defaultValue="250" /></label>
          <label className="block text-[9px] text-[#91a5aa]">Most for one voucher at advance<input className={fieldClass} /><span className="mt-1 block text-[8px] text-[#789096]">The amount for which an advance is given.</span></label>
          <label className="block text-[9px] text-[#91a5aa]">Most that may go out in a day<input className={fieldClass} /></label>
          <label className="block text-[9px] text-[#91a5aa]">Leave empty to no limit. Larger spends go through Expense management.<input className={fieldClass} /></label>
          <label className="block text-[9px] text-[#91a5aa]">Tell us when cash fails to 1% of the float<input className={fieldClass} defaultValue="3" /></label>
          <label className="block text-[9px] text-[#91a5aa]">Count the cash every (days)<input className={fieldClass} defaultValue="7" /></label>
          <label className="block text-[9px] text-[#91a5aa]">Cash account in the books<select className={fieldClass}><option>Make a new cash account for this box (recommended)</option></select></label>
        </div>
        <fieldset className="mt-4 space-y-2 text-[9px]">
          <legend className="mb-1 font-medium">First cash</legend>
          <label className="flex items-center gap-2"><input type="radio" name="first-cash" defaultChecked />Hand the float over now from a bank or the safe</label>
          <label className="flex items-center gap-2"><input type="radio" name="first-cash" />The cash is already in the cash account</label>
          <label className="flex items-center gap-2"><input type="radio" name="first-cash" />Nothing yet: it will come with the first refill</label>
        </fieldset>
        <label className="mt-4 block max-w-[480px] text-[9px] text-[#91a5aa]">From (bank or safe)<select className={fieldClass}><option>Choose a bank or cash account</option></select></label>
        <button type="button" className="mt-5 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Open a box</button>
      </section>
    </div>
  );
}

export function ExpenseAnalyticsPage() {
  const reports = [
    ["Expenses overview", "Where the money goes: by category, department, person, month and payment."],
    ["Petty cash", "What went out of the petty cash boxes and on what; advances still out."],
    ["Expense register", "Every expense in the period with its category, department, who paid, tax and status."],
    ["Spend by category", "Spend and count per category in the period."],
    ["Spend by department", "Spend and count per department in the period."],
    ["Spend by person", "Who spent each person claimed in the period, and what is still owed back to them."],
    ["Waiting and unpaid", "Expenses waiting for a decision or approved and not yet paid, oldest with days waiting."],
    ["Petty cash spend by category", "Vouchers and settled advances by category in the period."],
    ["Petty cash book", "Every movement of cash in each box in the period."],
    ["Petty cash advances", "Advances in the period, settled or still out, with days out."],
  ];
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <ExpenseHeader title="Analytics" description="" />
      <p className="mt-4 text-[10px] text-[#91a5aa]">Dashboards</p>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {reports.slice(0, 2).map(([title, description]) => (
          <section key={title} className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4"><div className="flex items-center gap-3"><ReceiptText size={16} /><p className="text-[11px] font-semibold">{title}</p></div><p className="mt-3 text-[9px] leading-4 text-[#789096]">{description}</p></section>
        ))}
      </div>
      <p className="mt-5 text-[10px] text-[#91a5aa]">Reports</p>
      <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {reports.slice(2).map(([title, description], index) => (
          <Link
            key={title}
            href={index === 5 ? "/expenses/analytics/reports/person" : "/expenses/analytics/reports"}
            className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4 hover:border-[#285c63]"
          >
            <div className="flex items-center gap-3"><ReceiptText size={16} /><p className="text-[11px] font-semibold">{title}</p></div>
            <p className="mt-3 text-[9px] leading-4 text-[#789096]">{description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function ExpenseReportPage({ title = "Spend by person" }: { title?: string }) {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <ExpenseHeader title="Analytics" description="" />
      <Link href="/expenses/analytics" className="mt-4 inline-flex h-[30px] items-center rounded-[5px] border border-[#1d3d43] px-3 text-[9px] text-[#c1d0d2]">← All reports</Link>
      <section className="mt-4 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3"><h2 className="text-[11px] font-semibold">{title}</h2></header>
        <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr] border-b border-[#15383d] px-4 py-3 text-[9px] uppercase text-[#91a5aa]"><span>Name</span><span>Spent</span><span>Paid</span><span>Owed back</span></div>
        <p className="py-12 text-center text-[10px] text-[#789096]">No expense data in this period.</p>
      </section>
    </div>
  );
}
