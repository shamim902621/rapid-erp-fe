"use client";

import { useState } from "react";
import {
  Boxes,
  FileText,
  Search,
  X,
} from "lucide-react";

export type InventoryMode =
  | "stock"
  | "moves"
  | "lots"
  | "holds"
  | "valuations"
  | "adjustments"
  | "transfers"
  | "counts"
  | "issues"
  | "assembly"
  | "reorder"
  | "alerts"
  | "transfer-ideas"
  | "markdown"
  | "range-planner"
  | "analytics";

type Config = {
  title: string;
  description?: string;
  columns?: string[];
  empty?: string;
  addLabel?: string;
};

const configs: Record<InventoryMode, Config> = {
  stock: {
    title: "Stock on hand",
    columns: ["ITEM", "SKU", "STOCK ON HAND", "LASTS", "AVERAGE COST", "VALUE"],
    empty: "No stocked items yet. Add products first.",
  },
  moves: {
    title: "Stock history",
    columns: ["DATE", "ITEM", "LOCATION", "TYPE", "QUANTITY", "VALUE"],
    empty: "No stock movements yet.",
  },
  lots: {
    title: "Serials and batches",
    columns: ["BATCH OR SERIAL", "ITEM", "LOCATION", "QUANTITY", "EXPIRY DATE"],
    empty: "No serial numbers or batches in stock match.",
  },
  holds: {
    title: "Held for customers",
    addLabel: "Hold stock",
    columns: ["NUMBER", "ITEM", "LOCATION", "QUANTITY", "FOR", "HELD UNTIL", "STATUS"],
    empty: "Nothing is held for customers.",
  },
  valuations: {
    title: "Stock valuations",
    addLabel: "Save today's value",
    columns: ["AT THE END OF", "SAVED", "STOCK VALUE", "IN THE BOOKS", "DIFFERENCE"],
    empty: "No valuations yet.",
  },
  adjustments: {
    title: "Adjustments",
    description: "Record opening stock, damage, expiry, theft or corrections. Every change is kept in the stock history.",
    addLabel: "New adjustment",
    columns: ["NUMBER", "DATE", "LOCATION", "REASON", "LINES", "STATUS"],
    empty: "Nothing here yet.",
  },
  transfers: {
    title: "Transfers",
    description: "Move stock between your stores and warehouses. Send it from one place, receive it at the other.",
    addLabel: "New transfer",
    columns: ["NUMBER", "DATE", "FROM AND TO", "LINES", "STATUS"],
    empty: "Nothing here yet.",
  },
  counts: {
    title: "Stock counts",
    description: "Count what is on the shelves, on a phone or a scanner. The system records the differences.",
    addLabel: "New count",
    columns: ["NUMBER", "DATE", "LOCATION", "LINES", "STATUS"],
    empty: "Nothing here yet.",
  },
  issues: {
    title: "Used in the business",
    description: "Stock you use yourself rather than sell: samples for customers, staff use, display fittings, demonstrations, donations.",
    addLabel: "New issue",
    columns: ["NUMBER", "DATE", "LOCATION", "REASON", "LINES", "STATUS"],
    empty: "Nothing here yet.",
  },
  assembly: {
    title: "Assembly jobs",
    description: "First set up a bill of materials (Purchasing > Costing).",
    columns: ["NUMBER", "ITEM MADE", "AT", "BATCHES", "MADE", "STATUS"],
    empty: "No assembly jobs yet.",
  },
  reorder: {
    title: "Reorder",
    description: "Items at or below their minimum. The quantity to order fills them back to their maximum.",
    columns: ["ITEM", "LOCATION", "STOCK ON HAND", "MINIMUM", "MAXIMUM", "TO ORDER"],
    empty: "Nothing needs reordering.",
  },
  alerts: {
    title: "Stock alerts",
    description: "Items that keep running out where they sell, and stock that keeps disappearing in counts and write-offs.",
  },
  "transfer-ideas": {
    title: "Transfer ideas",
    empty: "You need two locations to move stock between.",
  },
  markdown: {
    title: "Markdown ideas",
    description: "Slow stock (nothing sold for 30 days) gets a 15% idea, dead stock (180 days) 30%, and batches that will not sell before they expire 25%.",
    empty: "Nothing to markdown. No stock is slow or dead.",
  },
  "range-planner": {
    title: "Range planner",
    description: "Which items to open a new store with, and what an existing store is missing, from what sells across your own locations in the last 90 days.",
  },
  analytics: {
    title: "Analytics",
  },
};

function Drawer({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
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

function InventoryDrawer({ mode, onClose }: { mode: InventoryMode; onClose: () => void }) {
  const title =
    mode === "adjustments"
      ? "New adjustment"
      : mode === "transfers"
        ? "New transfer"
        : mode === "counts"
          ? "New count"
          : mode === "issues"
            ? "New issue"
            : mode === "holds"
              ? "Hold stock"
              : "Create";

  return (
    <Drawer title={title} onClose={onClose}>
      <div className="mt-5 space-y-4">
        <label className="block text-[10px]">
          Location
          <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">
            <option>Main Store</option>
          </select>
        </label>
        {mode === "adjustments" && (
          <>
            <label className="block text-[10px]">
              Reason
              <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">
                <option>Correction</option>
                <option>Damage</option>
                <option>Expiry</option>
                <option>Theft</option>
              </select>
            </label>
            <Field label="Note" />
          </>
        )}
        {mode === "transfers" && (
          <>
            <label className="block text-[10px]">
              To
              <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">
                <option>Choose a location</option>
              </select>
            </label>
            <Field label="Note" />
          </>
        )}
        {mode === "counts" && (
          <>
            <label className="flex items-center gap-2 text-[10px]">
              <input type="checkbox" /> Blind count
            </label>
            <label className="flex items-center gap-2 text-[10px]">
              <input type="checkbox" /> Set items not counted to zero
            </label>
            <Field label="Note" />
          </>
        )}
        {mode === "issues" && (
          <>
            <label className="block text-[10px]">
              Used for
              <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">
                <option>Samples for customers</option>
                <option>Staff use</option>
                <option>Display fittings</option>
                <option>Demonstration</option>
                <option>Donation</option>
              </select>
            </label>
            <label className="block text-[10px]">
              Given to
              <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">
                <option>Nobody in particular</option>
                <option>akash kumar</option>
                <option>Shankar</option>
              </select>
            </label>
            <label className="block text-[10px]">
              Book to
              <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">
                <option>Stock used in the business (standard)</option>
                <option>5100 - Cost of goods sold</option>
                <option>5200 - Inventory gains and losses</option>
                <option>5300 - Purchases not kept in stock</option>
              </select>
            </label>
            <label className="block text-[10px]">
              Tax on (if deemed supply)
              <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">
                <option>No tax</option>
                <option>SR - 5%</option>
              </select>
            </label>
            <Field label="Note" />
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
        <div>
          <Boxes size={24} className="mx-auto text-[#789096]" />
          <p className="mt-3 text-[10px] text-[#789096]">{config.empty}</p>
        </div>
      </div>
    </section>
  );
}

export function InventoryPage({ mode }: { mode: InventoryMode }) {
  const [drawer, setDrawer] = useState(false);
  const config = configs[mode];
  const hasDrawer = ["holds", "adjustments", "transfers", "counts", "issues"].includes(mode);

  if (mode === "alerts") {
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <PageHeader config={config} />
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <h2 className="text-[11px] font-semibold text-[#f1d46a]">Keeps running out</h2>
          <p className="mt-4 text-[10px] text-[#789096]">No item ran out three times or more in the last 30 days.</p>
        </section>
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <h2 className="text-[11px] font-semibold text-[#f1d46a]">Where stock keeps disappearing</h2>
          <p className="mt-4 text-[10px] text-[#789096]">No repeated losses in the last 30 days.</p>
        </section>
      </div>
    );
  }

  if (mode === "analytics") {
    const dashboards = [
      ["Inventory dashboard", "Stock value, turnover, days of inventory, dead and ageing stock."],
      ["Stock health", "Stock value by location, age and category."],
      ["Turnover and cover", "How fast stock sells."],
      ["Replenishment", "Items sold out, below minimum or running out."],
      ["ABC and XYZ", "Items by value and steady weekly demand."],
      ["Shrinkage and counts", "Stock lost or found by reason and location."],
      ["Expiry", "Value of batches already expired or expiring in 30/60/90 days."],
      ["Transfers", "Stock sent and received between locations."],
      ["Slow and dead stock", "Stock not sold for 30 or 180 days."],
      ["Batches at risk", "Batches that will not sell before expiry."],
    ];
    const reports = [
      ["Stock on hand", "Every item at every location with quantity, average cost, value."],
      ["Stock valuation", "Stock value by location and category."],
      ["Stock ageing", "Days since stock last came in."],
      ["Dead stock", "Items with stock and no sale for 90 days."],
      ["Days of cover", "Items that run out in 14 days or less."],
      ["Reorder suggestions", "Items at or below minimum."],
      ["ABC analysis", "Items by their share of cost of sales."],
      ["Movement summary", "Received, sold, transferred and adjusted per item."],
      ["Batches by expiry", "Batches in stock by expiry date."],
      ["Count accuracy", "Each count, lines with a difference."],
      ["Transfers in transit", "Transfers sent and not yet received."],
      ["Stock lost or found", "Every adjustment, by reason."],
    ];
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <PageHeader config={config} />
        <h2 className="mt-6 text-[11px] font-semibold text-[#f1d46a]">Dashboards</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {dashboards.map(([title, description]) => (
            <button key={title} className="min-h-[78px] rounded-[6px] border border-[#15383d] bg-[#08252a] p-4 text-left">
              <p className="flex items-center gap-2 text-[10px] font-semibold"><FileText size={14}/>{title}</p>
              <p className="mt-2 text-[9px] leading-4 text-[#789096]">{description}</p>
            </button>
          ))}
        </div>
        <h2 className="mt-6 text-[11px] font-semibold text-[#f1d46a]">Reports</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {reports.map(([title, description]) => (
            <button key={title} className="min-h-[78px] rounded-[6px] border border-[#15383d] bg-[#08252a] p-4 text-left">
              <p className="flex items-center gap-2 text-[10px] font-semibold"><FileText size={14}/>{title}</p>
              <p className="mt-2 text-[9px] leading-4 text-[#789096]">{description}</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (mode === "markdown") {
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <PageHeader config={config} />
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <p className="text-center text-[10px] text-[#789096]">Nothing to markdown. No stock is slow or dead.</p>
        </section>
      </div>
    );
  }

  if (mode === "range-planner") {
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <PageHeader config={config} />
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <h2 className="text-[11px] font-semibold text-[#f1d46a]">Core range for a new store</h2>
          <p className="mt-8 text-center text-[10px] text-[#789096]">Not enough sales yet. No item has sold 10 units in the last 90 days.</p>
        </section>
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <h2 className="text-[11px] font-semibold text-[#f1d46a]">Where the stock money sits</h2>
          <p className="mt-8 text-center text-[10px] text-[#789096]">No stock or no sales in the last 90 days to compare.</p>
        </section>
      </div>
    );
  }

  if (mode === "transfer-ideas") {
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <PageHeader config={config} />
        <p className="mt-8 text-center text-[10px] text-[#789096]">You need two locations to move stock between.</p>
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
      {mode === "stock" && (
        <div className="mt-5 flex h-[42px] items-center rounded-[7px] border border-[#15383d] bg-[#08252a] px-3">
          <Search size={14} className="text-[#789096]" />
          <span className="ml-2 text-[10px] text-[#789096]">Search by name, SKU or barcode</span>
          <select className="ml-auto h-[30px] rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[10px]">
            <option>All locations</option>
          </select>
          <label className="ml-3 flex items-center gap-2 text-[10px]"><input type="checkbox"/>In stock only</label>
          <button className="ml-3 h-[30px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Search</button>
        </div>
      )}
      {mode === "moves" && (
        <div className="mt-5 flex gap-3">
          <select className="h-[36px] rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[10px]"><option>All locations</option></select>
          <select className="h-[36px] rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[10px]"><option>All types</option></select>
          <button className="h-[36px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Search</button>
        </div>
      )}
      {mode === "lots" && (
        <div className="mt-5 flex items-center gap-3">
          <input placeholder="Serial, MEI or batch" className="h-[36px] w-[280px] rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[10px]" />
          <button className="h-[36px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Search</button>
        </div>
      )}
      {mode === "holds" && (
        <div className="mt-5 flex gap-2">
          <button className="h-[30px] rounded-full bg-[#dce5e6] px-3 text-[10px] text-[#10242a]">Held now</button>
          <button className="h-[30px] rounded-full border border-[#15383d] px-3 text-[10px]">Ended</button>
        </div>
      )}
      {mode === "valuations" && (
        <button className="mt-5 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save today&apos;s value</button>
      )}
      <DataTable config={config} />
      {drawer && <InventoryDrawer mode={mode} onClose={() => setDrawer(false)} />}
    </div>
  );
}

function PageHeader({ config }: { config: Config }) {
  return (
    <div>
      <p className="text-[9px] font-semibold uppercase text-[#91a5aa]">Inventory</p>
      <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">{config.title}</h1>
      {config.description && (
        <p className="mt-2 max-w-[1100px] text-[10px] leading-4 text-[#789096]">{config.description}</p>
      )}
    </div>
  );
}
