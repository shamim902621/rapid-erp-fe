import {
  readSettingsStorageSnapshot,
  roleDirectoryStorageKey,
  settingsStorageErrorPrefix,
} from "./settings-storage";

export const permissionGroups = [
  {
    title: "Settings",
    permissions: [
      { id: "settings.read", label: "View settings", description: "Open configuration pages without changing values." },
      { id: "settings.manage", label: "Update company settings", description: "Change company profile, locations, taxes, currencies, and approvals." },
      { id: "settings.customize", label: "Customize the workspace", description: "Manage feature switches, fields, workflows, page layouts, and templates." },
    ],
  },
  {
    title: "Users",
    permissions: [
      { id: "users.read", label: "View users", description: "See the team directory and assigned roles." },
      { id: "users.manage", label: "Manage users and roles", description: "Add people and change their access, locations, and team details." },
    ],
  },
  {
    title: "Audit log",
    permissions: [
      { id: "audit.read", label: "View the audit log", description: "Review recorded changes and who made them." },
    ],
  },
  {
    title: "Integrations",
    permissions: [
      { id: "integrations.read", label: "View integrations", description: "See connected services, API keys, and webhooks." },
      { id: "integrations.manage", label: "Manage integrations", description: "Connect services and maintain API keys and webhooks." },
    ],
  },
  {
    title: "Products",
    permissions: [
      { id: "products.read", label: "View products", description: "See the catalogue, product prices, and labels." },
      { id: "products.write", label: "Add and edit products", description: "Change product details, variants, barcodes, and imports." },
      { id: "prices.write", label: "Change prices", description: "Edit price lists, promotions, and tax-inclusive pricing." },
    ],
  },
  {
    title: "Inventory",
    permissions: [
      { id: "inventory.read", label: "View stock", description: "See current quantities, stock history, and documents." },
      { id: "inventory.adjust", label: "Adjust stock", description: "Post adjustments and opening stock." },
      { id: "inventory.transfer", label: "Transfer stock", description: "Send stock between company locations." },
      { id: "inventory.count", label: "Count stock", description: "Create and post stock counts." },
      { id: "inventory.manage", label: "Configure stock", description: "Manage bins, reorder levels, and stock settings." },
    ],
  },
  {
    title: "Purchasing",
    permissions: [
      { id: "purchasing.read", label: "View purchasing", description: "See suppliers, orders, receipts, and supplier invoices." },
      { id: "purchasing.write", label: "Create purchases", description: "Maintain suppliers, supplier prices, and purchase orders." },
      { id: "purchasing.approve", label: "Approve purchases", description: "Approve purchase orders and resolve invoice differences." },
      { id: "purchasing.receive", label: "Receive goods", description: "Record receipts, landed costs, and supplier returns." },
      { id: "purchasing.invoice", label: "Manage supplier invoices", description: "Record and post supplier invoices." },
      { id: "purchasing.request", label: "Request items", description: "Submit purchase requests for review." },
      { id: "purchasing.finance", label: "Manage trade finance", description: "Record letters of credit, import loans, and settlements." },
    ],
  },
  {
    title: "Customers",
    permissions: [
      { id: "customers.read", label: "View customers", description: "See customer profiles and their history." },
      { id: "customers.write", label: "Edit customers", description: "Create and update customer records and imports." },
      { id: "customers.all", label: "View all locations' customers", description: "See customer records across every location." },
      { id: "customers.analytics", label: "View customer analytics", description: "See purchasing, payment, and delivery insights." },
    ],
  },
  {
    title: "Sales",
    permissions: [
      { id: "sales.read", label: "View sales", description: "See quotations, orders, deliveries, and invoices." },
      { id: "sales.write", label: "Create sales", description: "Create orders and maintain selling terms." },
      { id: "sales.approve", label: "Approve sales", description: "Approve orders that need company or credit-limit review." },
      { id: "sales.deliver", label: "Manage deliveries", description: "Prepare delivery notes and coordinate delivery schedules." },
      { id: "sales.invoice", label: "Create invoices", description: "Create tax invoices and credit notes." },
      { id: "sales.service", label: "Manage service tickets", description: "Handle after-sales and warranty requests." },
      { id: "sales.cases", label: "Configure sales cases", description: "Maintain case targets, queues, and intake rules." },
    ],
  },
  {
    title: "Point of Sale",
    permissions: [
      { id: "pos.sell", label: "Sell at the till", description: "Open a till and complete sales." },
      { id: "pos.refund", label: "Process refunds", description: "Handle returns and exchanges." },
      { id: "pos.discount", label: "Apply discounts", description: "Give till discounts within the user's limit." },
      { id: "pos.override", label: "Override till prices", description: "Enter a custom item price during a sale." },
      { id: "pos.shift.close", label: "Close shifts", description: "Count cash and close a till shift." },
      { id: "pos.reports", label: "View till figures", description: "See Point of Sale reports and summaries." },
      { id: "pos.staffSale", label: "Record staff purchases", description: "Record purchases charged to an employee." },
    ],
  },
  {
    title: "CRM",
    permissions: [
      { id: "crm.read", label: "View CRM", description: "See leads, deals, activities, and visits." },
      { id: "crm.write", label: "Work in CRM", description: "Create and update leads, deals, and activities." },
      { id: "crm.lists", label: "Maintain CRM lists", description: "Manage CRM lists and classification values." },
      { id: "crm.manage", label: "Configure CRM", description: "Manage sales stages, assignments, and CRM setup." },
      { id: "crm.reports", label: "View CRM reports", description: "Open CRM dashboards and reports." },
      { id: "crm.team", label: "Lead a sales team", description: "View and plan team activity and targets." },
      { id: "crm.backend", label: "Manage sales assignment", description: "Manage lead assignment and sales-team rules." },
    ],
  },
  {
    title: "Marketing",
    permissions: [
      { id: "marketing.read", label: "View marketing", description: "See campaigns, segments, consent, and media." },
      { id: "marketing.write", label: "Create campaigns", description: "Create posts, segments, and campaign content." },
      { id: "marketing.approve", label: "Approve campaigns", description: "Review campaigns before they are published." },
      { id: "marketing.ads", label: "Manage paid ads", description: "Manage advertising budgets and campaigns." },
      { id: "marketing.connect", label: "Connect marketing accounts", description: "Connect social media and messaging accounts." },
    ],
  },
  {
    title: "Online store",
    permissions: [
      { id: "ecommerce.read", label: "View online orders", description: "See orders placed through the online store." },
      { id: "ecommerce.manage", label: "Manage online store", description: "Change store settings, delivery, and collection options." },
    ],
  },
  {
    title: "Company records",
    permissions: [
      { id: "records.read", label: "View company records", description: "See records created for the company." },
      { id: "records.write", label: "Edit company records", description: "Create and update company records." },
    ],
  },
  {
    title: "Accounting",
    permissions: [
      { id: "accounting.read", label: "View the books", description: "See ledgers, balances, statements, and reports." },
      { id: "accounting.post", label: "Post entries", description: "Create and post accounting entries." },
      { id: "accounting.close", label: "Close periods", description: "Lock accounting periods and year-end dates." },
      { id: "accounting.manage", label: "Manage the chart of accounts", description: "Maintain accounts and posting rules." },
      { id: "vat.file", label: "File tax returns", description: "Record and submit tax-return information." },
    ],
  },
  {
    title: "Fixed assets",
    permissions: [
      { id: "assets.read", label: "View fixed assets", description: "See the asset register and depreciation." },
      { id: "assets.write", label: "Edit fixed assets", description: "Create and update asset records." },
      { id: "assets.depreciate", label: "Run depreciation", description: "Calculate and post depreciation." },
      { id: "assets.dispose", label: "Dispose of assets", description: "Record asset disposals and write-offs." },
    ],
  },
  {
    title: "Documents",
    permissions: [
      { id: "documents.read", label: "View documents", description: "See documents assigned to the user." },
      { id: "documents.write", label: "Raise documents", description: "Create and send documents for approval." },
      { id: "documents.manage", label: "Manage documents", description: "Maintain approval flows and document settings." },
    ],
  },
  {
    title: "Legal",
    permissions: [
      { id: "legal.read", label: "View legal records", description: "See contracts, licences, and related files." },
      { id: "legal.write", label: "Edit legal records", description: "Create and update legal documents." },
      { id: "legal.approve", label: "Approve contracts", description: "Approve contracts before signing." },
      { id: "legal.cases", label: "Manage legal cases", description: "See and manage disputes and court cases." },
    ],
  },
  {
    title: "Internal audit",
    permissions: [
      { id: "compliance.read", label: "View internal audits", description: "See assigned audits, findings, and controls." },
      { id: "compliance.write", label: "Perform audit work", description: "Plan audits, run tests, and verify findings." },
    ],
  },
  {
    title: "HR and payroll",
    permissions: [
      { id: "hr.read", label: "View people", description: "See employee records at permitted locations." },
      { id: "hr.write", label: "Edit people", description: "Maintain employee details, contracts, and documents." },
      { id: "hr.pay", label: "Manage payroll", description: "View and process salary and payroll details." },
      { id: "hr.manage", label: "Configure HR", description: "Manage HR settings, schedules, and leave types." },
      { id: "hr.approve", label: "Approve leave", description: "Approve leave requests." },
      { id: "hr.recruit", label: "Manage recruitment", description: "Work with requisitions and candidate stages." },
    ],
  },
  {
    title: "E-learning",
    permissions: [
      { id: "learning.learn", label: "Take courses", description: "Open assigned courses and personal results." },
      { id: "learning.manage", label: "Manage courses", description: "Maintain course content and packages." },
      { id: "learning.assign", label: "Assign courses", description: "Assign or cancel courses for team members." },
      { id: "learning.certify", label: "Manage certificates", description: "Issue or revoke course certificates." },
      { id: "learning.score", label: "Manage scoring rules", description: "Maintain scoring settings and exports." },
      { id: "learning.team", label: "View team learning", description: "See course progress for reporting team members." },
      { id: "learning.settings", label: "Configure learning", description: "Manage compliance training and reminders." },
    ],
  },
  {
    title: "Fleet",
    permissions: [
      { id: "fleet.read", label: "View fleet", description: "See vehicles, drivers, vendors, routes, and trips." },
      { id: "fleet.manage", label: "Manage fleet", description: "Maintain fleet records, contracts, and routes." },
      { id: "fleet.dispatch", label: "Allocate vehicles", description: "Assign vehicles and manage daily routes." },
      { id: "fleet.book", label: "Book trips", description: "Submit trip requests." },
      { id: "fleet.hr", label: "Arrange employee transport", description: "Manage employee transport requests." },
      { id: "fleet.self", label: "View personal transport", description: "View the user's own transport bookings." },
      { id: "fleet.costs", label: "View fleet costs", description: "See fleet costs and estimates." },
      { id: "fleet.flows", label: "Configure transport approvals", description: "Maintain trip approval flows." },
    ],
  },
  {
    title: "Expense management",
    permissions: [
      { id: "expenses.read", label: "View expenses", description: "See permitted expense records and reports." },
      { id: "expenses.submit", label: "Record personal expenses", description: "Submit expense claims for the user." },
      { id: "expenses.write", label: "Record expenses for others", description: "Create and update other people's expense claims." },
      { id: "expenses.approve", label: "Approve expenses", description: "Approve expense claims." },
      { id: "expenses.pay", label: "Pay expenses", description: "Mark approved expenses as paid." },
      { id: "expenses.manage", label: "Manage expense categories", description: "Maintain expense categories." },
    ],
  },
  {
    title: "Petty cash",
    permissions: [
      { id: "pettycash.read", label: "View petty cash", description: "See petty cash boxes, vouchers, and counts." },
      { id: "pettycash.use", label: "Use a petty cash box", description: "Record vouchers and cash movements." },
      { id: "pettycash.approve", label: "Approve petty cash", description: "Review petty cash activity for approval." },
      { id: "pettycash.manage", label: "Manage petty cash", description: "Maintain cash boxes, limits, and top-ups." },
    ],
  },
  {
    title: "Accommodation",
    permissions: [
      { id: "accommodation.read", label: "View accommodation", description: "See properties, rooms, and allocations." },
      { id: "accommodation.write", label: "Manage accommodation records", description: "Maintain properties, rooms, and occupancy records." },
      { id: "accommodation.allocate", label: "Allocate beds", description: "Assign beds and record movements." },
      { id: "accommodation.approve", label: "Approve accommodation requests", description: "Approve accommodation requests." },
      { id: "accommodation.maintain", label: "Manage maintenance", description: "Track work orders and accommodation inspections." },
      { id: "accommodation.manage", label: "Configure accommodation", description: "Maintain accommodation settings and approval flows." },
      { id: "accommodation.costs", label: "View accommodation costs", description: "See rent, deposits, and related costs." },
      { id: "accommodation.override", label: "Override allocations", description: "Change an allocation without the usual approval steps." },
    ],
  },
  {
    title: "Uniform",
    permissions: [
      { id: "uniform.read", label: "View uniforms", description: "See uniform items, stock, and sizes." },
      { id: "uniform.write", label: "Manage uniform records", description: "Maintain uniform types and employee measurements." },
      { id: "uniform.stock", label: "Adjust uniform stock", description: "Record uniform stock changes." },
      { id: "uniform.configure", label: "Configure uniforms", description: "Manage uniform categories and replacement cycles." },
      { id: "uniform.allocate", label: "Issue uniforms", description: "Issue uniforms and record returns." },
      { id: "uniform.approve", label: "Approve uniform requests", description: "Approve employee uniform requests." },
    ],
  },
  {
    title: "Tasks",
    permissions: [
      { id: "tasks.use", label: "Use tasks", description: "Create tasks and work on tasks assigned to the user." },
      { id: "tasks.manage", label: "Manage all tasks", description: "Assign, edit, archive, and delete company tasks." },
    ],
  },
  {
    title: "Website chat",
    permissions: [
      { id: "chat.read", label: "View website chats", description: "See conversations assigned to the user or team." },
      { id: "chat.reply", label: "Reply to website chats", description: "Respond to visitors and hand off conversations." },
      { id: "chat.manage", label: "Manage website chat", description: "Configure chatbots, assignment rules, and conversations." },
    ],
  },
] as const;

export type PermissionId =
  (typeof permissionGroups)[number]["permissions"][number]["id"];

export type PermissionDefinition = {
  id: PermissionId;
  label: string;
  description: string;
};

export type PermissionGroup = {
  title: string;
  permissions: readonly PermissionDefinition[];
};

export type WorkspaceRole = {
  id: string;
  name: string;
  description: string;
  maxDiscount: string;
  permissions: PermissionId[];
  builtIn?: boolean;
};

export const allPermissionIds: PermissionId[] = permissionGroups.flatMap((group) =>
  group.permissions.map((permission) => permission.id),
);

export function isPermissionId(value: unknown): value is PermissionId {
  return (
    typeof value === "string" &&
    permissionGroups.some((group) =>
      group.permissions.some((permission) => permission.id === value),
    )
  );
}

function makeRole(
  id: string,
  name: string,
  description: string,
  permissions: PermissionId[],
  builtIn = false,
): WorkspaceRole {
  return { id, name, description, maxDiscount: "", permissions, ...(builtIn ? { builtIn } : {}) };
}

export const defaultRoles: WorkspaceRole[] = [
  makeRole("owner", "Owner", "Full workspace access.", allPermissionIds, true),
  makeRole("accountant", "Accountant", "Accounting, tax, and supplier finance.", [
    "accounting.read",
    "accounting.post",
    "accounting.close",
    "accounting.manage",
    "vat.file",
    "purchasing.read",
    "purchasing.invoice",
    "purchasing.finance",
    "sales.read",
    "sales.invoice",
    "customers.read",
    "documents.read",
    "audit.read",
  ]),
  makeRole("admin", "Admin", "Workspace setup and access administration.", [
    "settings.read",
    "settings.manage",
    "settings.customize",
    "users.read",
    "users.manage",
    "audit.read",
    "integrations.read",
    "integrations.manage",
  ]),
  makeRole("auditor", "Auditor", "Read-only access for finance and operations review.", [
    "audit.read",
    "compliance.read",
    "accounting.read",
    "sales.read",
    "purchasing.read",
    "inventory.read",
    "customers.read",
    "products.read",
    "documents.read",
  ]),
  makeRole("cashier", "Cashier", "Point of Sale transactions and customer look-up.", [
    "pos.sell",
    "pos.refund",
    "pos.discount",
    "pos.shift.close",
    "customers.read",
    "products.read",
    "inventory.read",
  ]),
  makeRole("expense-manager", "Expense Manager", "Expense review, approvals, and payment.", [
    "expenses.read",
    "expenses.submit",
    "expenses.write",
    "expenses.approve",
    "expenses.pay",
    "expenses.manage",
    "accounting.read",
    "pettycash.read",
    "pettycash.use",
    "pettycash.approve",
    "pettycash.manage",
  ]),
  makeRole("fleet-manager", "Fleet Manager", "Fleet records, dispatch, and trip approvals.", [
    "fleet.read",
    "fleet.manage",
    "fleet.dispatch",
    "fleet.book",
    "fleet.hr",
    "fleet.self",
    "fleet.costs",
    "fleet.flows",
  ]),
  makeRole("hr-manager", "HR Manager", "People records, payroll, and learning administration.", [
    "hr.read",
    "hr.write",
    "hr.pay",
    "hr.manage",
    "hr.approve",
    "hr.recruit",
    "learning.learn",
    "learning.manage",
    "learning.assign",
    "learning.certify",
    "learning.score",
    "learning.team",
    "learning.settings",
    "accommodation.read",
    "accommodation.write",
    "accommodation.allocate",
    "accommodation.approve",
    "accommodation.maintain",
    "accommodation.manage",
    "accommodation.costs",
    "uniform.read",
    "uniform.write",
    "uniform.stock",
    "uniform.configure",
    "uniform.allocate",
    "uniform.approve",
  ]),
  makeRole("hr-officer", "HR Officer", "Employee records, recruitment, and documents.", [
    "hr.read",
    "hr.write",
    "hr.recruit",
    "documents.read",
    "documents.write",
    "learning.learn",
    "learning.assign",
    "learning.team",
  ]),
  makeRole("internal-auditor", "Internal Auditor", "Audit activity and read-only business review.", [
    "audit.read",
    "compliance.read",
    "compliance.write",
    "accounting.read",
    "sales.read",
    "purchasing.read",
    "inventory.read",
    "customers.read",
    "products.read",
    "documents.read",
  ]),
  makeRole("marketing-manager", "Marketing Manager", "Campaigns, customer segments, and marketing channels.", [
    "marketing.read",
    "marketing.write",
    "marketing.approve",
    "marketing.ads",
    "marketing.connect",
    "customers.read",
    "customers.write",
    "customers.analytics",
    "crm.read",
    "crm.write",
    "crm.lists",
    "crm.reports",
    "ecommerce.read",
  ]),
  makeRole("sales-executive", "Sales Executive", "Customer relationships, orders, and deliveries.", [
    "sales.read",
    "sales.write",
    "sales.deliver",
    "sales.invoice",
    "sales.service",
    "customers.read",
    "customers.write",
    "customers.analytics",
    "crm.read",
    "crm.write",
    "products.read",
    "inventory.read",
    "pos.sell",
  ]),
  makeRole("store-manager", "Store Manager", "Store operations, stock, sales, and purchasing.", [
    "products.read",
    "products.write",
    "inventory.read",
    "inventory.adjust",
    "inventory.transfer",
    "inventory.count",
    "inventory.manage",
    "purchasing.read",
    "purchasing.write",
    "purchasing.receive",
    "purchasing.invoice",
    "customers.read",
    "customers.write",
    "sales.read",
    "sales.write",
    "sales.approve",
    "sales.deliver",
    "sales.invoice",
    "pos.sell",
    "pos.refund",
    "pos.discount",
    "pos.shift.close",
    "pos.reports",
    "hr.read",
    "pettycash.read",
    "pettycash.use",
  ]),
];

export function isWorkspaceRole(value: unknown): value is WorkspaceRole {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.name === "string" &&
    typeof candidate.description === "string" &&
    typeof candidate.maxDiscount === "string" &&
    Array.isArray(candidate.permissions) &&
    candidate.permissions.every(isPermissionId) &&
    (candidate.builtIn === undefined || typeof candidate.builtIn === "boolean")
  );
}

export function parseRolesSnapshot(snapshot: string) {
  if (!snapshot) return { roles: defaultRoles, error: null as string | null };
  if (snapshot.startsWith(settingsStorageErrorPrefix)) {
    return {
      roles: defaultRoles,
      error: `Could not load roles: ${snapshot.slice(settingsStorageErrorPrefix.length)}`,
    };
  }

  try {
    const parsed: unknown = JSON.parse(snapshot);
    if (!Array.isArray(parsed) || !parsed.every(isWorkspaceRole)) {
      throw new Error("The saved role list has an unexpected format.");
    }
    const roles = parsed as WorkspaceRole[];
    const ids = new Set<string>();
    const names = new Set<string>();
    for (const role of roles) {
      const normalizedName = role.name.trim().toLowerCase();
      if (!normalizedName || ids.has(role.id) || names.has(normalizedName)) {
        throw new Error("Role names and IDs must be unique and non-empty.");
      }
      ids.add(role.id);
      names.add(normalizedName);
    }
    if (!roles.some((role) => role.id === "owner" && role.builtIn)) {
      throw new Error("The built-in Owner role is missing.");
    }
    return { roles, error: null as string | null };
  } catch (error) {
    return {
      roles: defaultRoles,
      error: error instanceof Error ? error.message : "The saved role list could not be read.",
    };
  }
}

export function readRolesSnapshot() {
  return readSettingsStorageSnapshot(roleDirectoryStorageKey);
}

export function parseAssignedRoleCounts(
  snapshot: string,
  roles: WorkspaceRole[],
): { counts: Record<string, number>; error: string | null } {
  if (!snapshot) return { counts: {}, error: null };
  if (snapshot.startsWith(settingsStorageErrorPrefix)) {
    return {
      counts: {},
      error: `Could not load user counts: ${snapshot.slice(settingsStorageErrorPrefix.length)}`,
    };
  }

  try {
    const parsed: unknown = JSON.parse(snapshot);
    if (!Array.isArray(parsed)) throw new Error("The saved user list has an unexpected format.");
    const counts: Record<string, number> = {};
    for (const value of parsed) {
      if (typeof value !== "object" || value === null || Array.isArray(value)) continue;
      const user = value as Record<string, unknown>;
      const roleId =
        typeof user.roleId === "string"
          ? user.roleId
          : typeof user.role === "string"
            ? roles.find((role) => role.name === user.role)?.id
            : undefined;
      if (roleId) counts[roleId] = (counts[roleId] ?? 0) + 1;
    }
    return { counts, error: null };
  } catch (error) {
    return {
      counts: {},
      error: error instanceof Error ? error.message : "User counts could not be read.",
    };
  }
}
