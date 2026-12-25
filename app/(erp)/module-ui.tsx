"use client";

import { useState } from "react";
import { FileText, Search, X } from "lucide-react";

export type ModuleConfig = {
  eyebrow: string;
  title: string;
  description?: string;
  columns?: string[];
  empty?: string;
  action?: string;
  metrics?: [string, string][];
  tabs?: string[];
  cards?: [string, string][];
  fields?: string[];
};

function Drawer({
  title,
  fields,
  onClose,
}: {
  title: string;
  fields: string[];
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
        <div className="mt-5 space-y-4">
          {fields.map((field) => (
            <label key={field} className="block text-[10px] text-[#dce5e6]">
              {field}
              {field.includes("Location") || field.includes("Account") || field.includes("Type") || field.includes("Provider") || field.includes("Currency") ? (
                <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[11px]">
                  <option>{field.includes("Currency") ? "AED" : "Choose"}</option>
                </select>
              ) : field.includes("Date") || field.includes("day") ? (
                <input type="date" className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[11px]" />
              ) : field.includes("Customer") || field.includes("Supplier") || field.includes("Search") ? (
                <span className="mt-2 flex h-[36px] items-center rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[11px]">
                  <Search size={13} className="mr-2" />Search
                </span>
              ) : (
                <input className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[11px]" />
              )}
            </label>
          ))}
          <button onClick={onClose} className="h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">
            Create
          </button>
        </div>
      </section>
    </div>
  );
}

export function ModulePage({ config }: { config: ModuleConfig }) {
  const [drawer, setDrawer] = useState(false);
  const [tab, setTab] = useState(config.tabs?.[0] ?? "");

  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <div className="flex items-start">
        <div>
          <p className="text-[9px] font-semibold uppercase text-[#91a5aa]">{config.eyebrow}</p>
          <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">{config.title}</h1>
          {config.description && (
            <p className="mt-2 max-w-[1100px] text-[10px] leading-4 text-[#789096]">{config.description}</p>
          )}
        </div>
        {config.action && (
          <button
            onClick={() => setDrawer(true)}
            className="ml-auto h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold"
          >
            + {config.action}
          </button>
        )}
      </div>

      {config.metrics && (
        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {config.metrics.map(([label, value]) => (
            <section key={label} className="rounded-[7px] border border-[#15383d] bg-[#08252a] px-4 py-3">
              <p className="text-[10px] text-[#789096]">{label}</p>
              <p className="mt-1 text-[16px] font-semibold">{value}</p>
            </section>
          ))}
        </div>
      )}

      {config.tabs && (
        <div className="mt-5 flex flex-wrap gap-2">
          {config.tabs.map((item) => (
            <button
              key={item}
              onClick={() => setTab(item)}
              className={`h-[30px] rounded-full px-3 text-[10px] ${
                tab === item ? "bg-[#dce5e6] text-[#10242a]" : "border border-[#15383d]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      )}

      {config.cards ? (
        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {config.cards.map(([title, description]) => (
            <button key={title} className="min-h-[80px] rounded-[6px] border border-[#15383d] bg-[#08252a] p-4 text-left">
              <p className="flex items-center gap-2 text-[10px] font-semibold"><FileText size={14}/>{title}</p>
              <p className="mt-2 text-[9px] leading-4 text-[#789096]">{description}</p>
            </button>
          ))}
        </div>
      ) : (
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
            <p className="text-[10px] text-[#789096]">{config.empty ?? "Nothing here yet."}</p>
          </div>
        </section>
      )}

      {drawer && (
        <Drawer
          title={config.action ?? config.title}
          fields={config.fields ?? ["Name", "Location", "Date", "Amount", "Note"]}
          onClose={() => setDrawer(false)}
        />
      )}
    </div>
  );
}
