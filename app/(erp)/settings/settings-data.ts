import {
  BadgeCheck,
  Bot,
  Briefcase,
  Calculator,
  CircleDollarSign,
  ClipboardCheck,
  FileText,
  Grid2X2,
  Hash,
  KeyRound,
  Layers,
  LayoutDashboard,
  List,
  Mail,
  Network,
  Plug,
  Send,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Store,
  Truck,
  Upload,
  Users,
  Webhook,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type SettingFieldType =
  | "text"
  | "email"
  | "number"
  | "tel"
  | "url"
  | "date"
  | "select"
  | "textarea"
  | "checkbox"
  | "repeatable";

export type SettingField = {
  key: string;
  label: string;
  type: SettingFieldType;
  defaultValue?: string | boolean | string[];
  options?: string[];
  placeholder?: string;
  helpText?: string;
  required?: boolean;
  disabled?: boolean;
  maxLength?: number;
  inputMode?: "text" | "numeric" | "decimal" | "email" | "tel" | "url" | "search";
  direction?: "ltr" | "rtl";
  entryType?: "email" | "tel";
  addLabel?: string;
};

export type SettingSection = {
  title: string;
  fields: SettingField[];
};

export type SettingItem = {
  title: string;
  description: string;
  slug: string;
  icon: LucideIcon;
  sections: SettingSection[];
};

export type SettingGroup = {
  title: string;
  items: SettingItem[];
};

const field = (
  label: string,
  type: SettingFieldType = "text",
  options?: string[],
  helpText?: string,
  config: Partial<Omit<SettingField, "key" | "label" | "type" | "options" | "helpText">> = {},
): SettingField => ({
  key: label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  label,
  type,
  ...(options ? { options } : {}),
  ...(helpText ? { helpText } : {}),
  ...config,
});

const section = (title: string, ...fields: SettingField[]): SettingSection => ({
  title,
  fields,
});

const settingsItem = (
  title: string,
  slug: string,
  icon: LucideIcon,
  description: string,
  ...sections: SettingSection[]
): SettingItem => ({ title, slug, icon, description, sections });

export const settingsGroups: SettingGroup[] = [
  {
    title: "Company",
    items: [
      settingsItem(
        "Company",
        "company",
        Settings,
        "Manage your organisation profile, contact channels, and regional defaults.",
        section(
          "Organisation profile",
          field("Registered business name", "text", undefined, undefined, { required: true }),
          field("Business name in Arabic", "text", undefined, undefined, { direction: "rtl" }),
          field("Trading name"),
          field("Business website", "url"),
          field("Company logo URL", "url"),
          field(
            "Business category",
            "select",
            [
              "General retail",
              "Food shop",
              "Apparel and footwear",
              "Consumer electronics",
              "Department store",
              "Home furnishings",
              "Kitchen design",
              "Flooring and tiles",
              "Bathroom fixtures",
              "Construction supplies",
            ],
            undefined,
            { defaultValue: "General retail" },
          ),
        ),
        section(
          "Tax and legal registration",
          field(
            "VAT account number",
            "text",
            undefined,
            "Enter the tax registration number issued to the business.",
            { inputMode: "numeric", maxLength: 20 },
          ),
          field("VAT registration active", "checkbox"),
          field(
            "Tax jurisdiction",
            "select",
            ["Mainland", "Free zone", "Designated zone"],
            undefined,
            { defaultValue: "Mainland" },
          ),
          field(
            "Emirate or region",
            "select",
            ["Abu Dhabi", "Ajman", "Dubai", "Fujairah", "Ras Al Khaimah", "Sharjah", "Umm Al Quwain"],
          ),
          field(
            "Legal registration type",
            "select",
            ["Trade licence", "Emirates ID", "Passport", "Cabinet decision", "Other"],
          ),
          field("Legal registration number"),
          field("Licensing authority"),
        ),
        section(
          "Contact details",
          field("Street and building"),
          field("Address in Arabic", "text", undefined, undefined, { direction: "rtl" }),
          field("City"),
          field("State or province"),
          field("Main telephone", "tel", undefined, undefined, { placeholder: "+971" }),
          field("Primary email", "email"),
          field(
            "Other telephone numbers",
            "repeatable",
            undefined,
            "Add separate contacts for teams such as sales, support, or accounts.",
            { entryType: "tel", addLabel: "Add a number", defaultValue: [] },
          ),
          field(
            "Other email addresses",
            "repeatable",
            undefined,
            "Add separate inboxes used by your business teams.",
            { entryType: "email", addLabel: "Add an email", defaultValue: [] },
          ),
        ),
        section(
          "Regional defaults",
          field(
            "Financial year begins",
            "select",
            [
              "January",
              "February",
              "March",
              "April",
              "May",
              "June",
              "July",
              "August",
              "September",
              "October",
              "November",
              "December",
            ],
            undefined,
            { defaultValue: "January" },
          ),
          field("Document language", "select", ["English", "Arabic", "English and Arabic"], undefined, {
            defaultValue: "English",
          }),
        ),
        section(
          "Electronic invoicing",
          field("E-invoice street and building"),
          field("E-invoice city"),
          field("Province outside the country"),
          field("E-invoice registration type", "select", [
            "Trade licence",
            "Emirates ID",
            "Passport",
            "Cabinet decision",
          ]),
          field("E-invoice registration number"),
          field("Registration issuing authority"),
          field(
            "Passport country code",
            "text",
            undefined,
            "Use the two-letter country code shown on the passport.",
            { maxLength: 2 },
          ),
          field(
            "Tax identification number",
            "text",
            undefined,
            "Enter the 10-digit identifier used for electronic invoices.",
            { inputMode: "numeric", maxLength: 10 },
          ),
          field(
            "Country",
            "select",
            ["United Arab Emirates", "Saudi Arabia", "India", "Other"],
            undefined,
            { defaultValue: "United Arab Emirates", disabled: true },
          ),
          field("Base currency", "select", ["AED", "SAR", "INR", "USD"], undefined, {
            defaultValue: "AED",
            disabled: true,
          }),
        ),
      ),
      settingsItem(
        "Branches & stores",
        "branches-stores",
        Store,
        "Create locations and choose the contact, time zone, and operating schedule for each.",
        section(
          "Location details",
          field("Location name"),
          field("Location code"),
          field("Location type", "select", ["Shop", "Warehouse", "Office", "Showroom"]),
          field("Parent location", "select", ["No parent", "Head office", "Main warehouse"]),
          field("Location manager"),
          field("Location status", "select", ["Open", "Temporarily closed", "Archived"]),
        ),
        section(
          "Contact and schedule",
          field("Street address"),
          field("Location email", "email"),
          field("Telephone", "tel"),
          field("Tax region", "select", ["Mainland", "Free zone", "Other"]),
          field("Time zone", "select", ["Asia/Dubai", "Asia/Riyadh", "Asia/Kolkata", "UTC"]),
          field("Opening days and hours", "textarea"),
          field("Closed dates", "textarea", undefined, "Add dates when this location will not operate."),
        ),
      ),
      settingsItem(
        "VAT codes",
        "vat-codes",
        Calculator,
        "Set tax labels and rates used by sales and purchasing documents.",
      ),
      settingsItem(
        "Currencies",
        "currencies",
        CircleDollarSign,
        "Choose the currencies your team can use and define how amounts are displayed.",
      ),
      settingsItem(
        "Modules",
        "modules",
        Grid2X2,
        "Review the business areas enabled for your workspace and their current availability.",
      ),
      settingsItem(
        "Numbering",
        "numbering",
        Hash,
        "Define number formats and starting sequences for business records.",
        section(
          "Sequence setup",
          field("Record type", "select", ["Invoice", "Quotation", "Purchase order", "Delivery note", "Receipt"]),
          field("Prefix"),
          field("Next sequence number", "number"),
          field("Minimum digits", "number"),
          field("Restart sequence", "select", ["Never", "Each year", "Each month"]),
          field("Include location code", "checkbox"),
          field("Include financial year", "checkbox"),
        ),
      ),
      settingsItem(
        "Documents",
        "documents",
        FileText,
        "Set the shared wording and presentation defaults used by printed documents.",
        section(
          "Document defaults",
          field("Document type", "select", ["Invoice", "Quotation", "Receipt", "Delivery note", "Purchase order"]),
          field("Header label"),
          field("Footer message", "textarea"),
          field("Payment instructions", "textarea"),
          field("Bank account label"),
          field("Show company logo", "checkbox"),
          field("Show tax breakdown", "checkbox"),
          field("Document language", "select", ["English", "Arabic", "English and Arabic"]),
        ),
      ),
      settingsItem(
        "Approval rules",
        "approval-rules",
        BadgeCheck,
        "Route requests to the right reviewers based on their type and value.",
        section(
          "Rule details",
          field("Rule name"),
          field("Request type", "select", ["Sales order", "Purchase order", "Payment", "Leave request", "Expense"]),
          field("Minimum amount", "number"),
          field("Maximum amount", "number"),
          field("Approver role", "select", ["Administrator", "Finance manager", "Department manager"]),
          field("Approval sequence", "select", ["One approver", "In order", "Any listed approver"]),
          field("Rule is active", "checkbox"),
        ),
      ),
      settingsItem(
        "Transportation",
        "transportation",
        Truck,
        "Configure delivery partners, service levels, and shipment tracking details.",
        section(
          "Carrier profile",
          field("Carrier name"),
          field("Service code"),
          field("Dispatch contact email", "email"),
          field("Tracking page URL", "url"),
          field("Default delivery fee", "number"),
          field("Offer this carrier at checkout", "checkbox"),
        ),
      ),
    ],
  },
  {
    title: "People and access",
    items: [
      settingsItem(
        "Users",
        "users",
        Users,
        "Manage team profiles, sign-in IDs, roles, and work locations.",
      ),
      settingsItem(
        "Roles & permissions",
        "roles-permissions",
        ShieldCheck,
        "Assign access to settings, business areas, and individual actions.",
      ),
      settingsItem(
        "Departments",
        "departments",
        Network,
        "Organise teams into departments for ownership, reporting, and approvals.",
      ),
      settingsItem(
        "Designations",
        "designations",
        Users,
        "Keep a consistent catalogue of job titles for team profiles.",
      ),
      settingsItem(
        "Audit log",
        "audit-log",
        ClipboardCheck,
        "Review recorded activity by date, person, or the area that changed.",
        section(
          "Activity filters",
          field("From date", "date"),
          field("To date", "date"),
          field("Team member", "select", ["Anyone", "Administrator", "Manager", "Staff"]),
          field("Area", "select", ["All areas", "Company", "Sales", "Inventory", "Access"]),
          field("Search activity"),
        ),
      ),
    ],
  },
  {
    title: "Make it work your way",
    items: [
      settingsItem(
        "Features",
        "features",
        SlidersHorizontal,
        "Turn optional workflows on or off to better fit the way your business operates.",
        section(
          "Available capabilities",
          field("Track stock by batch", "checkbox"),
          field("Use product sizes and colours", "checkbox"),
          field("Enable job orders", "checkbox"),
          field("Allow partial deliveries", "checkbox"),
          field("Track customer loyalty points", "checkbox"),
          field("Enable serial number tracking", "checkbox"),
        ),
      ),
      settingsItem(
        "Custom fields",
        "custom-fields",
        Settings,
        "Add extra data fields to the records your team works with.",
        section(
          "Field definition",
          field("Field label"),
          field("Applies to", "select", ["Products", "Customers", "Leads", "Suppliers"]),
          field("Input style", "select", ["Short text", "Long text", "Number", "Date", "Choice"]),
          field("Choice values", "textarea", undefined, "For choice fields, enter one option per line."),
          field("Required when creating a record", "checkbox"),
          field("Visible to all roles", "checkbox"),
        ),
      ),
      settingsItem(
        "Lists",
        "lists",
        List,
        "Manage reusable choices shown in forms, filters, and team workflows.",
        section(
          "List setup",
          field("List name"),
          field("Used by", "select", ["Customers", "Products", "Tasks", "Payments"]),
          field("List values", "textarea", undefined, "Enter one choice per line."),
          field("Allow team members to add choices", "checkbox"),
        ),
      ),
      settingsItem(
        "Automations",
        "automations",
        Workflow,
        "Describe a trigger and response for routine work you want handled automatically.",
        section(
          "Workflow",
          field("Automation name"),
          field("When this happens", "select", ["A record is created", "A status changes", "A date is reached"]),
          field("For record type", "select", ["Customer", "Lead", "Invoice", "Purchase order"]),
          field("Then perform", "select", ["Assign an owner", "Send a notification", "Update a field"]),
          field("Conditions", "textarea", undefined, "Add optional rules, one per line."),
          field("Automation is enabled", "checkbox"),
        ),
      ),
      settingsItem(
        "Record types",
        "record-types",
        Layers,
        "Create record templates with a distinct name, identifier, and required information.",
        section(
          "Record definition",
          field("Record type name"),
          field("Module", "select", ["Sales", "Purchasing", "CRM", "Inventory"]),
          field("Number sequence", "select", ["Default", "Orders", "Custom sequence"]),
          field("Fields to collect", "textarea", undefined, "Enter one field label per line."),
          field("Available to staff", "checkbox"),
        ),
      ),
      settingsItem(
        "Page layouts",
        "page-layouts",
        LayoutDashboard,
        "Choose which form sections appear for a selected team role.",
        section(
          "Layout profile",
          field("Layout name"),
          field("Form type", "select", ["Customer", "Product", "Sales order", "Supplier"]),
          field("Role", "select", ["Administrator", "Manager", "Staff", "Read only"]),
          field("Visible fields", "textarea", undefined, "Enter one field key per line."),
          field("Required fields", "textarea", undefined, "Enter one field key per line."),
        ),
      ),
      settingsItem(
        "Email templates",
        "email-templates",
        Mail,
        "Prepare reusable email content for common customer and supplier messages.",
        section(
          "Message content",
          field("Template name"),
          field("Used for", "select", ["Invoice", "Quotation", "Order update", "Welcome message"]),
          field("Email subject"),
          field("Message body", "textarea"),
          field("Include document attachment", "checkbox"),
        ),
      ),
    ],
  },
  {
    title: "Data and connections",
    items: [
      settingsItem(
        "Email",
        "email",
        Mail,
        "Set the sender details used when your team emails customers from the workspace.",
        section(
          "Mailbox connection",
          field("Provider", "select", ["Google Workspace", "Microsoft 365", "Other"]),
          field("Sender display name"),
          field("Reply-to address", "email"),
          field("Default signature", "textarea"),
          field("Use this mailbox for customer messages", "checkbox"),
        ),
      ),
      settingsItem(
        "Message providers",
        "message-providers",
        Plug,
        "Choose the delivery services available for email, text, and messaging workflows.",
        section(
          "Provider profile",
          field("Channel", "select", ["Email", "SMS", "WhatsApp"]),
          field("Provider name", "select", ["Workspace mail", "SMS gateway", "WhatsApp Business"]),
          field("Connection label"),
          field("Account reference"),
          field("Default sender"),
          field("Connection enabled", "checkbox"),
        ),
      ),
      settingsItem(
        "Sending accounts",
        "sending-accounts",
        Send,
        "Assign connected sender identities to the kinds of messages they can deliver.",
        section(
          "Sender assignment",
          field("Account name"),
          field("Message channel", "select", ["Email", "SMS", "WhatsApp"]),
          field("Used for", "select", ["Service messages", "Campaigns", "One-to-one replies"]),
          field("Sender address or number"),
          field("Primary sender for this channel", "checkbox"),
        ),
      ),
      settingsItem(
        "Data import",
        "data-import",
        Upload,
        "Set the record type and matching rules before bringing a spreadsheet into the workspace.",
        section(
          "Import setup",
          field("Records to import", "select", ["Products", "Customers", "Suppliers", "Opening balances"]),
          field("Import profile name"),
          field("Duplicate handling", "select", ["Skip matches", "Update matches", "Create all rows"]),
          field("Date format", "select", ["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"]),
          field("Import notes", "textarea"),
        ),
      ),
      settingsItem(
        "Data cleaning",
        "data-cleaning",
        ClipboardCheck,
        "Choose the checks to run when reviewing contact and catalogue information.",
        section(
          "Review checks",
          field("Check records", "select", ["Customers", "Leads", "Suppliers", "Products"]),
          field("Find duplicate email addresses", "checkbox"),
          field("Standardise telephone numbers", "checkbox"),
          field("Flag missing names", "checkbox"),
          field("Flag invalid web addresses", "checkbox"),
          field("Review date", "date"),
        ),
      ),
      settingsItem(
        "Integrations",
        "integrations",
        Plug,
        "Describe an external system and the information it is allowed to exchange.",
        section(
          "Integration profile",
          field("Connection name"),
          field("System type", "select", ["Accounting", "Online store", "Payment service", "Other"]),
          field("Data direction", "select", ["Receive data", "Send data", "Two-way"]),
          field("Sync schedule", "select", ["Manual", "Hourly", "Daily"]),
          field("External account reference"),
          field("Integration enabled", "checkbox"),
        ),
      ),
      settingsItem(
        "API keys",
        "api-keys",
        KeyRound,
        "Label API access credentials and restrict them to the integrations that need them.",
        section(
          "Credential details",
          field("Key label"),
          field("Connected application"),
          field("Access scope", "select", ["Read only", "Read and write", "Custom"]),
          field("Expires on", "date"),
          field("Key enabled", "checkbox"),
        ),
      ),
      settingsItem(
        "Webhooks",
        "webhooks",
        Webhook,
        "Choose which workspace events should send a notice to another application.",
        section(
          "Event endpoint",
          field("Endpoint name"),
          field("Destination URL", "url"),
          field("Events", "textarea", undefined, "Enter one event name per line."),
          field("Signing secret label"),
          field("Retry failed deliveries", "checkbox"),
          field("Endpoint enabled", "checkbox"),
        ),
      ),
      settingsItem(
        "Job sites",
        "job-sites",
        Briefcase,
        "Keep external recruitment destinations and posting preferences together.",
        section(
          "Recruitment channel",
          field("Site name", "select", ["LinkedIn", "Company careers page", "Other"]),
          field("Account or page URL", "url"),
          field("Default job location"),
          field("Use this site for new roles", "checkbox"),
        ),
      ),
    ],
  },
  {
    title: "AI",
    items: [
      settingsItem(
        "AI",
        "ai",
        Sparkles,
        "Choose how assisted tools are available and what information they may use.",
        section(
          "Workspace controls",
          field("AI assistance available", "checkbox"),
          field("Monthly usage limit", "number"),
          field("Default response language", "select", ["English", "Arabic", "Use team preference"]),
          field("Allowed use cases", "textarea", undefined, "Enter one approved use case per line."),
          field("Include customer data in prompts", "checkbox"),
        ),
      ),
      settingsItem(
        "Agents",
        "agents",
        Bot,
        "Set the level of autonomy and review required for each assistant workflow.",
        section(
          "Agent behaviour",
          field("Agent name"),
          field("Workflow", "select", ["Draft a reply", "Prepare a task", "Summarise a record"]),
          field("Permission level", "select", ["Ask before each action", "Work within approved limits", "Draft only"]),
          field("Practice mode", "checkbox"),
          field("Require a person to review results", "checkbox"),
          field("Agent enabled", "checkbox"),
        ),
      ),
    ],
  },
];

const settingsNavigationOrder = [
  "company",
  "branches-stores",
  "users",
  "roles-permissions",
  "departments",
  "designations",
  "audit-log",
  "vat-codes",
  "currencies",
  "modules",
  "features",
  "numbering",
  "custom-fields",
  "lists",
  "automations",
  "record-types",
  "page-layouts",
  "email-templates",
  "documents",
  "approval-rules",
  "transportation",
  "email",
  "message-providers",
  "sending-accounts",
  "data-import",
  "data-cleaning",
  "integrations",
  "api-keys",
  "webhooks",
  "job-sites",
  "ai",
  "agents",
];

const allSettings = settingsGroups.flatMap((group) => group.items);

export const settingsNavigationItems = settingsNavigationOrder.map((slug) => {
  const item = allSettings.find((setting) => setting.slug === slug);
  if (!item) throw new Error(`Settings navigation references unknown item "${slug}".`);
  return item;
});

if (settingsNavigationItems.length !== allSettings.length) {
  throw new Error("Every settings page must appear in the settings navigation.");
}

export function getSettingBySlug(slug: string) {
  for (const group of settingsGroups) {
    const item = group.items.find((setting) => setting.slug === slug);
    if (item) return { group, item };
  }

  return undefined;
}
