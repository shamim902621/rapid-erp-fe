"use client";

import { useState } from "react";
import {
  Box,
  FileText,
  Package,
  Printer,
  Search,
  Upload,
  X,
} from "lucide-react";

export type ProductMode =
  | "products"
  | "categories"
  | "brands"
  | "units"
  | "labels"
  | "import"
  | "price-lists"
  | "promotions"
  | "promotion-planner"
  | "price-suggestions"
  | "analytics";

type PageConfig = {
  eyebrow: string;
  title: string;
  description?: string;
  addLabel?: string;
  columns?: string[];
  rows?: string[][];
  empty?: string;
};

const configs: Record<ProductMode, PageConfig> = {
  products: {
    eyebrow: "Products",
    title: "All products",
    addLabel: "Add product",
    columns: ["PRODUCT NAME", "SKU", "BARCODE", "CATEGORY", "SELLING PRICE", "STATUS"],
    empty: "No products yet. Add your first one.",
  },
  categories: {
    eyebrow: "Products",
    title: "Categories",
    addLabel: "Add category",
    columns: ["NAME", "PRODUCTS", "STATUS"],
    empty: "Nothing here yet.",
  },
  brands: {
    eyebrow: "Products",
    title: "Brands",
    addLabel: "Add brand",
    columns: ["NAME", "PRODUCTS", "STATUS"],
    empty: "Nothing here yet.",
  },
  units: {
    eyebrow: "Products",
    title: "Units",
    addLabel: "Add unit",
    columns: ["NAME", "CODE", "DECIMALS", "STATUS"],
    rows: [
      ["Box", "BOX", "0", "Active"],
      ["Carton", "CTN", "0", "Active"],
      ["Dozen", "DZ", "0", "Active"],
      ["Piece", "EA", "0", "Active"],
      ["Gram", "G", "0", "Active"],
      ["Kilogram", "KG", "3", "Active"],
      ["Litre", "L", "3", "Active"],
      ["Metre", "M", "2", "Active"],
      ["Square metre", "M2", "2", "Active"],
      ["Cubic metre", "M3", "3", "Active"],
      ["Millilitre", "ML", "0", "Active"],
      ["Pack", "PACK", "0", "Active"],
      ["Set", "SET", "0", "Active"],
    ],
  },
  labels: {
    eyebrow: "Products",
    title: "Labels",
    description:
      "Find or scan products, set how many labels you need, choose a size and print. Works with thermal label printers and label sheets.",
  },
  import: {
    eyebrow: "Products",
    title: "Import",
  },
  "price-lists": {
    eyebrow: "Products",
    title: "Price lists",
    addLabel: "Add price list",
    columns: ["NAME", "CHANNEL", "BRANCHES & STORES", "PRICES INCLUDE VAT", "PRICES", "STATUS"],
    rows: [
      ["Retail - Default", "All channels", "All branches", "Yes", "0", "Active"],
      ["Wholesale", "B2B / wholesale", "All branches", "Yes", "0", "Active"],
    ],
  },
  promotions: {
    eyebrow: "Products",
    title: "Promotions",
    description:
      "Applied by the system at the till and on sales orders: the best one for each line, never two together.",
    addLabel: "New promotion",
    columns: ["NAME", "KIND", "APPLIES TO", "STATUS"],
    empty: "No promotions yet.",
  },
  "promotion-planner": {
    eyebrow: "Products",
    title: "Promotion planner",
    description:
      "How your past promotions really did, and ideas for the next one. Each ended promotion is judged on units sold per day while it ran against the same items in the 28 days before it began.",
  },
  "price-suggestions": {
    eyebrow: "Products",
    title: "Price suggestions",
    description:
      "Items whose price is below your own minimum margin, or whose cost went up 10% or more in six months while the price stayed.",
  },
  analytics: {
    eyebrow: "Products",
    title: "Analytics",
  },
};

function PageHeader({ config }: { config: PageConfig }) {
  return (
    <div>
      <p className="text-[9px] font-semibold uppercase text-[#91a5aa]">{config.eyebrow}</p>
      <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">{config.title}</h1>
      {config.description && (
        <p className="mt-2 max-w-[1100px] text-[10px] leading-4 text-[#789096]">
          {config.description}
        </p>
      )}
    </div>
  );
}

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

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <label className="block text-[10px] text-[#dce5e6]">
      {label}
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[11px] outline-none focus:border-[#47a0af]"
      />
    </label>
  );
}

function ProductDrawer({ mode, onClose }: { mode: ProductMode; onClose: () => void }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("0.00");
  const title =
    mode === "products"
      ? "Add product"
      : mode === "categories"
        ? "Add category"
        : mode === "brands"
          ? "Add brand"
          : mode === "units"
            ? "Add unit"
            : mode === "price-lists"
              ? "Add price list"
              : "New promotion";

  return (
    <Drawer title={title} onClose={onClose}>
      <div className="mt-5 space-y-4">
        <Field label="Name" value={name} onChange={setName} />
        {mode === "products" && (
          <>
            <Field label="Selling price (including VAT)" value={price} onChange={setPrice} />
            <Field label="Barcode" value="" onChange={() => undefined} />
            <label className="block text-[10px] text-[#dce5e6]">
              Category
              <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[11px]">
                <option>No category</option>
              </select>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Name (Arabic)" value="" onChange={() => undefined} />
              <label className="block text-[10px] text-[#dce5e6]">
                Brand
                <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[11px]">
                  <option>No brand</option>
                </select>
              </label>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-[10px] text-[#dce5e6]">
                Sold in
                <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[11px]">
                  <option>Piece (EA)</option>
                </select>
              </label>
              <label className="block text-[10px] text-[#dce5e6]">
                VAT code
                <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[11px]">
                  <option>Company default</option>
                </select>
              </label>
            </div>
            <Field label="SKU" value="" onChange={() => undefined} />
            <label className="block text-[10px] text-[#dce5e6]">
              Type
              <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[11px]">
                <option>Stocked item</option>
              </select>
            </label>
            <label className="flex items-center gap-2 text-[10px]">
              <input type="checkbox" /> Track expiry dates
            </label>
            <label className="block text-[10px] text-[#dce5e6]">
              Description
              <textarea rows={4} className="mt-2 w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 py-2 text-[11px]" />
            </label>
          </>
        )}
        {mode === "categories" && (
          <>
            <Field label="Name (Arabic)" value="" onChange={() => undefined} />
            <label className="block text-[10px] text-[#dce5e6]">
              Inside
              <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[11px]">
                <option>Top level</option>
              </select>
            </label>
          </>
        )}
        {mode === "units" && (
          <>
            <Field label="Code" value="" onChange={() => undefined} />
            <Field label="Decimals" value="0" onChange={() => undefined} type="number" />
            <Field label="Name (Arabic)" value="" onChange={() => undefined} />
          </>
        )}
        {mode === "price-lists" && (
          <>
            <Field label="Name (Arabic)" value="" onChange={() => undefined} />
            <label className="block text-[10px] text-[#dce5e6]">
              Channel
              <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[11px]">
                <option>All channels</option>
              </select>
            </label>
            <label className="block text-[10px] text-[#dce5e6]">
              Branches & stores
              <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[11px]">
                <option>All branches</option>
              </select>
            </label>
            <label className="flex items-center gap-2 text-[10px]">
              <input type="checkbox" defaultChecked /> Prices include VAT
            </label>
          </>
        )}
        {mode === "promotions" && (
          <>
            <label className="block text-[10px] text-[#dce5e6]">
              Kind
              <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[11px]">
                <option>% off</option>
              </select>
            </label>
            <Field label="Value (%, amount or bundle price)" value="" onChange={() => undefined} />
            <Field label="Buy (X)" value="" onChange={() => undefined} />
            <Field label="Get free (Y)" value="" onChange={() => undefined} />
            <label className="block text-[10px] text-[#dce5e6]">
              Applies to
              <select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3 text-[11px]">
                <option>Everything</option>
              </select>
            </label>
            <label className="flex items-center gap-2 text-[10px]">
              <input type="checkbox" defaultChecked /> Active
            </label>
          </>
        )}
        <button
          onClick={onClose}
          className="h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold"
        >
          {mode === "products" ? "Add product" : mode === "categories" ? "Add category" : mode === "brands" ? "Add brand" : mode === "units" ? "Add unit" : mode === "price-lists" ? "Add price list" : "Save"}
        </button>
      </div>
    </Drawer>
  );
}

function EmptyTable({ config }: { config: PageConfig }) {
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
      {config.rows ? (
        config.rows.map((row, index) => (
          <div
            key={`${row[0]}-${index}`}
            className="grid border-b border-[#15383d] px-4 py-3 text-[10px] last:border-0"
            style={{ gridTemplateColumns: `repeat(${row.length}, minmax(0, 1fr))` }}
          >
            {row.map((cell, cellIndex) => <span key={cellIndex} className={cell === "Active" ? "text-[#4cd081]" : ""}>{cell}</span>)}
          </div>
        ))
      ) : (
        <div className="grid min-h-[145px] place-items-center text-center">
          <div>
            <Box size={24} className="mx-auto text-[#789096]" />
            <p className="mt-3 text-[10px] text-[#789096]">{config.empty}</p>
          </div>
        </div>
      )}
    </section>
  );
}

export function ProductPage({ mode }: { mode: ProductMode }) {
  const [drawer, setDrawer] = useState(false);
  const config = configs[mode];
  const hasDrawer = ["products", "categories", "brands", "units", "price-lists", "promotions"].includes(mode);

  if (mode === "labels") {
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <div className="flex items-start">
          <PageHeader config={config} />
          <button className="ml-auto h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">
            Label templates
          </button>
        </div>
        <div className="mt-5 grid gap-4 xl:grid-cols-2">
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <h2 className="text-[11px] font-semibold text-[#f1d46a]">Products to print</h2>
            <p className="mt-3 text-[10px] text-[#789096]">Find products</p>
            <div className="mt-2 flex h-[36px] items-center rounded-[5px] border border-[#15383d] bg-[#061d21] px-3">
              <Search size={14} className="text-[#789096]" />
              <span className="ml-2 text-[10px] text-[#789096]">Search or scan</span>
            </div>
            <div className="mt-4 grid min-h-[150px] place-items-center text-[10px] text-[#789096]">
              <div className="text-center"><Printer size={24} className="mx-auto" />Add products to print their labels.</div>
            </div>
          </section>
          <section className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
            <h2 className="text-[11px] font-semibold text-[#f1d46a]">Label settings</h2>
            <div className="mt-4 grid grid-cols-2 gap-4 text-[10px]">
              <label>Label size<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Roll, 50 × 25 mm</option></select></label>
              <label>Price list<select className="mt-2 h-[36px] w-full rounded-[5px] border border-[#15383d] bg-[#061d21] px-3"><option>Retail</option></select></label>
            </div>
            <p className="mt-4 text-[10px]">Show on the label</p>
            <div className="mt-2 flex flex-wrap gap-4 text-[10px]">
              {["Product name", "Name (Arabic)", "Selling price", "SKU"].map((item) => <label key={item} className="flex gap-2"><input type="checkbox" defaultChecked />{item}</label>)}
            </div>
          </section>
        </div>
      </div>
    );
  }

  if (mode === "import") {
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <PageHeader config={config} />
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <h2 className="text-[11px] font-semibold text-[#f1d46a]">Import products</h2>
          <p className="mt-3 text-[10px] text-[#789096]">Upload a CSV or Excel file. You see a preview of every row before anything is saved.</p>
          <button className="mt-4 h-[34px] rounded-[5px] border border-[#15383d] px-3 text-[10px]"><Upload size={13} className="mr-2 inline" />Download template</button>
          <label className="mt-4 block text-[10px]">File<input type="file" className="mt-2 block text-[10px]" /></label>
          <div className="mt-4 flex gap-4 text-[10px]"><label><input type="checkbox" /> Update products that already exist</label><label><input type="checkbox" /> Accept our own codes</label></div>
          <button className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Check file</button>
        </section>
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
          <div className="h-[40px] border-b border-[#15383d] px-4 py-3 text-[11px] font-semibold text-[#f1d46a]">Recent imports</div>
          <div className="grid grid-cols-4 px-4 py-3 text-[9px] text-[#789096]"><span>FILE</span><span>DATE</span><span>STATUS</span><span>RESULT</span></div>
          <p className="px-4 py-5 text-center text-[10px] text-[#789096]">No imports yet.</p>
        </section>
      </div>
    );
  }

  if (mode === "promotion-planner") {
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <PageHeader config={config} />
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <h2 className="text-[11px] font-semibold text-[#f1d46a]">Past promotions</h2>
          <p className="mt-8 text-center text-[10px] text-[#789096]">No ended promotion with dates yet.</p>
        </section>
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <h2 className="text-[11px] font-semibold text-[#f1d46a]">Ideas for the next promotion</h2>
          <p className="mt-8 text-center text-[10px] text-[#789096]">No slow or dead stock with room for a discount.</p>
        </section>
      </div>
    );
  }

  if (mode === "price-suggestions") {
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <PageHeader config={config} />
        <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
          <h2 className="text-[11px] font-semibold text-[#f1d46a]">Your rule</h2>
          <div className="mt-4 flex items-end gap-3">
            <label className="text-[10px]">Least margin (%)<input defaultValue="10" className="mt-2 h-[36px] w-[220px] rounded-[5px] border border-[#15383d] bg-[#061d21] px-3" /></label>
            <button className="h-[36px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save</button>
          </div>
        </section>
        <p className="mt-8 text-center text-[10px] text-[#789096]">Every price meets your rule and no cost has risen without the price following.</p>
      </div>
    );
  }

  if (mode === "analytics") {
    const cards = [
      ["Products dashboard", "Catalogue health, price list coverage, categories, brands and promotions."],
      ["Product performance", "Sales, quantity, margin and speed of sale by item."],
      ["Pricing and promotions", "Price list coverage, items with no price, promotions running."],
      ["New products", "Items added in the last 30, 60 and 90 days."],
      ["Margin watch", "Items priced below their average cost."],
      ["Catalogue health", "Products missing a photo, description, barcode or category."],
      ["Catalogue", "Products by item with category, brand, barcode, photo."],
      ["Missing information", "Items missing a price, barcode, photo or Arabic name."],
      ["Prices is coverage", "How many items have a price list price."],
      ["Items by category", "Products and variants per category."],
      ["Items by brand", "Products and variants per brand."],
      ["Promotion performance", "Every promotion with its dates and sales."],
      ["New items", "Items added in the period."],
    ];
    return (
      <div className="px-[30px] pb-12 pt-[30px]">
        <PageHeader config={config} />
        <h2 className="mt-6 text-[11px] font-semibold text-[#f1d46a]">Dashboards</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {cards.slice(0, 6).map(([title, description]) => (
            <button key={title} className="min-h-[80px] rounded-[6px] border border-[#15383d] bg-[#08252a] p-4 text-left">
              <p className="flex items-center gap-2 text-[10px] font-semibold"><FileText size={14}/>{title}</p>
              <p className="mt-2 text-[9px] leading-4 text-[#789096]">{description}</p>
            </button>
          ))}
        </div>
        <h2 className="mt-6 text-[11px] font-semibold text-[#f1d46a]">Reports</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {cards.slice(6).map(([title, description]) => (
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
      {mode === "products" && (
        <div className="mt-5 flex h-[42px] items-center rounded-[7px] border border-[#15383d] bg-[#08252a] px-3">
          <Search size={14} className="text-[#789096]" />
          <span className="ml-2 text-[10px] text-[#789096]">Search or scan</span>
          <button className="ml-auto flex h-[30px] items-center gap-2 rounded-[5px] border border-[#15383d] px-3 text-[10px]"><Package size={13}/>Scan</button>
        </div>
      )}
      <EmptyTable config={config} />
      {drawer && <ProductDrawer mode={mode} onClose={() => setDrawer(false)} />}
    </div>
  );
}
