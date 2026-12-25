"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import {
  Bell,
  Boxes,
  ChevronDown,
  ChevronRight,
  CircleDollarSign,
  ClipboardCheck,
  FileText,
  Grid2X2,
  Landmark,
  LayoutDashboard,
  Megaphone,
  Menu,
  Package,
  Search,
  Settings,
  ShoppingCart,
  Sparkles,
  Store,
  Users,
  Volume2,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const mainNav: Array<{ label: string; icon: LucideIcon; href?: string }> = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { label: "AI team", icon: Sparkles, href: "/ai-team" },
  { label: "Analytics", icon: Volume2, href: "/analytics" },
  { label: "Products", icon: Package, href: "/products" },
  { label: "Inventory", icon: Boxes, href: "/inventory" },
  { label: "Purchasing", icon: ShoppingCart, href: "/purchasing" },
  { label: "Sales", icon: CircleDollarSign, href: "/sales" },
  { label: "Point of Sale", icon: Store },
  { label: "E-commerce", icon: Grid2X2 },
  { label: "Accounting", icon: Landmark },
  { label: "CRM", icon: Users },
  { label: "Marketing", icon: Megaphone },
  { label: "HR and Payroll", icon: Users },
  { label: "Fixed Assets", icon: CircleDollarSign },
  { label: "Document Mgmt...", icon: FileText },
  { label: "Legal", icon: ClipboardCheck },
  { label: "Internal Audit", icon: ClipboardCheck },
];

const analyticsNav = [
  { label: "Overview", href: "/analytics", icon: LayoutDashboard },
  { label: "Sales", href: "/analytics/sales", icon: TrendingIcon },
  { label: "Stock", href: "/analytics/stock", icon: Boxes },
  { label: "Profit", href: "/analytics/profit", icon: CircleDollarSign },
  { label: "Purchasing", href: "/analytics/purchasing", icon: ShoppingCart },
  { label: "Customers", href: "/analytics/customers", icon: Users },
  { label: "Marketing", href: "/analytics/marketing", icon: Megaphone },
  { label: "Finance", href: "/analytics/finance", icon: Landmark },
  { label: "My dashboards", href: "/analytics/my-dashboards", icon: StarIcon },
];

const productsNav = [
  { label: "All products", href: "/products", icon: Boxes },
  { label: "Categories", href: "/products/categories", icon: Grid2X2 },
  { label: "Brands", href: "/products/brands", icon: TagIcon },
  { label: "Units", href: "/products/units", icon: RulerIcon },
  { label: "Labels", href: "/products/labels", icon: PrinterIcon },
  { label: "Import", href: "/products/import", icon: UploadIcon },
  { label: "Price lists", href: "/products/price-lists", icon: TagIcon },
  { label: "Promotions", href: "/products/promotions", icon: PercentIcon },
  { label: "Promotion planner", href: "/products/promotion-planner", icon: CalendarIcon },
  { label: "Price suggestions", href: "/products/price-suggestions", icon: LightbulbIcon },
  { label: "Analytics", href: "/products/analytics", icon: Volume2 },
];

const inventoryNav = [
  { label: "Stock on hand", href: "/inventory", icon: Boxes },
  { label: "Stock history", href: "/inventory/moves", icon: HistoryIcon },
  { label: "Serials and batches", href: "/inventory/lots", icon: BarcodeIcon },
  { label: "Held for customers", href: "/inventory/holds", icon: HoldIcon },
  { label: "Stock valuations", href: "/inventory/valuations", icon: TagIcon },
  { label: "Adjustments", href: "/inventory/adjustments", icon: AdjustIcon },
  { label: "Transfers", href: "/inventory/transfers", icon: TransferIcon },
  { label: "Stock counts", href: "/inventory/counts", icon: CountIcon },
  { label: "Used in the business", href: "/inventory/issues", icon: IssueIcon },
  { label: "Assembly jobs", href: "/inventory/assembly", icon: RulerIcon },
  { label: "Reorder", href: "/inventory/reorder", icon: ListIcon },
  { label: "Stock alerts", href: "/inventory/alerts", icon: AlertIcon },
  { label: "Transfer ideas", href: "/inventory/transfer-ideas", icon: LightbulbIcon },
  { label: "Markdown ideas", href: "/inventory/markdown", icon: TagIcon },
  { label: "Range planner", href: "/inventory/range-planner", icon: CalendarIcon },
  { label: "Analytics", href: "/inventory/analytics", icon: Volume2 },
];

const purchasingNav = [
  { label: "Requisitions", href: "/purchasing/requisitions", icon: ClipboardCheck },
  { label: "Quotation requests", href: "/purchasing/rfqs", icon: FileText },
  { label: "Purchase orders", href: "/purchasing", icon: ShoppingCart },
  { label: "Waiting for me", href: "/purchasing/approvals", icon: CircleDollarSign },
  { label: "Replenishment plan", href: "/purchasing/replenish", icon: LightbulbIcon },
  { label: "Reorder", href: "/purchasing/reorder", icon: ListIcon },
  { label: "Shipments", href: "/purchasing/shipments", icon: TransferIcon },
  { label: "Goods receipts", href: "/purchasing/receipts", icon: Boxes },
  { label: "Supplier invoices", href: "/purchasing/invoices", icon: FileText },
  { label: "Returns to suppliers", href: "/purchasing/returns", icon: TransferIcon },
  { label: "Supplier debit notes", href: "/purchasing/debit-notes", icon: FileText },
  { label: "Supplier credit notes", href: "/purchasing/credit-notes", icon: FileText },
  { label: "Supplier rebates", href: "/purchasing/rebates", icon: PercentIcon },
  { label: "Supplier claims", href: "/purchasing/claims", icon: AlertIcon },
  { label: "Suppliers", href: "/purchasing/suppliers", icon: Users },
  { label: "Costing - bills of materials", href: "/purchasing/costing", icon: RulerIcon },
  { label: "Trade finance", href: "/purchasing/finance", icon: Landmark },
  { label: "Supplier statement checks", href: "/purchasing/reconcile", icon: ClipboardCheck },
  { label: "Analytics", href: "/purchasing/analytics", icon: Volume2 },
];

const salesNav = [
  { label: "Home", href: "/sales", icon: LayoutDashboard },
  { label: "Quotations", href: "/sales/quotations", icon: FileText },
  { label: "Proforma invoices", href: "/sales/proforma", icon: FileText },
  { label: "Sales orders", href: "/sales/orders", icon: ShoppingCart },
  { label: "Waiting for me", href: "/sales/approvals", icon: CircleDollarSign },
  { label: "Deliveries", href: "/sales/deliveries", icon: TransferIcon },
  { label: "Deliveries and installations", href: "/sales/schedule", icon: CalendarIcon },
  { label: "Delivery slots", href: "/sales/delivery-slots", icon: CalendarIcon },
  { label: "My deliveries", href: "/sales/my-deliveries", icon: Users },
  { label: "Invoices", href: "/sales/invoices", icon: FileText },
  { label: "Commercial credit notes", href: "/sales/customer-credits", icon: FileText },
  { label: "Exports", href: "/sales/exports", icon: UploadIcon },
  { label: "Analytics", href: "/sales/analytics", icon: Volume2 },
];

function TrendingIcon({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M3 17l6-6 4 4 8-9" strokeWidth="2" />
    </svg>
  );
}

function StarIcon({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path
        d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3z"
        strokeWidth="2"
      />
    </svg>
  );
}

function TagIcon({ size = 13 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 12V3h9l9 9-9 9-9-9z" strokeWidth="2"/><circle cx="8" cy="8" r="1"/></svg>;
}

function RulerIcon({ size = 13 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 17l14-14 4 4L7 21H3v-4zM7 13l4 4M11 9l4 4" strokeWidth="2"/></svg>;
}

function PrinterIcon({ size = 13 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M6 9V3h12v6M6 18H3v-7h18v7h-3M6 14h12v7H6z" strokeWidth="2"/></svg>;
}

function UploadIcon({ size = 13 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 16V4m0 0L7 9m5-5l5 5M4 20h16" strokeWidth="2"/></svg>;
}

function PercentIcon({ size = 13 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M19 5L5 19M7 7h.01M17 17h.01" strokeWidth="2"/><circle cx="7" cy="7" r="3"/><circle cx="17" cy="17" r="3"/></svg>;
}

function CalendarIcon({ size = 13 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 5h18v16H3zM7 3v4M17 3v4M3 10h18" strokeWidth="2"/></svg>;
}

function LightbulbIcon({ size = 13 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 18h6M10 22h4M8 14a7 7 0 1 1 8 0c-1 1-1 2-1 4H9c0-2 0-3-1-4z" strokeWidth="2"/></svg>;
}

function HistoryIcon({ size = 13 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2" strokeWidth="2"/></svg>;
}

function BarcodeIcon({ size = 13 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 5v14M8 5v14M12 5v14M16 5v14M20 5v14" strokeWidth="2"/></svg>;
}

function HoldIcon({ size = 13 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 3h14v18H5zM9 7h6M9 11h6M9 15h4" strokeWidth="2"/></svg>;
}

function AdjustIcon({ size = 13 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 7h16M4 17h16M8 4v6M16 14v6" strokeWidth="2"/></svg>;
}

function TransferIcon({ size = 13 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 7h13m0 0-4-4m4 4-4 4M20 17H7m0 0 4-4m-4 4 4 4" strokeWidth="2"/></svg>;
}

function CountIcon({ size = 13 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 3h16v18H4zM8 7h8M8 11h8M8 15h5" strokeWidth="2"/></svg>;
}

function IssueIcon({ size = 13 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3v18M3 12h18M5 5l14 14M19 5L5 19" strokeWidth="2"/></svg>;
}

function ListIcon({ size = 13 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1" strokeWidth="2"/></svg>;
}

function AlertIcon({ size = 13 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3l10 18H2L12 3zM12 9v5M12 17h.01" strokeWidth="2"/></svg>;
}

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const analyticsActive = pathname.startsWith("/analytics");
  const productsActive = pathname.startsWith("/products");
  const inventoryActive = pathname.startsWith("/inventory");
  const purchasingActive = pathname.startsWith("/purchasing");
  const salesActive = pathname.startsWith("/sales");

  return (
    <>
      {open && (
        <button
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[194px] flex-col bg-[linear-gradient(180deg,#0b2e55,#061b33)] transition-transform lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[55px] items-center px-[14px]">
          <div className="flex items-center gap-2">
            <div className="grid size-7 place-items-center rounded-[7px] bg-[#ff4c3d] text-white">
              <Boxes size={18} strokeWidth={2.4} />
            </div>
            <span className="text-[24px] font-semibold tracking-[-0.04em]">rapiderp</span>
          </div>
          <button onClick={onClose} aria-label="Close sidebar" className="ml-auto lg:hidden">
            <X size={18} />
          </button>
        </div>
        <div className="px-2 pb-2">
          <div className="h-px bg-[#0d3035]" />
        </div>
        <nav className="flex-1 overflow-y-auto px-2 pb-4 scrollbar-dark">
          {mainNav.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : item.href === "/ai-team"
                  ? pathname === "/ai-team"
                  : item.href === "/analytics"
                    ? analyticsActive
                        : item.href === "/products"
                          ? productsActive
                          : item.href === "/inventory"
                            ? inventoryActive
                            : item.href === "/purchasing"
                              ? purchasingActive
                              : item.href === "/sales"
                                ? salesActive
                                : false;
            return (
              <div key={item.label}>
                <Link
                  href={item.href ?? "#"}
                  onClick={(event) => {
                    if (!item.href) event.preventDefault();
                    else onClose();
                  }}
                  className={`mb-[3px] flex h-[40px] w-full items-center gap-3 rounded-[5px] px-[10px] text-left text-[12px] ${
                    active
                      ? "bg-[#235699] text-white"
                      : "text-white hover:bg-[#0d3035]"
                  }`}
                >
                  <span
                    className={`grid size-[19px] place-items-center rounded-[5px] ${
                      active ? "bg-[#3c80dc]" : "bg-[#1d3d43]"
                    }`}
                  >
                    <Icon size={13} />
                  </span>
                  <span className="truncate">{item.label}</span>
                  {item.label !== "Dashboard" && item.label !== "AI team" && (
                    <ChevronDown size={13} className="ml-auto opacity-80" />
                  )}
                </Link>
                {item.label === "Analytics" && analyticsActive && (
                  <div className="mb-2 ml-[10px] border-l border-[#1d3d43] pl-[10px]">
                    {analyticsNav.map((subitem) => {
                      const SubIcon = subitem.icon;
                      const subActive =
                        subitem.href === "/analytics"
                          ? pathname === "/analytics"
                          : pathname === subitem.href;
                      return (
                        <Link
                          key={subitem.href}
                          href={subitem.href}
                          onClick={onClose}
                          className={`mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
                            subActive
                              ? "bg-[#1d3d43] text-white"
                              : "text-white hover:bg-[#0d3035]"
                          }`}
                        >
                          <SubIcon size={12} />
                          {subitem.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
                {item.label === "Products" && productsActive && (
                  <div className="mb-2 ml-[10px] border-l border-[#1d3d43] pl-[10px]">
                    {productsNav.map((subitem) => {
                      const SubIcon = subitem.icon;
                      const subActive =
                        subitem.href === "/products"
                          ? pathname === "/products"
                          : pathname === subitem.href || pathname.startsWith(`${subitem.href}/`);
                      return (
                        <Link
                          key={subitem.href}
                          href={subitem.href}
                          onClick={onClose}
                          className={`mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
                            subActive
                              ? "bg-[#1d3d43] text-white"
                              : "text-white hover:bg-[#0d3035]"
                          }`}
                        >
                          <SubIcon size={12} />
                          {subitem.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
                {item.label === "Inventory" && inventoryActive && (
                  <div className="mb-2 ml-[10px] border-l border-[#1d3d43] pl-[10px]">
                    {inventoryNav.map((subitem) => {
                      const SubIcon = subitem.icon;
                      const subActive =
                        subitem.href === "/inventory"
                          ? pathname === "/inventory"
                          : pathname === subitem.href || pathname.startsWith(`${subitem.href}/`);
                      return (
                        <Link
                          key={subitem.href}
                          href={subitem.href}
                          onClick={onClose}
                          className={`mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
                            subActive
                              ? "bg-[#1d3d43] text-white"
                              : "text-white hover:bg-[#0d3035]"
                          }`}
                        >
                          <SubIcon size={12} />
                          {subitem.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
                {item.label === "Purchasing" && purchasingActive && (
                  <div className="mb-2 ml-[10px] border-l border-[#1d3d43] pl-[10px]">
                    {purchasingNav.map((subitem) => {
                      const SubIcon = subitem.icon;
                      const subActive =
                        subitem.href === "/purchasing"
                          ? pathname === "/purchasing"
                          : pathname === subitem.href || pathname.startsWith(`${subitem.href}/`);
                      return (
                        <Link
                          key={subitem.href}
                          href={subitem.href}
                          onClick={onClose}
                          className={`mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
                            subActive
                              ? "bg-[#1d3d43] text-white"
                              : "text-white hover:bg-[#0d3035]"
                          }`}
                        >
                          <SubIcon size={12} />
                          {subitem.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
                {item.label === "Sales" && salesActive && (
                  <div className="mb-2 ml-[10px] border-l border-[#1d3d43] pl-[10px]">
                    {salesNav.map((subitem) => {
                      const SubIcon = subitem.icon;
                      const subActive =
                        subitem.href === "/sales"
                          ? pathname === "/sales"
                          : pathname === subitem.href || pathname.startsWith(`${subitem.href}/`);
                      return (
                        <Link
                          key={subitem.href}
                          href={subitem.href}
                          onClick={onClose}
                          className={`mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
                            subActive
                              ? "bg-[#1d3d43] text-white"
                              : "text-white hover:bg-[#0d3035]"
                          }`}
                        >
                          <SubIcon size={12} />
                          {subitem.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        <button className="flex h-[48px] items-center gap-3 border-t border-[#15353a] px-[14px] text-[12px] text-[#d5e1e3]">
          <span className="grid size-5 place-items-center rounded-full bg-[#1b3940]">
            <ChevronRight size={13} />
          </span>
          Sign out
        </button>
      </aside>
    </>
  );
}

function Topbar({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="fixed left-0 right-0 top-0 z-30 flex h-[48px] items-center border-b border-[#15363b] bg-[#09262b] px-3 lg:left-[194px]">
      <button onClick={onMenu} aria-label="Open menu" className="mr-3 lg:hidden">
        <Menu size={21} />
      </button>
      <div className="flex h-[32px] w-[238px] items-center rounded-[6px] border border-[#1a4147] bg-[#061d21] px-3">
        <Search size={15} className="text-[#71898e]" />
        <span className="ml-2 text-[12px] text-[#71898e]">Search or jump to</span>
        <span className="ml-auto rounded border border-[#29484d] px-1.5 text-[9px] text-[#71898e]">
          CTRL K
        </span>
      </div>
      <div className="ml-auto flex items-center gap-4 text-[#9db1b5]">
        <Settings size={16} />
        <Sparkles size={16} />
        <Volume2 size={16} />
        <Bell size={16} />
        <button className="grid size-[30px] place-items-center rounded-[7px] bg-[#ff4c3d]">
          <Store size={16} />
        </button>
        <button className="flex h-[30px] items-center gap-2 rounded-[6px] bg-[#114552] px-2 text-[11px]">
          Retail <span className="rounded bg-[#ffa300] px-1 text-[9px] font-semibold">TRIAL</span>
          <ChevronDown size={12} />
        </button>
        <button className="flex items-center gap-2">
          <span className="grid size-[28px] place-items-center rounded-full bg-[#7259dd] text-[11px] font-semibold">
            S
          </span>
          <span className="hidden text-[12px] text-[#dae4e6] xl:inline">Shankar</span>
          <ChevronDown size={12} />
        </button>
      </div>
    </header>
  );
}

export default function ERPLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#061d21] text-white">
      <Suspense fallback={null}>
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      </Suspense>
      <Topbar onMenu={() => setSidebarOpen(true)} />
      <main className="min-h-screen pt-[48px] lg:ml-[194px]">{children}</main>
    </div>
  );
}
