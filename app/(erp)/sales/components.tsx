"use client";

import { useState } from "react";
import { FileText, Search, X } from "lucide-react";

export type SalesMode =
  | "home"
  | "quotations"
  | "proforma"
  | "orders"
  | "approvals"
  | "deliveries"
  | "schedule"
  | "delivery-slots"
  | "my-deliveries"
  | "invoices"
  | "customer-credits"
  | "exports"
  | "analytics";

type Config = {
  title: string;
  description?: string;
  columns?: string[];
  empty: string;
  addLabel?: string;
  metrics?: [string, string][];
};

const configs: Record<SalesMode, Config> = {
  home: {
    title: "Home",
    empty: "Nothing has happened in sales yet.",
    metrics: [
      ["Sales this month, before tax", "AED 0.00"],
      ["Quotations waiting", "0"],
      ["Orders to deliver", "0"],
      ["Overdue invoices", "0"],
    ],
  },
  quotations: {
    title: "Quotations",
    columns: ["NUMBER", "DATE", "CUSTOMER", "SELLING LOCATION", "LINES", "TOTAL", "STATUS"],
    empty: "No quotations yet.",
    addLabel: "New quotation",
    metrics: [
      ["Quotations waiting", "0"],
      ["No answer for 3 days", "0"],
      ["Drafts", "0"],
      ["Accepted - 30 days", "0"],
    ],
  },
  proforma: {
    title: "Proforma invoices",
    description: "Requests for payment before an order or before delivery. With your bank details.",
    columns: ["NUMBER", "DATE", "CUSTOMER", "SELLING LOCATION", "LINES", "TOTAL", "STATUS"],
    empty: "No proforma invoices yet.",
    addLabel: "New proforma invoice",
    metrics: [
      ["Quotations waiting", "0"],
      ["No answer for 3 days", "0"],
      ["Drafts", "0"],
      ["Accepted - 30 days", "0"],
    ],
  },
  orders: {
    title: "Sales orders",
    description: "Orders from your customers. An order over the customer's credit limit, or over your approval limits, waits for a manager.",
    columns: ["NUMBER", "DATE", "CUSTOMER", "SELLING LOCATION", "LINES", "TOTAL", "STATUS"],
    empty: "No sales orders yet.",
    addLabel: "New sales order",
    metrics: [
      ["Waiting approval", "0"],
      ["Orders to deliver", "0"],
      ["Delivered, not invoiced", "0"],
      ["Orders - 30 days", "0"],
    ],
  },
  approvals: {
    title: "Waiting for me",
    description: "Sales orders waiting for your decision.",
    columns: ["NUMBER", "CUSTOMER", "SELLING LOCATION", "APPROVAL STAGES", "SUBMITTED BY", "TOTAL"],
    empty: "Nothing is waiting for you.",
  },
  deliveries: {
    title: "Deliveries",
    description: "Goods leaving for customers. Stock goes out when a delivery is posted.",
    columns: ["NUMBER", "DELIVERY DATE", "CUSTOMER", "ORDER", "SELLING LOCATION", "STATUS"],
    empty: "No deliveries yet.",
  },
  schedule: {
    title: "Deliveries and installations",
    description: "Booked deliveries by day, with the driver or fitter.",
    columns: ["DELIVERY NOTE", "CUSTOMER", "TIME SLOT", "DRIVER OR FITTER", "STATUS"],
    empty: "No deliveries yet.",
  },
  "delivery-slots": {
    title: "Delivery slots",
    description: "Each dispatching location's delivery times: the days they run and how many deliveries each takes.",
    empty: "No delivery slots yet; deliveries take a typed time.",
    addLabel: "New slot",
  },
  "my-deliveries": {
    title: "My deliveries",
    description: "Deliveries and installations given to you by day.",
    empty: "Nothing given to you.",
  },
  invoices: {
    title: "Invoices",
    description: "Tax invoices and credit notes. A number is given when one is posted, so the series never has gaps.",
    columns: ["NUMBER", "DATE", "CUSTOMER", "TYPE", "TOTAL", "STATUS"],
    empty: "No invoices yet.",
    metrics: [
      ["Sales this month, before tax", "AED 0.00"],
      ["Invoiced this month", "0"],
      ["Invoices to post", "0"],
      ["Overdue invoices", "0"],
    ],
  },
  "customer-credits": {
    title: "Commercial credit notes",
    columns: ["NUMBER", "DATE", "CUSTOMER", "WHAT IT IS FOR", "AMOUNT", "STATUS"],
    empty: "No commercial credit notes yet.",
    addLabel: "New commercial credit note",
  },
  exports: {
    title: "Exports",
    description: "Zero-rated invoices to customers abroad. The zero rate holds only with proof the goods left the country.",
    columns: ["INVOICE", "CUSTOMER", "DATE", "TOTAL", "PROOF DUE BY", "PROOF OF EXPORT"],
    empty: "No exports here.",
  },
  analytics: {
    title: "Analytics",
    empty: "Nothing in this period.",
  },
};

function Field({ label, value = "", type = "text" }: { label: string; value?: string; type?: string }) {
  return (
    <label className="block text-[10px] text-[#dce5e6]">
      {label}
      <input
        type={type}
        defaultValue={value}
        className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[11px] outline-none focus:border-[#47a0af]"
      />
    </label>
  );
}

function Drawer({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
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

function SalesDrawer({ mode, onClose }: { mode: SalesMode; onClose: () => void }) {
  const title =
    mode === "quotations"
      ? "New quotation"
      : mode === "proforma"
        ? "New proforma invoice"
        : mode === "orders"
          ? "New sales order"
          : mode === "customer-credits"
            ? "New commercial credit note"
            : mode === "delivery-slots"
              ? "New slot"
              : "Create";

  return (
    <Drawer title={title} onClose={onClose}>
      <div className="mt-5 space-y-4">
        <label className="block text-[10px]">
          Customer
          <span className="mt-2 flex h-[36px] items-center rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">
            <Search size={13} className="mr-2" />Search
          </span>
        </label>
        <label className="block text-[10px]">
          Selling location
          <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">
            <option>Main Store</option>
          </select>
        </label>
        {mode === "orders" && (
          <>
            <Field label="Delivery wanted by" type="date" />
            <label className="block text-[10px]">
              Sales channel
              <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">
                <option>Business customers</option>
              </select>
            </label>
          </>
        )}
        {mode === "proforma" && (
          <>
            <label className="block text-[10px]">
              Sales channel
              <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">
                <option>Business customers</option>
              </select>
            </label>
            <Field label="Valid until" type="date" />
          </>
        )}
        {mode === "customer-credits" && (
          <>
            <label className="block text-[10px]">
              What it is for
              <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">
                <option>Promotion support</option>
                <option>Price protection</option>
              </select>
            </label>
            <Field label="Set against invoice" />
            <Field label="Date" type="date" />
            <Field label="Amount" />
            <Field label="Description" />
          </>
        )}
        {mode === "delivery-slots" && (
          <>
            <label className="block text-[10px]">
              Dispatching location
              <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">
                <option>Main Store</option>
              </select>
            </label>
            <Field label="Name" />
            <Field label="Starts" type="time" />
            <Field label="Ends" type="time" />
            <Field label="Deliveries in a slot" type="number" value="1" />
          </>
        )}
        <button onClick={onClose} className="h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">
          Create
        </button>
      </div>
    </Drawer>
  );
}

function PageHeader({ config }: { config: Config }) {
  return (
    <div>
      <p className="text-[9px] font-semibold uppercase text-[#91a5aa]">Sales</p>
      <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">{config.title}</h1>
      {config.description && (
        <p className="mt-2 max-w-[1100px] text-[10px] leading-4 text-[#789096]">{config.description}</p>
      )}
    </div>
  );
}

function Metrics({ metrics }: { metrics: [string, string][] }) {
  return (
    <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {metrics.map(([label, value]) => (
        <section key={label} className="rounded-[7px] border border-[#15383d] bg-[#08252a] px-4 py-3">
          <p className="text-[10px] text-[#789096]">{label}</p>
          <p className="mt-1 text-[16px] font-semibold">{value}</p>
        </section>
      ))}
    </div>
  );
}

function DataTable({ config }: { config: Config }) {
  return (
    <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
      {config.columns && (
        <div
          className="grid border-b border-[#15383d] px-4 py-3 text-[9px] font-semibold text-[#789096]"
          style={{ gridTemplateColumns: `repeat(${config.columns.length}, minmax(0, 1fr))` }}
        >
          {config.columns.map((column) => <span key={column}>{column}</span>)}
        </div>
      )}
      <div className="grid min-h-[145px] place-items-center text-center">
        <p className="text-[10px] text-[#789096]">{config.empty}</p>
      </div>
    </section>
  );
}

export function SalesPage({ mode }: { mode: SalesMode }) {
  const [drawer, setDrawer] = useState(false);
  const config = configs[mode];
  const hasDrawer = Boolean(config.addLabel);

  if (mode === "analytics") {
    const dashboards = [
      ["Sales dashboard", "Sales, quotations, orders, backlog, deliveries on time."],
      ["Customer performance", "Who buys, how much, top customers and credit."],
      ["Product performance", "Sales by item, quantity and margin."],
      ["Salesperson performance", "Quotations, win rate, orders."],
      ["Quotation funnel", "Quotations, win rate, average order."],
      ["Fulfillment", "Orders to deliver, delivery on time."],
      ["Credit and collections", "Invoices overdue and collections."],
      ["Discounts and pricing", "Discount given, types and prices."],
      ["Cases and targets", "Open cases and targets."],
    ];
    const reports = [
      ["Sales register", "Every invoice posted."],
      ["Sales by customer", "Invoices, value and share."],
      ["Sales by item", "Quantity and value."],
      ["Salesperson performance", "Quotations, orders and sales."],
      ["Quotations", "Every quotation."],
      ["Order backlog", "Orders with goods still to deliver."],
      ["Deliveries against promised day", "Every delivery."],
      ["Credit notes", "Every credit note."],
    ];
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <PageHeader config={config} />
        <h2 className="mt-6 text-[11px] font-semibold text-[#f1d46a]">Dashboards</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {dashboards.map(([title, description]) => (
            <button key={title} className="min-h-[80px] rounded-[6px] border border-[#15383d] bg-[#08252a] p-4 text-left">
              <p className="flex items-center gap-2 text-[10px] font-semibold"><FileText size={14}/>{title}</p>
              <p className="mt-2 text-[9px] leading-4 text-[#789096]">{description}</p>
            </button>
          ))}
        </div>
        <h2 className="mt-6 text-[11px] font-semibold text-[#f1d46a]">Reports</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {reports.map(([title, description]) => (
            <button key={title} className="min-h-[80px] rounded-[6px] border border-[#15383d] bg-[#08252a] p-4 text-left">
              <p className="flex items-center gap-2 text-[10px] font-semibold"><FileText size={14}/>{title}</p>
              <p className="mt-2 text-[9px] leading-4 text-[#789096]">{description}</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <div className="flex items-start">
        <PageHeader config={config} />
        {hasDrawer && (
          <button
            onClick={() => setDrawer(true)}
            className="ml-auto h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold"
          >
            + {config.addLabel}
          </button>
        )}
      </div>
      {config.metrics && <Metrics metrics={config.metrics} />}
      {mode === "home" && (
        <div className="mt-5 grid gap-3 xl:grid-cols-[1fr_1fr_1fr]">
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[11px] font-semibold text-[#f1d46a]">Latest order</p>
            <p className="mt-4 text-[10px] text-[#789096]">Nothing yet</p>
            <div className="mt-5 flex gap-2">
              <button className="h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">New order</button>
              <button className="h-[34px] rounded-[5px] border border-[#15383d] px-4 text-[10px]">New quotation</button>
            </div>
          </section>
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[11px] font-semibold text-[#f1d46a]">Open work</p>
            <p className="mt-4 text-[10px] text-[#789096]">Nothing has happened in sales yet.</p>
          </section>
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[11px] font-semibold text-[#f1d46a]">Next steps</p>
            <p className="mt-4 text-[10px] text-[#789096]">Nothing is waiting for you.</p>
          </section>
        </div>
      )}
      {mode === "orders" && (
        <div className="mt-5 grid gap-3 xl:grid-cols-[1fr_1fr_1fr]">
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[11px] font-semibold text-[#f1d46a]">Latest order</p>
            <p className="mt-4 text-[10px] text-[#789096]">Nothing yet</p>
          </section>
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <p className="text-[11px] font-semibold text-[#f1d46a]">Next steps</p>
            <p className="mt-4 text-[10px] text-[#789096]">Nothing is waiting for you.</p>
          </section>
        </div>
      )}
      {mode === "quotations" && (
        <div className="mt-5 flex gap-3">
          <select className="h-[36px] rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[10px]"><option>All statuses</option></select>
          <button className="h-[36px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Search</button>
        </div>
      )}
      {mode === "schedule" && (
        <div className="mt-5 flex items-center gap-3">
          <label className="text-[10px]">Delivery day<input type="date" defaultValue="2026-12-25" className="ml-2 h-[36px] rounded-[5px] border border-[#15383d] bg-[#061d21] px-3" /></label>
          <button className="h-[36px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Show</button>
        </div>
      )}
      {mode === "exports" && (
        <div className="mt-5 flex gap-2">
          <button className="h-[30px] rounded-full bg-[#dce5e6] px-3 text-[10px] text-[#10242a]">Waiting for proof</button>
          <button className="h-[30px] rounded-full border border-[#15383d] px-3 text-[10px]">All exports</button>
        </div>
      )}
      <DataTable config={config} />
      {drawer && <SalesDrawer mode={mode} onClose={() => setDrawer(false)} />}
    </div>
  );
}
