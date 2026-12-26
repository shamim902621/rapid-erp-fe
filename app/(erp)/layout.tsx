"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import {
  Bell,
  Award,
  Boxes,
  BookOpen,
  ChevronDown,
  ChevronRight,
  CircleDollarSign,
  ClipboardCheck,
  ClipboardList,
  FileText,
  Grid2X2,
  Gauge,
  Gavel,
  Landmark,
  LayoutDashboard,
  Megaphone,
  Menu,
  MessageCircle,
  GraduationCap,
  Package,
  PenLine,
  ReceiptText,
  Search,
  Settings,
  SlidersHorizontal,
  ShoppingCart,
  Sparkles,
  Store,
  Users,
  Volume2,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { settingsNavigationItems } from "./settings/settings-data";

const mainNav: Array<{ label: string; icon: LucideIcon; href?: string }> = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { label: "AI team", icon: Sparkles, href: "/ai-team" },
  { label: "Analytics", icon: Volume2, href: "/analytics" },
  { label: "Products", icon: Package, href: "/products" },
  { label: "Inventory", icon: Boxes, href: "/inventory" },
  { label: "Purchasing", icon: ShoppingCart, href: "/purchasing" },
  { label: "Sales", icon: CircleDollarSign, href: "/sales" },
  { label: "Point of Sale", icon: Store, href: "/point-of-sale" },
  { label: "E-commerce", icon: Grid2X2, href: "/e-commerce" },
  { label: "Accounting", icon: Landmark, href: "/accounting" },
  { label: "CRM", icon: Users, href: "/crm" },
  { label: "Marketing", icon: Megaphone, href: "/marketing" },
  { label: "HR and Payroll", icon: Users, href: "/hr-and-payroll" },
  { label: "Fixed Assets", icon: CircleDollarSign, href: "/assets" },
  { label: "Document Management", icon: FileText, href: "/documents" },
  { label: "Legal", icon: Gavel, href: "/legal" },
  { label: "Internal Audit", icon: ClipboardCheck, href: "/compliance" },
  { label: "E-learning", icon: GraduationCap, href: "/learning" },
  { label: "Fleet Management", icon: Store, href: "/fleet" },
  { label: "Expense Management", icon: ReceiptText, href: "/expenses" },
  { label: "Website chat", icon: MessageCircle, href: "/website-chat" },
  { label: "Settings", icon: Settings, href: "/settings" },
];

const marketingNav = [
  { label: "Home", href: "/marketing", icon: LayoutDashboard },
  { label: "AI team", href: "/marketing/team", icon: Sparkles },
  { label: "Campaigns", href: "/marketing/campaigns", icon: Megaphone },
  { label: "Articles", href: "/marketing/articles", icon: FileText },
  { label: "Creative", href: "/marketing/creative", icon: Grid2X2 },
  { label: "Journeys", href: "/marketing/journeys", icon: TransferIcon },
  { label: "Surveys", href: "/marketing/surveys", icon: ClipboardCheck },
  { label: "Segments", href: "/marketing/segments", icon: Users },
  { label: "Consent", href: "/marketing/consent", icon: ClipboardCheck },
  { label: "Brand", href: "/marketing/profile", icon: TagIcon },
  { label: "Connections", href: "/marketing/accounts", icon: TransferIcon },
  { label: "SEO", href: "/marketing/seo", icon: TrendingIcon },
  { label: "Analytics", href: "/marketing/analytics", icon: Volume2 },
];

const hrGroups = [
  {
    label: "People",
    items: [
      ["Employees", "/hr-and-payroll/employees"],
      ["Documents to renew", "/hr-and-payroll/documents-to-renew"],
      ["Health insurance", "/hr-and-payroll/health-insurance"],
      ["Transport", "/hr-and-payroll/transport"],
    ],
  },
  {
    label: "Time and leave",
    items: [["Leave & attendance", "/hr-and-payroll/leave-attendance"]],
  },
  {
    label: "Hiring and joining",
    items: [
      ["Job requisitions", "/hr-and-payroll/job-requisitions"],
      ["Job postings", "/hr-and-payroll/job-postings"],
      ["Career portal", "/hr-and-payroll/career-portal"],
      ["Applications", "/hr-and-payroll/applications"],
      ["Candidate pool", "/hr-and-payroll/candidate-pool"],
      ["Offer letter approval", "/hr-and-payroll/offer-letter-approval"],
      ["Onboardings", "/hr-and-payroll/onboardings"],
    ],
  },
  {
    label: "Performance",
    items: [
      ["Appraisal cycles", "/hr-and-payroll/appraisal-cycles"],
      ["KPI updates", "/hr-and-payroll/kpi-updates"],
      ["Objectives", "/hr-and-payroll/objectives"],
    ],
  },
  {
    label: "Pay and loans",
    items: [
      ["Payroll", "/hr-and-payroll/payroll"],
      ["Salary profiles", "/hr-and-payroll/salary-profiles"],
      ["Loans and advances", "/hr-and-payroll/loans-and-advances"],
      ["Final settlements", "/hr-and-payroll/final-settlements"],
    ],
  },
  {
    label: "Leaving",
    items: [["Leavers", "/hr-and-payroll/leavers"]],
  },
  {
    label: "Government papers",
    items: [["PRO processes", "/hr-and-payroll/pro-processes"]],
  },
  {
    label: "Accommodation",
    items: [
      ["Overview", "/hr-and-payroll/accommodation"],
      ["Properties", "/hr-and-payroll/accommodation-properties"],
      ["Rooms and beds", "/hr-and-payroll/accommodation-rooms"],
      ["Allocation board", "/hr-and-payroll/accommodation-allocation-board"],
      ["Allocation requests", "/hr-and-payroll/accommodation-allocation-requests"],
      ["Residents", "/hr-and-payroll/accommodation-residents"],
      ["Movements", "/hr-and-payroll/accommodation-movements"],
      ["Hotel bookings", "/hr-and-payroll/accommodation-hotel-bookings"],
      ["Family housing", "/hr-and-payroll/accommodation-family-housing"],
      ["Maintenance", "/hr-and-payroll/accommodation-maintenance"],
      ["Vendors and SLA", "/hr-and-payroll/accommodation-vendors"],
      ["Inspections", "/hr-and-payroll/accommodation-inspections"],
      ["Inventory register", "/hr-and-payroll/accommodation-inventory"],
      ["Visitors", "/hr-and-payroll/accommodation-visitors"],
      ["Expenses", "/hr-and-payroll/accommodation-expenses"],
      ["Documents", "/hr-and-payroll/accommodation-documents"],
      ["Alerts", "/hr-and-payroll/accommodation-alerts"],
      ["Reports", "/hr-and-payroll/accommodation-reports"],
      ["Approval flows", "/hr-and-payroll/accommodation-approval-flows"],
      ["Kinds of accommodation", "/hr-and-payroll/accommodation-kinds"],
    ],
  },
  {
    label: "Uniform",
    items: [
      ["Overview", "/hr-and-payroll/uniform"],
      ["Uniform catalogue", "/hr-and-payroll/uniform-catalogue"],
      ["Uniform stock", "/hr-and-payroll/uniform-stock"],
      ["Measurements", "/hr-and-payroll/uniform-measurements"],
      ["Policies", "/hr-and-payroll/uniform-policies"],
      ["Entitlements", "/hr-and-payroll/uniform-entitlements"],
      ["Issued uniforms", "/hr-and-payroll/uniform-issued"],
      ["Returns", "/hr-and-payroll/uniform-returns"],
      ["Requests", "/hr-and-payroll/uniform-requests"],
      ["Replacements", "/hr-and-payroll/uniform-replacements"],
      ["Replacement due", "/hr-and-payroll/uniform-replacement-due"],
      ["Campaigns", "/hr-and-payroll/uniform-campaigns"],
      ["Analytics", "/hr-and-payroll/uniform-analytics"],
      ["Uniform settings", "/hr-and-payroll/uniform-settings"],
    ],
  },
  {
    label: "HR setup",
    items: [
      ["Organisation", "/hr-and-payroll/hr-setup-organisation"],
      ["Employer registration", "/hr-and-payroll/hr-setup-employer-registration"],
      ["Salary components", "/hr-and-payroll/hr-setup-salary-components"],
      ["Recruitment settings", "/hr-and-payroll/hr-setup-recruitment"],
      ["Onboarding setup", "/hr-and-payroll/hr-setup-onboarding"],
      ["Performance settings", "/hr-and-payroll/hr-setup-performance"],
      ["Leaving setup", "/hr-and-payroll/hr-setup-leaving"],
      ["PRO checklists", "/hr-and-payroll/hr-setup-pro-checklists"],
    ],
  },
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

const pointOfSaleNav = [
  { label: "Tills", href: "/point-of-sale", icon: Store },
  { label: "Receipts", href: "/point-of-sale/receipts", icon: FileText },
  { label: "Shifts", href: "/point-of-sale/shifts", icon: HistoryIcon },
  { label: "Layaways", href: "/point-of-sale/layaways", icon: Boxes },
  { label: "Return without a receipt", href: "/point-of-sale/returns", icon: TransferIcon },
  { label: "Bank and card offers", href: "/point-of-sale/card-offers", icon: PercentIcon },
  { label: "Till settings", href: "/point-of-sale/settings", icon: AdjustIcon },
  { label: "Analytics", href: "/point-of-sale/analytics", icon: Volume2 },
];

const ecommerceNav = [
  { label: "Online orders", href: "/e-commerce", icon: Grid2X2 },
  { label: "Store settings", href: "/e-commerce/settings", icon: AdjustIcon },
  { label: "Analytics", href: "/e-commerce/analytics", icon: Volume2 },
];

const accountingNav = [
  { label: "Customer balances", href: "/accounting", icon: Users },
  { label: "Customer receipts", href: "/accounting/receipts", icon: FileText },
  { label: "Customer refunds", href: "/accounting/refunds", icon: TransferIcon },
  { label: "Cheques", href: "/accounting/cheques", icon: ClipboardCheck },
  { label: "Card settlements", href: "/accounting/card-settlements", icon: CircleDollarSign },
  { label: "Bad debts", href: "/accounting/bad-debt", icon: AlertIcon },
  { label: "Supplier balances", href: "/accounting/payables", icon: Users },
  { label: "Bills", href: "/accounting/bills", icon: FileText },
  { label: "Supplier payments", href: "/accounting/payments", icon: CircleDollarSign },
  { label: "Supplier statements", href: "/accounting/supplier-statements", icon: FileText },
  { label: "Bank and cash", href: "/accounting/bank", icon: Landmark },
  { label: "Bank and cash transfers", href: "/accounting/transfers", icon: TransferIcon },
  { label: "Journal entries", href: "/accounting/journal", icon: ClipboardCheck },
  { label: "Chart of accounts", href: "/accounting/accounts", icon: Grid2X2 },
  { label: "Trial balance", href: "/accounting/trial-balance", icon: ListIcon },
  { label: "Profit and loss", href: "/accounting/profit-loss", icon: TrendingIcon },
  { label: "Balance sheet", href: "/accounting/balance-sheet", icon: ListIcon },
  { label: "VAT return", href: "/accounting/vat", icon: PercentIcon },
  { label: "Corporate tax report", href: "/accounting/corporate-tax", icon: FileText },
  { label: "Opening balances", href: "/accounting/opening", icon: UploadIcon },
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

const crmNav = [
  { label: "Customers", href: "/crm", icon: Users },
  { label: "Leads", href: "/crm/leads", icon: Users },
  { label: "Pipeline", href: "/crm/pipeline", icon: ListIcon },
  { label: "WhatsApp", href: "/crm/whatsapp", icon: MessageIcon },
  { label: "My planner", href: "/crm/activities", icon: CalendarIcon },
  { label: "Visits", href: "/crm/visits", icon: MapIcon },
  { label: "Needs attention", href: "/crm/attention", icon: AlertIcon },
  { label: "Cases and support tickets", href: "/crm/service", icon: ClipboardCheck },
  { label: "My team", href: "/crm/team", icon: Users },
  { label: "Call reports", href: "/crm/call-reports", icon: FileText },
  { label: "Stages", href: "/crm/stages", icon: ListIcon },
  { label: "Lead assignment", href: "/crm/assignment", icon: AdjustIcon },
  { label: "Sales hours", href: "/crm/sales-hours", icon: HistoryIcon },
  { label: "Lead response target", href: "/crm/response", icon: LightbulbIcon },
  { label: "Your ideal customer", href: "/crm/scoring", icon: TargetIcon },
  { label: "Website enquiry form", href: "/crm/web-form", icon: Grid2X2 },
  { label: "Integrations", href: "/crm/integrations", icon: TransferIcon },
  { label: "Analytics", href: "/crm/analytics", icon: Volume2 },
];

const websiteChatNav = [
  { label: "Conversations", href: "/website-chat", icon: ClipboardCheck },
  { label: "Bots", href: "/website-chat/bots", icon: Sparkles },
  { label: "Assignment rules", href: "/website-chat/rules", icon: AdjustIcon },
  { label: "Shortcuts", href: "/website-chat/shortcuts", icon: Grid2X2 },
  { label: "Analytics", href: "/website-chat/analytics", icon: Volume2 },
];

const fleetNav = [
  { label: "Dashboard", href: "/fleet", icon: LayoutDashboard },
  { label: "Waiting for me", href: "/fleet/approvals", icon: ClipboardCheck },
  { label: "Schedule", href: "/fleet/schedule", icon: CalendarIcon },
  { label: "Trip requests", href: "/fleet/trip-requests", icon: TransferIcon },
  { label: "Daily roster", href: "/fleet/roster", icon: HistoryIcon },
  { label: "Routes", href: "/fleet/routes", icon: MapIcon },
  { label: "Vehicles", href: "/fleet/vehicles", icon: Store },
  { label: "Drivers", href: "/fleet/drivers", icon: Users },
  { label: "Vendors", href: "/fleet/vendors", icon: Landmark },
  { label: "Contracts", href: "/fleet/contracts", icon: FileText },
  { label: "Expenses", href: "/fleet/expenses", icon: ReceiptText },
];

const learningNav = [
  { label: "Dashboard", href: "/learning", icon: LayoutDashboard },
  { label: "My learning", href: "/learning/my", icon: Award },
  { label: "Course catalogue", href: "/learning/catalogue", icon: BookOpen },
  { label: "Certificates", href: "/learning/certificates", icon: ClipboardCheck },
  { label: "Learning Score", href: "/learning/score", icon: Gauge },
  { label: "Team learning", href: "/learning/team", icon: Users },
  { label: "Courses", href: "/learning/courses", icon: BookOpen },
  { label: "Categories", href: "/learning/categories", icon: Grid2X2 },
  { label: "Assign courses", href: "/learning/assign", icon: ClipboardList },
  { label: "Assignments", href: "/learning/assignments", icon: ClipboardCheck },
  { label: "Certificate templates", href: "/learning/templates", icon: FileText },
  { label: "Compliance training", href: "/learning/compliance", icon: SlidersHorizontal },
  { label: "Settings", href: "/learning/settings", icon: Settings },
];

const auditNav = [
  { label: "Audits", href: "/compliance", icon: ClipboardCheck },
  { label: "Findings", href: "/compliance/findings", icon: AlertIcon },
  { label: "My actions", href: "/compliance/actions", icon: ClipboardCheck },
  { label: "Controls", href: "/compliance/controls", icon: AdjustIcon },
  { label: "Analytics", href: "/compliance/analytics", icon: Volume2 },
];

const assetsNav = [
  { label: "Asset register", href: "/assets", icon: Store },
  { label: "Depreciation", href: "/assets/depreciation", icon: TrendingIcon },
  { label: "Asset classes", href: "/assets/classes", icon: Grid2X2 },
  { label: "Analytics", href: "/assets/analytics", icon: Volume2 },
];

const documentsNav = [
  { label: "Overview", href: "/documents", icon: LayoutDashboard },
  { label: "Documents", href: "/documents/list", icon: FileText },
  { label: "Approval Flows", href: "/documents/flows", icon: AdjustIcon },
  { label: "My signature", href: "/documents/signature", icon: PenLine },
];

const legalNav = [
  { label: "Upcoming", href: "/legal", icon: LayoutDashboard },
  { label: "Contracts", href: "/legal/contracts", icon: FileText },
  { label: "Licences and permits", href: "/legal/licenses", icon: ClipboardCheck },
  { label: "Disputes and cases", href: "/legal/cases", icon: Gavel },
  { label: "Analytics", href: "/legal/analytics", icon: Volume2 },
];

const expensesNav = [
  { label: "Expenses", href: "/expenses", icon: ReceiptText },
  { label: "Petty cash", href: "/expenses/petty-cash", icon: CircleDollarSign },
  { label: "Analytics", href: "/expenses/analytics", icon: Volume2 },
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

function MessageIcon({ size = 13 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 4h18v13H7l-4 4V4z" strokeWidth="2"/></svg>;
}

function MapIcon({ size = 13 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 21s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="9" r="2"/></svg>;
}

function TargetIcon({ size = 13 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>;
}

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const [expandedHrGroups, setExpandedHrGroups] = useState<Set<string>>(
    () => new Set(hrGroups.map((group) => group.label)),
  );
  const analyticsActive = pathname.startsWith("/analytics");
  const productsActive = pathname.startsWith("/products");
  const inventoryActive = pathname.startsWith("/inventory");
  const purchasingActive = pathname.startsWith("/purchasing");
  const salesActive = pathname.startsWith("/sales");
  const posActive = pathname.startsWith("/point-of-sale");
  const ecommerceActive = pathname.startsWith("/e-commerce");
  const accountingActive = pathname.startsWith("/accounting");
  const crmActive = pathname.startsWith("/crm");
  const marketingActive = pathname.startsWith("/marketing");
  const websiteChatActive = pathname.startsWith("/website-chat");
  const expensesActive = pathname.startsWith("/expenses");
  const fleetActive = pathname.startsWith("/fleet");
  const learningActive = pathname.startsWith("/learning");
  const complianceActive = pathname.startsWith("/compliance");
  const legalActive = pathname.startsWith("/legal");
  const assetsActive = pathname.startsWith("/assets");
  const documentsActive = pathname.startsWith("/documents");
  const hrActive = pathname.startsWith("/hr-and-payroll");
  const settingsActive = pathname.startsWith("/settings");
  const settingsLinkRef = useRef<HTMLAnchorElement>(null);
  const [settingsExpanded, setSettingsExpanded] = useState(settingsActive);
  const settingsMenuOpen = settingsActive && settingsExpanded;

  useEffect(() => {
    if (settingsActive) settingsLinkRef.current?.scrollIntoView({ block: "start" });
  }, [settingsActive]);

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
        className={`fixed inset-y-0 left-0 z-50 flex w-[240px] flex-col bg-[linear-gradient(180deg,#0b2e55,#061b33)] lg:translate-x-0 ${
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
                                : item.href === "/point-of-sale"
                                  ? posActive
                                  : item.href === "/e-commerce"
                                    ? ecommerceActive
                                    : item.href === "/accounting"
                                      ? accountingActive
                                      : item.href === "/crm"
                                        ? crmActive
                                        : item.href === "/marketing"
                                          ? marketingActive
                                          : item.href === "/website-chat"
                                            ? websiteChatActive
                                            : item.href === "/expenses"
                                              ? expensesActive
                                                : item.href === "/fleet"
                                                  ? fleetActive
                                                  : item.href === "/learning"
                                                    ? learningActive
                                                    : item.href === "/compliance"
                                                      ? complianceActive
                                                      : item.href === "/legal"
                                                        ? legalActive
                                                        : item.href === "/assets"
                                                          ? assetsActive
                                                          : item.href === "/documents"
                                                            ? documentsActive
                                                            : item.href === "/hr-and-payroll"
                                                              ? hrActive
                                                              : item.href === "/settings"
                                                                ? settingsActive
                                                                : false;
            return (
              <div key={item.label}>
                <Link
                  href={item.href ?? "#"}
                  ref={item.label === "Settings" ? settingsLinkRef : undefined}
                  onClick={(event) => {
                    if (item.label === "Settings" && settingsActive) {
                      event.preventDefault();
                      setSettingsExpanded((expanded) => !expanded);
                    } else if (!item.href) {
                      event.preventDefault();
                    } else {
                      if (item.label === "Settings") setSettingsExpanded(true);
                      onClose();
                    }
                  }}
                  aria-expanded={item.label === "Settings" ? settingsMenuOpen : undefined}
                  aria-controls={item.label === "Settings" && settingsMenuOpen ? "settings-subnav" : undefined}
                  className={`erp-main-link mb-[3px] flex h-[40px] w-full items-center gap-3 rounded-[5px] px-[10px] text-left text-[12px] ${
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
                  {item.label !== "Dashboard" && item.label !== "AI team" &&
                    (item.label === "Settings" && !settingsMenuOpen ? (
                      <ChevronRight size={13} className="ml-auto opacity-80" />
                    ) : (
                      <ChevronDown size={13} className="ml-auto opacity-80" />
                    ))}
                </Link>
                {item.label === "Settings" && settingsMenuOpen && (
                  <div
                    id="settings-subnav"
                    className="mb-2 ml-[10px] border-l border-[#1d3d43] pl-[10px]"
                  >
                    <Link
                      href="/settings"
                      onClick={onClose}
                      className={`erp-sub-link mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
                        pathname === "/settings"
                          ? "bg-[#1d3d43] text-white"
                          : "text-white hover:bg-[#0d3035]"
                      }`}
                    >
                      <SlidersHorizontal size={12} />
                      All settings
                    </Link>
                    {settingsNavigationItems.map((subitem) => {
                      const SubIcon = subitem.icon;
                      const subActive = pathname === `/settings/${subitem.slug}`;
                      return (
                        <Link
                          key={subitem.slug}
                          href={`/settings/${subitem.slug}`}
                          onClick={onClose}
                          aria-current={subActive ? "page" : undefined}
                          className={`erp-sub-link mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
                            subActive
                              ? "bg-[#1d3d43] text-white"
                              : "text-white hover:bg-[#0d3035]"
                          }`}
                        >
                          <SubIcon size={12} />
                          <span className="min-w-0 truncate">{subitem.title}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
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
                          className={`erp-sub-link mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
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
                          className={`erp-sub-link mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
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
                          className={`erp-sub-link mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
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
                          className={`erp-sub-link mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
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
                          className={`erp-sub-link mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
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
                {item.label === "Point of Sale" && posActive && (
                  <div className="mb-2 ml-[10px] border-l border-[#1d3d43] pl-[10px]">
                    {pointOfSaleNav.map((subitem) => {
                      const SubIcon = subitem.icon;
                      const subActive =
                        subitem.href === "/point-of-sale"
                          ? pathname === "/point-of-sale"
                          : pathname === subitem.href || pathname.startsWith(`${subitem.href}/`);
                      return (
                        <Link
                          key={subitem.href}
                          href={subitem.href}
                          onClick={onClose}
                          className={`erp-sub-link mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
                            subActive ? "bg-[#1d3d43] text-white" : "text-white hover:bg-[#0d3035]"
                          }`}
                        >
                          <SubIcon size={12} />{subitem.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
                {item.label === "E-commerce" && ecommerceActive && (
                  <div className="mb-2 ml-[10px] border-l border-[#1d3d43] pl-[10px]">
                    {ecommerceNav.map((subitem) => {
                      const SubIcon = subitem.icon;
                      const subActive =
                        subitem.href === "/e-commerce"
                          ? pathname === "/e-commerce"
                          : pathname === subitem.href || pathname.startsWith(`${subitem.href}/`);
                      return (
                        <Link key={subitem.href} href={subitem.href} onClick={onClose}
                          className={`erp-sub-link mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${subActive ? "bg-[#1d3d43] text-white" : "text-white hover:bg-[#0d3035]"}`}>
                          <SubIcon size={12} />{subitem.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
                {item.label === "Accounting" && accountingActive && (
                  <div className="mb-2 ml-[10px] border-l border-[#1d3d43] pl-[10px]">
                    {accountingNav.map((subitem) => {
                      const SubIcon = subitem.icon;
                      const subActive =
                        subitem.href === "/accounting"
                          ? pathname === "/accounting"
                          : pathname === subitem.href || pathname.startsWith(`${subitem.href}/`);
                      return (
                        <Link key={subitem.href} href={subitem.href} onClick={onClose}
                          className={`erp-sub-link mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${subActive ? "bg-[#1d3d43] text-white" : "text-white hover:bg-[#0d3035]"}`}>
                          <SubIcon size={12} />{subitem.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
                {item.label === "CRM" && crmActive && (
                  <div className="mb-2 ml-[10px] border-l border-[#1d3d43] pl-[10px]">
                    {crmNav.map((subitem) => {
                      const SubIcon = subitem.icon;
                      const subActive =
                        subitem.href === "/crm"
                          ? pathname === "/crm"
                          : pathname === subitem.href || pathname.startsWith(`${subitem.href}/`);
                      return (
                        <Link key={subitem.href} href={subitem.href} onClick={onClose}
                          className={`erp-sub-link mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
                            subActive ? "bg-[#1d3d43] text-white" : "text-white hover:bg-[#0d3035]"
                          }`}>
                          <SubIcon size={12} />
                          <span className="min-w-0 flex-1 truncate whitespace-nowrap">{subitem.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
                {item.label === "Marketing" && marketingActive && (
                  <div className="mb-2 ml-[10px] border-l border-[#1d3d43] pl-[10px]">
                    {marketingNav.map((subitem) => {
                      const SubIcon = subitem.icon;
                      const subActive =
                        subitem.href === "/marketing"
                          ? pathname === "/marketing"
                          : pathname === subitem.href || pathname.startsWith(`${subitem.href}/`);
                      return (
                        <Link
                          key={subitem.href}
                          href={subitem.href}
                          onClick={onClose}
                          className={`erp-sub-link mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
                            subActive
                              ? "bg-[#1d3d43] text-white"
                              : "text-white hover:bg-[#0d3035]"
                          }`}
                        >
                          <SubIcon size={12} />
                          <span className="min-w-0 flex-1 truncate whitespace-nowrap">
                            {subitem.label}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}
                {item.label === "Legal" && legalActive && (
                  <div className="mb-2 ml-[10px] border-l border-[#1d3d43] pl-[10px]">
                    {legalNav.map((subitem) => {
                      const SubIcon = subitem.icon;
                      const subActive =
                        subitem.href === "/legal"
                          ? pathname === "/legal"
                          : pathname === subitem.href || pathname.startsWith(`${subitem.href}/`);
                      return (
                        <Link
                          key={subitem.href}
                          href={subitem.href}
                          onClick={onClose}
                          className={`erp-sub-link mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
                            subActive ? "bg-[#1d3d43] text-white" : "text-white hover:bg-[#0d3035]"
                          }`}
                        >
                          <SubIcon size={12} />
                          <span className="min-w-0 flex-1 truncate whitespace-nowrap">{subitem.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
                {item.label === "Internal Audit" && complianceActive && (
                  <div className="mb-2 ml-[10px] border-l border-[#1d3d43] pl-[10px]">
                    {auditNav.map((subitem) => {
                      const SubIcon = subitem.icon;
                      const subActive =
                        subitem.href === "/compliance"
                          ? pathname === "/compliance" || pathname.startsWith("/compliance/audits")
                          : pathname === subitem.href || pathname.startsWith(`${subitem.href}/`);
                      return (
                        <Link
                          key={subitem.href}
                          href={subitem.href}
                          onClick={onClose}
                          className={`erp-sub-link mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
                            subActive ? "bg-[#1d3d43] text-white" : "text-white hover:bg-[#0d3035]"
                          }`}
                        >
                          <SubIcon size={12} />
                          <span className="min-w-0 flex-1 truncate whitespace-nowrap">{subitem.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
                {item.label === "E-learning" && learningActive && (
                  <div className="mb-2 ml-[10px] border-l border-[#1d3d43] pl-[10px]">
                    {learningNav.map((subitem) => {
                      const SubIcon = subitem.icon;
                      const subActive =
                        subitem.href === "/learning"
                          ? pathname === "/learning"
                          : pathname === subitem.href ||
                            pathname.startsWith(`${subitem.href}/`);
                      return (
                        <Link
                          key={subitem.href}
                          href={subitem.href}
                          onClick={onClose}
                          className={`erp-sub-link mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
                            subActive
                              ? "bg-[#1d3d43] text-white"
                              : "text-white hover:bg-[#0d3035]"
                          }`}
                        >
                          <SubIcon size={12} />
                          <span className="min-w-0 flex-1 truncate whitespace-nowrap">
                            {subitem.label}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}
                {item.label === "Fleet Management" && fleetActive && (
                  <div className="mb-2 ml-[10px] border-l border-[#1d3d43] pl-[10px]">
                    {fleetNav.map((subitem) => {
                      const SubIcon = subitem.icon;
                      const subActive =
                        subitem.href === "/fleet"
                          ? pathname === "/fleet"
                          : pathname === subitem.href ||
                            pathname.startsWith(`${subitem.href}/`);
                      return (
                        <Link
                          key={subitem.href}
                          href={subitem.href}
                          onClick={onClose}
                          className={`erp-sub-link mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
                            subActive
                              ? "bg-[#1d3d43] text-white"
                              : "text-white hover:bg-[#0d3035]"
                          }`}
                        >
                          <SubIcon size={12} />
                          <span className="min-w-0 flex-1 truncate whitespace-nowrap">
                            {subitem.label}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}
                {item.label === "Expense Management" && expensesActive && (
                  <div className="mb-2 ml-[10px] border-l border-[#1d3d43] pl-[10px]">
                    {expensesNav.map((subitem) => {
                      const SubIcon = subitem.icon;
                      const subActive =
                        subitem.href === "/expenses"
                          ? pathname === "/expenses" || pathname === "/expenses/new"
                          : pathname === subitem.href ||
                            pathname.startsWith(`${subitem.href}/`);
                      return (
                        <Link
                          key={subitem.href}
                          href={subitem.href}
                          onClick={onClose}
                          className={`erp-sub-link mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
                            subActive
                              ? "bg-[#1d3d43] text-white"
                              : "text-white hover:bg-[#0d3035]"
                          }`}
                        >
                          <SubIcon size={12} />
                          <span className="min-w-0 flex-1 truncate whitespace-nowrap">
                            {subitem.label}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}
                {item.label === "Website chat" && websiteChatActive && (
                  <div className="mb-2 ml-[10px] border-l border-[#1d3d43] pl-[10px]">
                    {websiteChatNav.map((subitem) => {
                      const SubIcon = subitem.icon;
                      const subActive =
                        subitem.href === "/website-chat"
                          ? pathname === "/website-chat"
                          : pathname === subitem.href ||
                            pathname.startsWith(`${subitem.href}/`);
                      return (
                        <Link
                          key={subitem.href}
                          href={subitem.href}
                          onClick={onClose}
                          className={`erp-sub-link mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
                            subActive
                              ? "bg-[#1d3d43] text-white"
                              : "text-white hover:bg-[#0d3035]"
                          }`}
                        >
                          <SubIcon size={12} />
                          <span className="min-w-0 flex-1 truncate whitespace-nowrap">
                            {subitem.label}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}
                {item.label === "Document Management" && documentsActive && (
                  <div className="mb-2 ml-[10px] border-l border-[#1d3d43] pl-[10px]">
                    {documentsNav.map((subitem) => {
                      const SubIcon = subitem.icon;
                      const subActive =
                        subitem.href === "/documents"
                          ? pathname === "/documents"
                          : pathname === subitem.href || pathname.startsWith(`${subitem.href}/`);
                      return (
                        <Link
                          key={subitem.href}
                          href={subitem.href}
                          onClick={onClose}
                          className={`erp-sub-link mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
                            subActive ? "bg-[#1d3d43] text-white" : "text-white hover:bg-[#0d3035]"
                          }`}
                        >
                          <SubIcon size={12} />
                          <span className="min-w-0 flex-1 truncate whitespace-nowrap">{subitem.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
                {item.label === "Fixed Assets" && assetsActive && (
                  <div className="mb-2 ml-[10px] border-l border-[#1d3d43] pl-[10px]">
                    {assetsNav.map((subitem) => {
                      const SubIcon = subitem.icon;
                      const subActive =
                        subitem.href === "/assets"
                          ? pathname === "/assets"
                          : pathname === subitem.href || pathname.startsWith(`${subitem.href}/`);
                      return (
                        <Link
                          key={subitem.href}
                          href={subitem.href}
                          onClick={onClose}
                          className={`erp-sub-link mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
                            subActive ? "bg-[#1d3d43] text-white" : "text-white hover:bg-[#0d3035]"
                          }`}
                        >
                          <SubIcon size={12} />
                          <span className="min-w-0 flex-1 truncate whitespace-nowrap">{subitem.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
                {item.label === "HR and Payroll" && hrActive && (
                  <div className="mb-2 ml-[10px] border-l border-[#1d3d43] pl-[10px]">
                    <Link
                      href="/hr-and-payroll"
                      onClick={onClose}
                      className={`erp-sub-link mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
                        pathname === "/hr-and-payroll"
                          ? "bg-[#1d3d43] text-white"
                          : "text-white hover:bg-[#0d3035]"
                      }`}
                    >
                      <LayoutDashboard size={12} />
                      <span className="min-w-0 flex-1 truncate whitespace-nowrap">Overview</span>
                    </Link>
                    {hrGroups.map((group) => {
                      const expanded = expandedHrGroups.has(group.label);
                      return (
                        <div key={group.label}>
                          <button
                            type="button"
                            onClick={() => {
                              setExpandedHrGroups((current) => {
                                const next = new Set(current);
                                if (next.has(group.label)) next.delete(group.label);
                                else next.add(group.label);
                                return next;
                              });
                            }}
                            className="mt-2 flex h-[29px] w-full items-center px-2 text-left text-[8px] font-semibold uppercase tracking-[0.08em] text-[#789096]"
                          >
                            <span>{group.label}</span>
                            <span className="ml-auto">{group.items.length}</span>
                            <ChevronDown
                              size={12}
                              className={`ml-1 ${expanded ? "rotate-0" : "-rotate-90"}`}
                            />
                          </button>
                          {expanded && group.items.map(([label, href]) => {
                            const subActive =
                              href === "/hr-and-payroll/leave-attendance"
                                ? pathname.startsWith("/hr-and-payroll/leave") ||
                                  pathname === "/hr-and-payroll/attendance" ||
                                  pathname === "/hr-and-payroll/rota" ||
                                  pathname === "/hr-and-payroll/overtime" ||
                                  pathname === "/hr-and-payroll/holiday-calendar" ||
                                  pathname === "/hr-and-payroll/shifts" ||
                                  pathname === "/hr-and-payroll/attendance-rules"
                                : href === "/hr-and-payroll/job-requisitions"
                                  ? pathname === href || pathname === "/hr-and-payroll/new-job-requisition"
                                  : pathname === href || pathname.startsWith(`${href}/`);
                            return (
                              <Link
                                key={href}
                                href={href}
                                onClick={onClose}
                                className={`erp-sub-link mb-[2px] flex h-[31px] items-center gap-2 rounded-[4px] px-2 text-[11px] ${
                                  subActive
                                    ? "bg-[#1d3d43] text-white"
                                    : "text-white hover:bg-[#0d3035]"
                                }`}
                              >
                                <span className="size-3 shrink-0 rounded-[3px] border border-[#789096]/50" />
                                <span className="min-w-0 flex-1 truncate whitespace-nowrap">{label}</span>
                              </Link>
                            );
                          })}
                        </div>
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
  const [openMenu, setOpenMenu] = useState<"profile" | "workspace" | "ask" | null>(null);
  const [askOpen, setAskOpen] = useState(false);
  return (
    <header className="fixed left-0 right-0 top-0 z-30 flex h-[48px] items-center border-b border-[#15363b] bg-[#09262b] px-3 lg:left-[240px]">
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
      <div className="relative ml-auto flex items-center gap-4 text-[#9db1b5]">
        <Link href="/settings" aria-label="Settings" className="grid size-7 place-items-center">
          <Settings size={16} />
        </Link>
        <button type="button" aria-label="Ask MISBA" onClick={() => setAskOpen((open) => !open)} className="grid size-7 place-items-center">
          <Sparkles size={16} />
        </button>
        <Link href="/notifications" aria-label="Notifications" className="relative grid size-7 place-items-center">
          <Bell size={16} />
          <span className="absolute right-0 top-0 size-2 rounded-full bg-[#ff4c3d]" />
        </Link>
        <button className="grid size-[30px] place-items-center rounded-[7px] bg-[#ff4c3d]">
          <Store size={16} />
        </button>
        <button type="button" onClick={() => setOpenMenu(openMenu === "workspace" ? null : "workspace")} className="flex h-[30px] items-center gap-2 rounded-[6px] bg-[#114552] px-2 text-[11px]">
          Retail <span className="rounded bg-[#ffa300] px-1 text-[9px] font-semibold">TRIAL</span>
          <ChevronDown size={12} />
        </button>
        <button type="button" onClick={() => setOpenMenu(openMenu === "profile" ? null : "profile")} className="flex items-center gap-2">
          <span className="grid size-[28px] place-items-center rounded-full bg-[#7259dd] text-[11px] font-semibold">
            S
          </span>
          <span className="hidden text-[12px] text-[#dae4e6] xl:inline">Shankar</span>
          <ChevronDown size={12} />
        </button>

        {openMenu === "profile" && (
          <div className="absolute right-0 top-[38px] z-[80] w-[210px] rounded-[7px] border border-[#1d3d43] bg-[#08252a] py-1 shadow-2xl">
            {["My learning","My transport","My profile","My clearances","My KPIs","My performance","My joining tasks","My interviews","My leave & attendance","Change password"].map((item) => (
              <button key={item} type="button" className="flex h-[31px] w-full items-center px-3 text-left text-[10px] text-[#dce5e6] hover:bg-[#0d3035]">{item}</button>
            ))}
            <div className="my-1 border-t border-[#15383d]" />
            <button type="button" className="flex h-[31px] w-full items-center px-3 text-left text-[10px] text-[#ffaaa2] hover:bg-[#0d3035]">Sign out</button>
          </div>
        )}
        {openMenu === "workspace" && (
          <div className="absolute right-[44px] top-[38px] z-[80] w-[220px] rounded-[7px] border border-[#1d3d43] bg-[#08252a] p-2 shadow-2xl">
            <p className="text-[9px] text-[#789096]">Workspace</p>
            <button type="button" className="mt-2 flex h-[32px] w-full items-center rounded-[4px] bg-[#1d3d43] px-2 text-[10px]">Retail · Trial</button>
          </div>
        )}
        {askOpen && (
          <div className="fixed bottom-4 right-4 z-[90] flex h-[510px] w-[330px] flex-col rounded-[8px] border border-[#1d3d43] bg-[#08252a] shadow-2xl max-sm:bottom-0 max-sm:right-0 max-sm:h-[70vh] max-sm:w-full">
            <header className="flex h-[48px] shrink-0 items-center border-b border-[#15383d] px-3">
              <span className="grid size-7 place-items-center rounded-full bg-[#7259dd] text-white"><Sparkles size={14} /></span>
              <div className="ml-2"><p className="text-[10px] font-semibold text-white">Ask MISBA</p></div>
              <button type="button" onClick={() => setAskOpen(false)} aria-label="Close assistant" className="ml-auto text-[16px]">×</button>
            </header>
            <div className="flex-1 overflow-y-auto p-3 text-[9px]">
              <p className="text-[#789096]">Ask MISBA questions about sales, stock, customers, money, your tasks or how to do something in MISBA.</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {["What is a waiting for me?","What is the last sale?","Sales this month","Yesterday's sales","Download today's PDF","Best sellers this month","What went wrong this month?","Who owes us money?"].map((item) => (
                  <button key={item} type="button" className="min-h-[42px] rounded-[5px] border border-[#1d3d43] px-2 text-left text-[8px]">{item}</button>
                ))}
              </div>
            </div>
            <div className="flex gap-2 border-t border-[#15383d] p-3">
              <input placeholder="Ask anything..." className="h-[34px] min-w-0 flex-1 rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[9px] text-white" />
              <button type="button" className="grid size-[34px] place-items-center rounded-[5px] bg-[#4bad4b]">↑</button>
            </div>
          </div>
        )}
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
      <main className="min-h-screen pt-[48px] lg:ml-[240px]">{children}</main>
    </div>
  );
}
