"use client";

import { useState } from "react";
import Link from "next/link";
import { FileText, Search, X } from "lucide-react";

export type PurchasingMode =
  | "orders"
  | "requisitions"
  | "rfqs"
  | "approvals"
  | "replenish"
  | "reorder"
  | "shipments"
  | "receipts"
  | "invoices"
  | "returns"
  | "debit-notes"
  | "credit-notes"
  | "rebates"
  | "claims"
  | "suppliers"
  | "costing"
  | "finance"
  | "reconcile"
  | "analytics";

type Config = {
  title: string;
  description?: string;
  columns?: string[];
  empty: string;
  addLabel?: string;
};

const configs: Record<PurchasingMode, Config> = {
  orders: {
    title: "Purchase orders",
    description: "Order from your suppliers. Orders that reach your approval limits wait for approval before they go to the supplier.",
    columns: ["NUMBER", "DATE", "SUPPLIER", "DELIVER TO", "LINES", "TOTAL", "STATUS"],
    empty: "No purchase orders yet.",
    addLabel: "New purchase order",
  },
  requisitions: {
    title: "Requisitions",
    columns: ["NUMBER", "NEED AT", "ASKED BY", "LINES", "ESTIMATE", "STATUS"],
    empty: "No requisitions yet.",
    addLabel: "New request",
  },
  rfqs: {
    title: "Quotation requests",
    columns: ["NUMBER", "DELIVER TO", "REPLY BY", "LINES", "SUPPLIERS", "STATUS"],
    empty: "No quotation requests yet.",
    addLabel: "New quotation request",
  },
  approvals: {
    title: "Waiting for me",
    description: "Purchase orders waiting for your decision.",
    columns: ["NUMBER", "SUPPLIER", "DELIVER TO", "APPROVAL STAGES", "SUBMITTED BY", "TOTAL"],
    empty: "Nothing is waiting for you.",
  },
  replenish: {
    title: "Replenishment plan",
    description: "What to order for this location, from which supplier and how much, worked out from how fast each item sells, how long it takes to arrive, what is on hand and on order, and the lift in sales an occasion brought in earlier years.",
    empty: "Nothing needs ordering at this location now.",
  },
  reorder: {
    title: "Reorder",
    description: "Items at or below their reorder level, less what is already on order. Choose a supplier to turn them into a draft order.",
    empty: "Nothing needs reordering.",
  },
  shipments: {
    title: "Shipments",
    columns: ["NUMBER", "HOW IT TRAVELS", "CONTAINER", "ARRIVES", "ORDERS ON BOARD", "STATUS"],
    empty: "No shipments yet.",
    addLabel: "New shipment",
  },
  receipts: {
    title: "Goods receipts",
    description: "Goods that arrived against your orders. Posting a receipt adds the stock.",
    columns: ["NUMBER", "DATE", "SUPPLIER", "PURCHASE ORDERS", "LOCATION", "DELIVERY NOTE NUMBER", "STATUS"],
    empty: "No receipts yet.",
  },
  invoices: {
    title: "Supplier invoices",
    description: "Supplier invoices checked against what you ordered and received.",
    columns: ["NUMBER", "DATE", "SUPPLIER", "PURCHASE ORDERS", "LOCATION", "SUPPLIER'S INVOICE NUMBER", "TOTAL", "STATUS"],
    empty: "No supplier invoices yet.",
  },
  returns: {
    title: "Returns to suppliers",
    description: "Goods sent back to suppliers. Posting a return takes the stock out.",
    columns: ["NUMBER", "DATE", "SUPPLIER", "PURCHASE ORDERS", "LOCATION", "REASON", "STATUS"],
    empty: "No returns yet.",
  },
  "debit-notes": {
    title: "Supplier debit notes",
    columns: ["NUMBER", "DATE", "SUPPLIER", "SUPPLIER INVOICE", "TOTAL", "STATUS"],
    empty: "No supplier debit notes yet.",
  },
  "credit-notes": {
    title: "Supplier credit notes",
    columns: ["NUMBER", "DATE", "SUPPLIER", "WHAT IT IS FOR", "WHO WROTE IT", "TOTAL", "STATUS"],
    empty: "No supplier credit notes yet.",
    addLabel: "New supplier credit note",
  },
  rebates: {
    title: "Supplier rebates",
    description: "A rebate is a supplier gives on what you buy from them in a period: fixed parts (incentive, marketing promotion and slabs).",
    columns: ["NUMBER", "SUPPLIER", "PERIOD", "BOUGHT SO FAR", "EARNED SO FAR", "STATUS"],
    empty: "No supplier rebates yet.",
  },
  claims: {
    title: "Supplier claims",
    columns: ["NUMBER", "SUPPLIER", "WHAT WENT WRONG", "AMOUNT CLAIMED", "STATUS"],
    empty: "No claims yet.",
    addLabel: "New claim",
  },
  suppliers: {
    title: "Suppliers",
    description: "The companies you buy from, with their payment terms, currency and prices.",
    columns: ["NAME", "CODE", "PHONE", "CURRENCY", "PURCHASE ORDERS", "STATUS"],
    empty: "No suppliers yet. Add your first supplier.",
    addLabel: "Add supplier",
  },
  costing: {
    title: "Costing - bills of materials",
    columns: ["NUMBER", "ITEM MADE", "PARTS", "COST PER ITEM", "STATUS"],
    empty: "No bills of materials yet.",
    addLabel: "New bill of materials",
  },
  finance: {
    title: "Trade finance",
    columns: ["NUMBER", "SUPPLIER", "AMOUNT", "USED", "EXPIRES", "STATUS"],
    empty: "No letters of credit yet.",
    addLabel: "New letter of credit",
  },
  reconcile: {
    title: "Supplier statement checks",
    columns: ["SUPPLIER", "STATEMENT DATE", "THEIR CLOSING BALANCE", "STATUS"],
    empty: "No statement checks yet.",
    addLabel: "Check a statement",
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

function Drawer({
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

function PurchasingDrawer({ mode, onClose }: { mode: PurchasingMode; onClose: () => void }) {
  const title =
    mode === "orders"
      ? "New purchase order"
      : mode === "requisitions"
        ? "New request"
        : mode === "rfqs"
          ? "New quotation request"
          : mode === "shipments"
            ? "New shipment"
            : mode === "suppliers"
              ? "Add supplier"
              : mode === "claims"
                ? "New claim"
                : mode === "costing"
                  ? "New bill of materials"
                  : mode === "finance"
                    ? "New letter of credit"
                    : mode === "reconcile"
                      ? "Check a statement"
                      : mode === "credit-notes"
                        ? "New supplier credit note"
                        : "Create";

  return (
    <Drawer title={title} onClose={onClose}>
      <div className="mt-5 space-y-4">
        {mode === "orders" && (
          <>
            <label className="block text-[10px]">Supplier<div className="mt-2 flex h-[36px] items-center rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><Search size={13} className="mr-2"/>Search</div></label>
            <label className="block text-[10px]">Deliver to<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Main Store</option></select></label>
            <button className="text-[10px] text-[#dce5e6]">› More details</button>
          </>
        )}
        {mode === "requisitions" && (
          <>
            <label className="block text-[10px]">Needed at<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Main Store</option></select></label>
            <Field label="Needed by" type="date" />
            <Field label="Why it is needed" />
          </>
        )}
        {mode === "rfqs" && (
          <>
            <label className="block text-[10px]">Deliver to<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Main Store</option></select></label>
            <Field label="Reply by" type="date" />
            <Field label="Note" />
          </>
        )}
        {mode === "shipments" && (
          <>
            <label className="block text-[10px]">How it travels<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Sea</option><option>Air</option><option>Road</option></select></label>
            <Field label="Forwarder" />
            <Field label="Bill of lading or air waybill" />
            <Field label="From (port)" />
            <Field label="To (port)" />
            <Field label="Leaves" type="date" />
            <Field label="Arrives" type="date" />
            <Field label="Customs declaration" />
            <label className="block text-[10px]">Spread-charges by<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Value</option><option>Quantity</option></select></label>
            <Field label="Note" />
          </>
        )}
        {mode === "suppliers" && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Name" />
              <Field label="Name (Arabic)" />
              <Field label="Phone" />
              <Field label="Email" />
            </div>
            <button className="text-[10px] text-[#dce5e6]">› More details</button>
          </>
        )}
        {mode === "claims" && (
          <>
            <label className="block text-[10px]">What went wrong<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Damaged goods</option><option>Wrong goods</option><option>Short delivery</option></select></label>
            <label className="block text-[10px]">Supplier<div className="mt-2 flex h-[36px] items-center rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><Search size={13} className="mr-2"/>Search</div></label>
            <Field label="Amount claimed" />
            <Field label="What happened" />
          </>
        )}
        {mode === "costing" && (
          <>
            <label className="block text-[10px]">Item made<div className="mt-2 flex h-[36px] items-center rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><Search size={13} className="mr-2"/>Search</div></label>
            <Field label="One batch makes" value="1" type="number" />
            <Field label="Labour (AED)" value="0" type="number" />
            <Field label="Other costs (AED)" value="0" type="number" />
            <Field label="Note" />
          </>
        )}
        {mode === "finance" && (
          <>
            <label className="block text-[10px]">Supplier<div className="mt-2 flex h-[36px] items-center rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><Search size={13} className="mr-2"/>Search</div></label>
            <label className="block text-[10px]">Bank<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Main bank account (AED)</option></select></label>
            <Field label="Amount" />
            <Field label="Margin %" value="0" type="number" />
            <Field label="Tolerance %" value="0" type="number" />
            <Field label="Latest shipment date" type="date" />
            <Field label="Expires" type="date" />
            <Field label="Documents the bank asks for" />
          </>
        )}
        {mode === "reconcile" && (
          <>
            <label className="block text-[10px]">Supplier<div className="mt-2 flex h-[36px] items-center rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><Search size={13} className="mr-2"/>Search</div></label>
            <Field label="Statement date" type="date" />
            <Field label="Currency" value="AED" />
            <Field label="Their closing balance" />
          </>
        )}
        {mode === "credit-notes" && (
          <>
            <label className="block text-[10px]">What it is for<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Price protection</option><option>Overpayment</option></select></label>
            <label className="block text-[10px]">Who wrote it<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>The supplier (we)</option></select></label>
            <Field label="Supplier" />
            <Field label="Amount before tax" />
            <Field label="Description" />
          </>
        )}
        <button onClick={onClose} className="h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">
          Create
        </button>
      </div>
    </Drawer>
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

function PageHeader({ config }: { config: Config }) {
  return (
    <div>
      <p className="text-[9px] font-semibold uppercase text-[#91a5aa]">Purchasing</p>
      <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">{config.title}</h1>
      {config.description && (
        <p className="mt-2 max-w-[1100px] text-[10px] leading-4 text-[#789096]">{config.description}</p>
      )}
    </div>
  );
}

export function PurchasingPage({ mode }: { mode: PurchasingMode }) {
  const [drawer, setDrawer] = useState(false);
  const config = configs[mode];
  const hasDrawer = Boolean(config.addLabel);

  if (mode === "analytics") {
    const dashboards = [
      ["Purchasing dashboard", "Purchases, orders, lead time, fill rate, landed costs."],
      ["Spend analysis", "What was bought, spend by day, supplier, category and item."],
      ["Supplier performance", "On-time, lead time, fill rate, returns and invoice differences."],
      ["Cost trends", "How the landed cost of each item moved."],
      ["Order pipeline", "Open orders by status."],
      ["Landed costs", "Freight, duty, insurance and other charges."],
      ["Payables timing", "When we owe suppliers."],
    ];
    const reports = [
      ["Supplier performance", "Spend, orders, lead time, fill rate."],
      ["Purchases by item", "Quantity, value and average price."],
      ["Purchases by category", "Purchases by category."],
      ["Purchase orders", "Every order placed."],
      ["Open and late orders", "Orders with goods still to come."],
      ["Received, not invoiced", "Goods received but supplier invoice not posted."],
      ["Cost history", "First and latest landed cost."],
      ["Landed costs", "Freight, duty, insurance and other charges."],
      ["Returns to suppliers", "Every return."],
      ["Supplier invoice register", "Every supplier invoice."],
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

  if (mode === "rebates") {
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <div className="flex items-start">
          <PageHeader config={config} />
          <Link href="/purchasing/rebates/new" className="ml-auto h-[34px] rounded-[5px] bg-[#4bad4b] px-4 py-2 text-[10px] font-semibold">+ New supplier rebate</Link>
        </div>
        <div className="mt-5 flex items-center">
          <label className="text-[10px]">Rebate report (CSV)<input className="ml-2 h-[30px] rounded-[5px] border border-[#15383d] bg-[#061d21] px-3" /></label>
        </div>
        <DataTable config={config} />
      </div>
    );
  }

  if (mode === "finance") {
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <div className="flex items-start">
          <PageHeader config={config} />
          <button onClick={() => setDrawer(true)} className="ml-auto h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">+ {config.addLabel}</button>
        </div>
        <div className="mt-5 flex gap-2">
          <button className="h-[30px] rounded-full bg-[#dce5e6] px-3 text-[10px] text-[#10242a]">Letters of credit</button>
          <button className="h-[30px] rounded-full border border-[#15383d] px-3 text-[10px]">Import loans</button>
        </div>
        <DataTable config={config} />
        {drawer && <PurchasingDrawer mode={mode} onClose={() => setDrawer(false)} />}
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
      {mode === "orders" && (
        <div className="mt-5 flex gap-3">
          <select className="h-[36px] rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[10px]"><option>All statuses</option></select>
          <button className="h-[36px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Search</button>
        </div>
      )}
      {mode === "suppliers" && (
        <div className="mt-5 flex h-[42px] items-center rounded-[7px] border border-[#15383d] bg-[#08252a] px-3">
          <Search size={14} className="text-[#789096]" />
          <span className="ml-2 text-[10px] text-[#789096]">Search</span>
          <button className="ml-auto h-[30px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Search</button>
        </div>
      )}
      <DataTable config={config} />
      {drawer && <PurchasingDrawer mode={mode} onClose={() => setDrawer(false)} />}
    </div>
  );
}
