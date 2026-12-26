"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, X } from "lucide-react";

const leaveTabs = [
  "Overview",
  "Leave requests",
  "Leave calendar",
  "Attendance",
  "Rota",
  "Overtime",
  "Holiday calendar",
  "Leave policies",
  "Work schedules",
  "Shifts",
  "Attendance rules",
];

function Header({
  title,
  action,
  actionHref,
  onAction,
}: {
  title: string;
  action?: string;
  actionHref?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex items-start">
      <div>
        <p className="text-[9px] font-semibold uppercase text-[#91a5aa]">HR</p>
        <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">{title}</h1>
      </div>
      {action && (actionHref ? (
        <Link href={actionHref} className="ml-auto h-[34px] rounded-[5px] bg-[#4bad4b] px-4 py-2 text-[10px] font-semibold">
          + {action}
        </Link>
      ) : (
        <button
          onClick={onAction}
          className="ml-auto h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold"
        >
          + {action}
        </button>
      ))}
    </div>
  );
}

function Metrics({ items }: { items: [string, string][] }) {
  return (
    <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
      {items.map(([label, value]) => (
        <section key={label} className="rounded-[7px] border border-[#15383d] bg-[#08252a] px-4 py-3">
          <p className="text-[10px] text-[#789096]">{label}</p>
          <p className="mt-1 text-[16px] font-semibold">{value}</p>
        </section>
      ))}
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
      <p className="text-[11px] font-semibold text-[#f1d46a]">{title}</p>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Field({ label, value }: { label: string; value?: string }) {
  return (
    <label className="block text-[10px]">
      {label}
      <input
        defaultValue={value}
        className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[10px]"
      />
    </label>
  );
}

function Select({ label, options }: { label: string; options: string[] }) {
  return (
    <label className="block text-[10px]">
      {label}
      <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

function Drawer({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-[80] bg-black/55">
      <section className="absolute right-0 top-0 h-full w-full max-w-[390px] overflow-y-auto border-l border-[#15383d] bg-[#08252a] p-5 shadow-2xl">
        <div className="flex items-center">
          <h2 className="text-[14px] font-semibold">{title}</h2>
          <button aria-label="Close" onClick={onClose} className="ml-auto text-[#91a5aa]"><X size={18} /></button>
        </div>
        {children}
      </section>
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return <p className="py-10 text-center text-[10px] text-[#789096]">{text}</p>;
}

function Table({
  columns,
  empty,
}: {
  columns: string[];
  empty: string;
}) {
  return (
    <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
      <div
        className="grid border-b border-[#15383d] px-4 py-3 text-[9px] font-semibold text-[#789096]"
        style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}
      >
        {columns.map((column) => <span key={column}>{column}</span>)}
      </div>
      <Empty text={empty} />
    </section>
  );
}

function LeaveTabs({ active }: { active: string }) {
  return (
    <div className="mt-5 flex flex-wrap gap-5 border-b border-[#15383d]">
      {leaveTabs.map((tab) => (
        <Link
          key={tab}
          href={tab === "Overview" ? "/hr-and-payroll/leave-attendance" : `/hr-and-payroll/${tab.toLowerCase().replaceAll(" ", "-")}`}
          className={`pb-3 text-[10px] ${active === tab ? "border-b-2 border-[#dce5e6]" : "text-[#789096]"}`}
        >
          {tab}
        </Link>
      ))}
    </div>
  );
}

function LeaveShell({ active, children }: { active: string; children: React.ReactNode }) {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <Header title="Leave & attendance" />
      <LeaveTabs active={active} />
      {children}
    </div>
  );
}

export function HROverviewPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <Header title="Overview" />
      <p className="mt-5 text-[10px] text-[#789096]">People at your locations, dates to watch and what is still to set up.</p>
      <div className="mt-4 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold text-[#f1d46a]">Set up first: Add the company&apos;s employer registration (mainland or free zone).</p>
      </div>
      <Panel title="What needs you">
        <p className="text-[10px] text-[#789096]">The work waiting for you by task. Each line opens the page where you do it.</p>
        <div className="mt-3 grid gap-3 md:grid-cols-4">
          {[
            ["People", ["Add an employee", "Documents to renew"]],
            ["Hiring", ["Open a job requisition", "Publish a job", "Review applications"]],
            ["Leave and attendance", ["Approve leave", "Set the holiday calendar", "See today's attendance"]],
            ["Pay", ["Set up salaries", "Salary components", "Run payroll", "Loans and advances"]],
          ].map(([title, items]) => (
            <div key={title as string}>
              <p className="text-[10px] font-semibold">{title as string}</p>
              <div className="mt-2 space-y-2">
                {(items as string[]).map((item) => (
                  <button key={item} className="block h-[30px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-left text-[9px]">{item}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Panel>
      <Metrics items={[["Active", "0"], ["Joining", "1"], ["Left this year", "0"], ["Documents expired or due", "0"], ["Contracts ending in 90 days", "0"]]} />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold text-[#f1d46a]">Dates to watch</p>
        <p className="mt-3 text-[9px] text-[#789096]">Documents and contracts that end in the next 90 days, and documents already expired.</p>
        <Empty text="Nothing in the next 90 days." />
      </section>
    </div>
  );
}

export function EmployeesPage() {
  const [open, setOpen] = useState(false);
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <Header title="Employees" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <div className="flex gap-3">
          <div className="flex h-[36px] flex-1 items-center rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[10px] text-[#789096]"><Search size={13} className="mr-2" />Search</div>
          <button onClick={() => setOpen(true)} className="h-[36px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">+ New employee</button>
        </div>
        <div className="mt-4 flex gap-2">
          {["Current (not left)", "Joining", "Active", "Left", "Any status"].map((tab, index) => (
            <button key={tab} className={`h-[30px] rounded-[5px] px-3 text-[9px] ${index === 0 ? "bg-[#4bad4b]" : "border border-[#15383d]"}`}>{tab}</button>
          ))}
        </div>
      </section>
      <Table columns={["FULL NAME", "NUMBER", "DESIGNATION", "DEPARTMENT", "WORK LOCATION", "STATUS"]} empty="No employees yet." />
      {open && (
        <Drawer title="New employee" onClose={() => setOpen(false)}>
          <div className="mt-5 space-y-4">
            <Field label="Full name" />
            <Select label="Login" options={["No login", "Invite by email"]} />
            <Select label="Employer registration" options={["Not set yet"]} />
            <Select label="Visa sponsor" options={["Not set"]} />
            <Select label="Work location" options={["Company-wide"]} />
            <Select label="Department" options={["Not set"]} />
            <Field label="Joining date" />
            <Field label="Work email" />
            <Field label="Mobile" />
            <button className="h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">New employee</button>
          </div>
        </Drawer>
      )}
    </div>
  );
}

export function DocumentsRenewPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <Header title="Documents to renew" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[11px] font-semibold text-[#f1d46a]">Documents to renew</p>
        <p className="mt-2 text-[9px] text-[#789096]">Documents of current employees that have expired or are within their reminder days.</p>
        <Empty text="Nothing to renew." />
      </section>
    </div>
  );
}

export function HealthInsurancePage() {
  const [open, setOpen] = useState(false);
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <Header title="Health insurance" action="New policy" onAction={() => setOpen(true)} />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[11px] font-semibold text-[#f1d46a]">Health insurance</p>
        <p className="mt-2 text-[9px] text-[#789096]">Your policies with each insurer: the plans they define, which plan each grade gets, and who is enrolled.</p>
        <Empty text="No policies yet." />
      </section>
      {open && (
        <Drawer title="New policy" onClose={() => setOpen(false)}>
          <div className="mt-5 space-y-4">
            <label className="block text-[10px]">
              Insurer
              <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">
                <option>Choose</option>
              </select>
              <button type="button" className="mt-2 text-[10px] text-[#dce5e6]">
                + Add to this list
              </button>
            </label>
            <Field label="Policy number" />
            <label className="block text-[10px]">
              Covers
              <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">
                <option>Every registration</option>
              </select>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Starts on" />
              <Field label="Ends on" />
            </div>
            <Field label="Remind (days before)" value="30" />
            <label className="block text-[10px]">
              Notes
              <textarea rows={4} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2" />
            </label>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="h-[34px] w-full rounded-[5px] bg-[#4bad4b] text-[10px] font-semibold"
            >
              New policy
            </button>
          </div>
        </Drawer>
      )}
    </div>
  );
}

export function TransportPage() {
  const [drawer, setDrawer] = useState<"trip" | "subscription" | null>(null);
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <Header title="Transport" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <div className="flex items-center">
          <p className="text-[11px] font-semibold text-[#f1d46a]">Trip requests</p>
          <button
            onClick={() => setDrawer("trip")}
            className="ml-auto h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold"
          >
            + Book a trip for an employee
          </button>
        </div>
        <Table columns={["NUMBER", "EMPLOYEE", "FROM", "TO", "LEAVES", "STATUS"]} empty="No trip requests." />
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <div className="flex items-center">
          <p className="text-[11px] font-semibold text-[#f1d46a]">Daily transport</p>
          <button
            onClick={() => setDrawer("subscription")}
            className="ml-auto h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold"
          >
            + New subscription
          </button>
        </div>
        <Table columns={["NUMBER", "EMPLOYEE", "FROM", "UNTIL", "ROUTE", "STATUS"]} empty="No daily transport subscriptions." />
      </section>
      {drawer === "trip" && (
        <Drawer title="Book a trip for an employee" onClose={() => setDrawer(null)}>
          <div className="mt-5 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Select label="Trip type" options={["One way", "Two way"]} />
              <Select label="Employee" options={["None"]} />
            </div>
            <Field label="Passengers" value="1" />
            <div className="grid grid-cols-2 gap-3">
              <Field label="From" />
              <Field label="To" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Leaves" />
              <Field label="Back by" />
            </div>
            <label className="block text-[10px]">
              Purpose
              <textarea rows={4} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2" />
            </label>
            <label className="flex items-center gap-2 text-[10px]">
              <input type="checkbox" defaultChecked />
              Send for approval
            </label>
            <button
              type="button"
              onClick={() => setDrawer(null)}
              className="h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold"
            >
              Save
            </button>
          </div>
        </Drawer>
      )}
      {drawer === "subscription" && (
        <Drawer title="New subscription" onClose={() => setDrawer(null)}>
          <div className="mt-5 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Select label="Employee" options={["Employee"]} />
              <Field label="From" value="12/26/2026" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Until" />
              <label className="block text-[10px]">
                Note
                <textarea rows={4} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2" />
              </label>
            </div>
            <p className="text-[9px] leading-4 text-[#789096]">
              Leave empty to keep it running.
            </p>
            <label className="flex items-center gap-2 text-[10px]">
              <input type="checkbox" defaultChecked />
              Send for approval
            </label>
            <button
              type="button"
              onClick={() => setDrawer(null)}
              className="h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold"
            >
              Save
            </button>
          </div>
        </Drawer>
      )}
    </div>
  );
}

export function LeaveAttendancePage({ section = "Overview" }: { section?: string }) {
  const [tab] = useState(section);
  const active = leaveTabs.includes(tab) ? tab : "Overview";
  const metrics = [
    ["Leave waiting for you", "0"],
    ["Overtime waiting", "0"],
    ["On leave today", "0"],
    ["Checked in today", "0"],
  ] as [string, string][];

  const overview = (
    <>
      <Metrics items={metrics} />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] font-semibold text-[#f1d46a]">Set up, in this order</p>
        <p className="mt-2 text-[9px] text-[#789096]">Do these once. Each step opens the page where you do it.</p>
        <div className="mt-3 space-y-2">
          {[
            ["Holiday calendar", "The public holidays of your company. Days off and pay for holidays follow this list.", "Add holidays"],
            ["Leave policies", "How many days of annual leave, casual leave, sick leave and the rest each person gets.", "Review"],
            ["Work schedules", "Working days and hours. Late and early are worked out against them.", "Review"],
            ["Attendance rules", "Grace minutes, overtime rates and whether people may check in from their phone.", "Set the rules"],
            ["Shifts and rota", "Only if people work in shifts or rotating days off.", "Add shifts"],
          ].map(([title, description, action], index) => (
            <div key={title} className="flex items-center gap-3 rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
              <span className="grid size-5 place-items-center rounded-full bg-[#1d3d43] text-[9px]">{index + 1}</span>
              <div>
                <p className="text-[10px] font-semibold">{title}</p>
                <p className="mt-1 text-[9px] text-[#789096]">{description}</p>
              </div>
              <button className="ml-auto h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[9px]">{action}</button>
            </div>
          ))}
        </div>
      </section>
      <section className="mt-5 grid gap-5 md:grid-cols-2">
        <Panel title="Coming holidays">
          <p className="text-[9px] text-[#789096]">No holidays added for the coming days.</p>
        </Panel>
        <Panel title="For employees">
          <p className="text-[9px] text-[#789096]">Employees ask for leave and check in from these pages on their own account.</p>
          <div className="mt-3 flex gap-2">
            <button className="h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[9px]">My leave</button>
            <button className="h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[9px]">My attendance</button>
          </div>
        </Panel>
      </section>
    </>
  );

  const requests = (
    <>
      <Metrics items={metrics} />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[10px] text-[#789096]">Leave of the people at your locations. The line manager decides first, then your company&apos;s stages for leave.</p>
        <div className="mt-4 flex gap-2">
          {["Waiting", "Approved", "All"].map((item, index) => (
            <button key={item} className={`h-[30px] rounded-[5px] px-3 text-[9px] ${index === 0 ? "bg-[#4bad4b]" : "border border-[#15383d]"}`}>{item}</button>
          ))}
        </div>
        <Empty text="No leave requests." />
      </section>
    </>
  );

  const calendar = (
    <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
      <div className="flex items-center">
        <p className="text-[10px] font-semibold">December 2026</p>
        <div className="ml-auto flex gap-2">
          <button className="h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[9px]">Previous month</button>
          <button className="h-[30px] rounded-[5px] border border-[#15383d] px-3 text-[9px]">Next month</button>
        </div>
      </div>
      <p className="mt-3 text-[9px] text-[#789096]">Approved and waiting leave of the people at your locations, by day.</p>
      <Empty text="Nobody is on leave this month." />
    </section>
  );

  const attendance = (
    <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
      <p className="text-[9px] text-[#789096]">Each person&apos;s day against their plan: the rota&apos;s shift or day off, else their work schedule, leave and public holidays count.</p>
      <div className="mt-4 flex gap-2">
        {["< Day before", "Import from a time clock"].map((item, index) => (
          <button key={item} className={`h-[30px] rounded-[5px] px-3 text-[9px] ${index === 0 ? "bg-[#4bad4b]" : "border border-[#15383d]"}`}>{item}</button>
        ))}
      </div>
      <p className="mt-4 text-[10px] font-semibold">Saturday, 26 December 2026</p>
      <Empty text="Nobody here." />
    </section>
  );

  const policies = (
    <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
      <div className="flex items-center">
        <p className="text-[11px] font-semibold text-[#f1d46a]">Leave types</p>
        <button className="ml-auto h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">+ New leave type</button>
      </div>
      <p className="mt-2 text-[9px] text-[#789096]">Your company&apos;s leave types. They start at the law&apos;s minimums.</p>
      <Table columns={["NAME", "HOW IT IS EARNED", "DAYS A YEAR", "PAY", "LAW MINIMUM"]} empty="No leave types." />
    </section>
  );

  const schedules = (
    <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
      <div className="flex items-center">
        <p className="text-[11px] font-semibold text-[#f1d46a]">Work schedules</p>
        <button className="ml-auto h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">+ New schedule</button>
      </div>
      <Table columns={["NAME", "WORKING DAYS", "STARTS", "LOCATIONS"]} empty="No work schedules." />
    </section>
  );

  const shifts = (
    <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
      <div className="flex items-center">
        <p className="text-[11px] font-semibold text-[#f1d46a]">Shifts</p>
        <button className="ml-auto h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">+ New shift</button>
      </div>
      <Empty text="Nothing here yet." />
    </section>
  );

  const rules = (
    <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
      <p className="text-[11px] font-semibold text-[#f1d46a]">Attendance settings</p>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <Field label="Grace minutes before someone is late" value="10" />
        <Field label="Count overtime from (minutes)" value="30" />
        <Field label="Overtime rate on working days (%)" value="25" />
        <Field label="Overtime rate at night (%)" value="50" />
        <Field label="Rate for work on a day off (%)" value="50" />
        <Field label="Rate for work on a public holiday (%)" value="50" />
      </div>
      <button className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save</button>
    </section>
  );

  let content = overview;
  if (active === "Leave requests") content = requests;
  if (active === "Leave calendar") content = calendar;
  if (active === "Attendance") content = attendance;
  if (active === "Leave policies") content = policies;
  if (active === "Work schedules") content = schedules;
  if (active === "Shifts") content = shifts;
  if (active === "Attendance rules") content = rules;
  if (["Rota", "Overtime", "Holiday calendar"].includes(active)) {
    content = (
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="text-[11px] font-semibold text-[#f1d46a]">{active}</p>
        <Empty text={`No ${active.toLowerCase()} records yet.`} />
      </section>
    );
  }

  return (
    <LeaveShell active={active}>
      <div className="mt-5">
        {active === "Overview" && (
          <p className="text-[9px] text-[#789096]">
            Everything about leave and attendance in one place. Who is on leave, who checked in,
            the holiday calendar, the leave policies and the attendance rules.
          </p>
        )}
        {content}
      </div>
    </LeaveShell>
  );
}

  export function JobRequisitionsPage() {
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <Header title="Job requisitions" action="New requisition" actionHref="/hr-and-payroll/new-job-requisition" />
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="text-[11px] font-semibold text-[#f1d46a]">Job requisitions</p>
          <p className="mt-2 text-[9px] text-[#789096]">Ask to hire, get it approved, then take candidates through the stages to an accepted offer.</p>
          <Empty text="No requisitions yet." />
        </section>
      </div>
    );
  }

  export function NewJobRequisitionPage() {
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <Header title="Job requisitions" />
        <Link href="/hr-and-payroll/job-requisitions" className="mt-5 inline-block text-[9px] text-[#789096]">← Back to job requisitions</Link>
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="text-[11px] font-semibold text-[#f1d46a]">New job requisition</p>
          <p className="mt-2 text-[9px] text-[#789096]">Describe the job and send it for approval. Boxes marked * are needed.</p>
          <div className="mt-5 rounded-[5px] border border-[#15383d] bg-[#061d21] p-4">
            <p className="text-[10px] font-semibold">1. The job</p>
            <p className="mt-1 text-[9px] text-[#789096]">What the job is called, where it sits and who leads the hiring.</p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <Field label="Job title *" />
              <Field label="Job title (Arabic)" />
              <Select label="Department *" options={["Not set"]} />
              <Select label="Designation" options={["Not set"]} />
              <Select label="Location *" options={["Company-wide"]} />
              <Select label="Hiring manager *" options={["Not set"]} />
              <Field label="People needed *" value="1" />
              <Select label="Contract pattern *" options={["Full-time"]} />
            </div>
          </div>
          <div className="mt-4 rounded-[5px] border border-[#15383d] bg-[#061d21] p-4">
            <p className="text-[10px] font-semibold">2. Pay and experience</p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <Field label="Monthly pay from (AED) *" value="0.00" />
              <Field label="Monthly pay up to (AED) *" value="0.00" />
              <Field label="Experience from (years) *" value="0" />
              <Field label="Experience up to (years) *" value="0" />
            </div>
          </div>
          <div className="mt-4 rounded-[5px] border border-[#15383d] bg-[#061d21] p-4">
            <p className="text-[10px] font-semibold">3. Why and when</p>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <Select label="Reason" options={["New position"]} />
              <Field label="Needed by" />
            </div>
          </div>
          <div className="mt-4 rounded-[5px] border border-[#15383d] bg-[#061d21] p-4">
            <p className="text-[10px] font-semibold">4. Job details</p>
            <label className="mt-4 block text-[10px]">Job description *<textarea rows={6} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#08252a] px-3 py-2"/></label>
            <label className="mt-4 block text-[10px]">Job responsibilities *<textarea rows={6} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#08252a] px-3 py-2"/></label>
            <label className="mt-4 block text-[10px]">Qualifications *<textarea rows={6} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#08252a] px-3 py-2"/></label>
          </div>
          <div className="mt-4 flex justify-end gap-3">
            <button className="h-[34px] rounded-[5px] border border-[#15383d] px-4 text-[10px]">Cancel</button>
            <button className="h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save as draft</button>
          </div>
        </section>
      </div>
    );
  }

  export function JobPostingsPage() {
    const [tab, setTab] = useState("Unpublished");
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <Header title="Job postings" />
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="text-[11px] font-semibold text-[#f1d46a]">Job postings</p>
          <p className="mt-2 text-[9px] text-[#789096]">Every approved job is listed here. Publish a job on your careers page, then choose other places it is advertised.</p>
          <div className="mt-4 flex gap-2">
            {["Unpublished", "Published", "All"].map((item) => (
              <button key={item} onClick={() => setTab(item)} className={`h-[30px] rounded-[5px] px-3 text-[9px] ${tab === item ? "bg-[#4bad4b]" : "border border-[#15383d]"}`}>{item} 0</button>
            ))}
          </div>
          <Empty text="No unpublished jobs. Approved requisitions that are not published appear here." />
        </section>
      </div>
    );
  }

  export function CareerPortalPage() {
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <Header title="Career portal" />
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="text-[10px] leading-4 text-[#789096]">Your own career page on MISBA: a branded page with your open jobs. Applicants apply through MISBA&apos;s form and land in Applications.</p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {[
              ["Career page hosted by MISBA", "Off"],
              ["Your own careers website", "Off"],
              ["Help and documentation", "Open"],
            ].map(([title, status]) => (
              <div key={title} className="rounded-[5px] border border-[#15383d] bg-[#061d21] p-3">
                <div className="flex items-center"><p className="text-[10px] font-semibold">{title}</p><span className="ml-auto text-[8px] text-[#789096]">{status}</span></div>
                <p className="mt-2 text-[9px] text-[#789096]">Configure this option for your career page.</p>
              </div>
            ))}
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <Field label="Page address" value="/careers/" />
            <Field label="Tagline" />
            <Select label="Tone" options={["Professional"]} />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Main colour" value="#1F6FEB" />
              <Field label="Second colour" value="#0A2B31" />
            </div>
          </div>
          <button className="mt-5 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save and continue</button>
        </section>
      </div>
    );
  }

  export function ApplicationsPage() {
    const [tab, setTab] = useState("Any step");
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <Header title="Applications" />
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="text-[11px] font-semibold text-[#f1d46a]">Applications</p>
          <p className="mt-2 text-[9px] text-[#789096]">Every application to every job at your locations. Open one to work on it in the hiring pipeline.</p>
          <div className="mt-4 flex gap-3">
            <div className="flex h-[36px] flex-1 items-center rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[10px] text-[#789096]"><Search size={13} className="mr-2" />Search</div>
            <Select label="" options={["All jobs"]} />
            <button className="h-[36px] rounded-[5px] border border-[#15383d] px-3 text-[10px]">Filter</button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {["Any step", "Applied", "Screening", "Shortlisted", "Interviewed", "Selected", "Offer letter approval", "Offer sent", "Move to onboarding", "Hired", "Closed"].map((item) => (
              <button key={item} onClick={() => setTab(item)} className={`h-[30px] rounded-[5px] px-3 text-[9px] ${tab === item ? "bg-[#4bad4b]" : "border border-[#15383d]"}`}>{item}</button>
            ))}
          </div>
          <Empty text="No applications match." />
        </section>
      </div>
    );
  }

  export function CandidatePoolPage() {
    const [open, setOpen] = useState(false);
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <Header title="Candidate pool" action="New candidate" />
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="text-[11px] font-semibold text-[#f1d46a]">Candidate pool</p>
          <p className="mt-2 text-[9px] text-[#789096]">Everyone who ever applied or was added. Add people to an open job or move them from one job to another.</p>
          <div className="mt-4 flex gap-3">
            <div className="flex h-[36px] flex-1 items-center rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[10px] text-[#789096]"><Search size={13} className="mr-2" />Search</div>
            <button onClick={() => setOpen(true)} className="h-[36px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">+ New candidate</button>
          </div>
          <Empty text="No candidates yet." />
        </section>
        {open && (
          <Drawer title="New candidate" onClose={() => setOpen(false)}>
            <div className="mt-5 space-y-4">
              <Field label="Full name" />
              <Field label="Phone" />
              <Field label="Email" />
              <Select label="Source" options={["Other", "Referral", "Website"]} />
              <Select label="Portal" options={["Not known"]} />
              <Field label="CV" />
              <button className="h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Add a candidate</button>
            </div>
          </Drawer>
        )}
      </div>
    );
  }

  export function OfferApprovalPage() {
    const [tab, setTab] = useState("Waiting for approval");
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <Header title="Offer letter approval" />
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="text-[11px] font-semibold text-[#f1d46a]">Offer letter approval</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {["Waiting for me", "Waiting for approval", "Approved, not given yet", "Given to candidate", "All offers"].map((item) => (
              <button key={item} onClick={() => setTab(item)} className={`h-[30px] rounded-[5px] px-3 text-[9px] ${tab === item ? "bg-[#4bad4b]" : "border border-[#15383d]"}`}>{item} 0</button>
            ))}
          </div>
          <Empty text="No offer letters here." />
        </section>
      </div>
    );
  }

  export function OnboardingsPage() {
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <Header title="Onboardings" />
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="text-[11px] font-semibold text-[#f1d46a]">Waiting to start onboarding</p>
          <p className="mt-2 text-[9px] text-[#789096]">Candidates who accepted their offer. Open one to collect their personal details and make the employee.</p>
          <Empty text="Nobody is waiting." />
        </section>
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="text-[11px] font-semibold text-[#f1d46a]">Onboardings</p>
          <Empty text="No onboardings yet." />
        </section>
      </div>
    );
  }

  export function AppraisalCyclesPage() {
    const [open, setOpen] = useState(false);
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <Header title="Appraisal cycles" />
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="text-[10px] leading-4 text-[#789096]">
            Understand performance management. Why it matters, how the process works and what the bell curve is.
          </p>
        </section>
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <div className="flex items-center">
            <p className="text-[11px] font-semibold text-[#f1d46a]">Appraisal cycles</p>
            <button onClick={() => setOpen(true)} className="ml-auto h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">+ New appraisal cycle</button>
          </div>
          <p className="mt-2 text-[9px] text-[#789096]">
            Set goals from your KPIs, collect the person&apos;s, their manager&apos;s and colleagues&apos; reviews,
            calibrate, then close a bonus goes to that month&apos;s pay run.
          </p>
          <Empty text="No appraisal cycles yet." />
        </section>
        {open && (
          <Drawer title="New appraisal cycle" onClose={() => setOpen(false)}>
            <div className="mt-5 space-y-4">
              <Field label="Name" value="2026" />
              <Field label="From" value="01/01/2026" />
              <Field label="To" value="12/31/2026" />
              <label className="flex items-center gap-2 text-[10px]"><input type="checkbox" defaultChecked />People review themselves</label>
              <Field label="KPI share of the final score (%)" value="80" />
              <Select label="After the appraiser submits" options={["Back to the appraisee before calibration"]} />
              <Field label="Days the appraisee has to answer" value="7" />
              <Select label="Who settles a disagreement" options={["HR only"]} />
              <Select label="Manager comments on ratings" options={["Not required"]} />
              <label className="flex items-center gap-2 text-[10px]"><input type="checkbox" />Mid-year check-in for this cycle</label>
              <Select label="Distribution (top, middle, bottom)" options={["No bell curve"]} />
              <button className="h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">New appraisal cycle</button>
            </div>
          </Drawer>
        )}
      </div>
    );
  }

  function HRDummyPage({ section }: { section: string }) {
    const title = section
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <Header title={title} />
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="text-[11px] font-semibold text-[#f1d46a]">{title}</p>
          <p className="mt-2 text-[9px] leading-4 text-[#789096]">
            This page is ready for the HR and Payroll module. Add the final fields and actions here.
          </p>
          <Empty text={`No ${title.toLowerCase()} records yet.`} />
        </section>
      </div>
    );
  }

  export function HRSectionPage({ section }: { section: string }) {
    if (section === "overview") return <HROverviewPage />;
    if (section === "employees") return <EmployeesPage />;
    if (section === "documents-to-renew") return <DocumentsRenewPage />;
    if (section === "health-insurance") return <HealthInsurancePage />;
    if (section === "transport") return <TransportPage />;
    if (section === "leave-attendance") return <LeaveAttendancePage />;
    if (section === "leave-requests") return <LeaveAttendancePage section="Leave requests" />;
    if (section === "leave-calendar") return <LeaveAttendancePage section="Leave calendar" />;
    if (section === "attendance") return <LeaveAttendancePage section="Attendance" />;
    if (section === "rota") return <LeaveAttendancePage section="Rota" />;
    if (section === "overtime") return <LeaveAttendancePage section="Overtime" />;
    if (section === "holiday-calendar") return <LeaveAttendancePage section="Holiday calendar" />;
    if (section === "leave-policies") return <LeaveAttendancePage section="Leave policies" />;
    if (section === "work-schedules") return <LeaveAttendancePage section="Work schedules" />;
    if (section === "shifts") return <LeaveAttendancePage section="Shifts" />;
    if (section === "attendance-rules") return <LeaveAttendancePage section="Attendance rules" />;
    if (section === "job-requisitions") return <JobRequisitionsPage />;
    if (section === "new-job-requisition") return <NewJobRequisitionPage />;
    if (section === "job-postings") return <JobPostingsPage />;
    if (section === "career-portal") return <CareerPortalPage />;
    if (section === "applications") return <ApplicationsPage />;
    if (section === "candidate-pool") return <CandidatePoolPage />;
    if (section === "offer-letter-approval") return <OfferApprovalPage />;
    if (section === "onboardings") return <OnboardingsPage />;
    if (section === "appraisal-cycles") return <AppraisalCyclesPage />;
    return <HRDummyPage section={section} />;
  }
