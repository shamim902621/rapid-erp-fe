export type DepartmentRecord = {
  id: string;
  name: string;
  arabicName: string;
  parentId: string;
  active: boolean;
};

export type DesignationRecord = {
  id: string;
  name: string;
  arabicName: string;
  active: boolean;
};

export const vatTypes = [
  "Standard",
  "Zero rated",
  "Exempt",
  "Out of scope",
  "Reverse charge",
] as const;

export type VatType = (typeof vatTypes)[number];

export type VatCodeRecord = {
  id: string;
  name: string;
  code: string;
  type: VatType;
  rate: string;
  exemptionReason: string;
  arabicName: string;
  isDefault: boolean;
  active: boolean;
};

export type CurrencyRecord = {
  id: string;
  code: string;
  decimals: string;
  name: string;
  rateToBase: string;
  acceptCashAtPos: boolean;
  active: boolean;
};

export type CatalogState<T> = {
  items: T[];
  error: string | null;
};

export const departmentsStorageKey = "rapid-erp-settings:departments:directory";
export const designationsStorageKey = "rapid-erp-settings:designations:directory";
export const vatCodesStorageKey = "rapid-erp-settings:vat-codes:directory";
export const currenciesStorageKey = "rapid-erp-settings:currencies:directory";
export const departmentsUpdatedEvent = "rapid-erp-departments-updated";
export const designationsUpdatedEvent = "rapid-erp-designations-updated";
export const vatCodesUpdatedEvent = "rapid-erp-vat-codes-updated";
export const currenciesUpdatedEvent = "rapid-erp-currencies-updated";

const storageErrorPrefix = "__rapid_erp_catalog_storage_error__:";

export const defaultDepartments: DepartmentRecord[] = [];

export const defaultDesignations: DesignationRecord[] = [
  "Accountant",
  "Admin",
  "Auditor",
  "Cashier",
  "Expense Manager",
  "Fleet Manager",
  "HR Manager",
  "HR Officer",
  "Internal Auditor",
  "Marketing Manager",
  "Owner",
  "Sales Executive",
  "Store Manager",
].map((name) => ({
  id: `designation-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
  name,
  arabicName: "",
  active: true,
}));

export const defaultVatCodes: VatCodeRecord[] = [
  {
    id: "vat-exempt",
    name: "Exempt",
    code: "EX",
    type: "Exempt",
    rate: "0",
    exemptionReason: "",
    arabicName: "",
    isDefault: false,
    active: true,
  },
  {
    id: "vat-out-of-scope",
    name: "Out of scope",
    code: "OS",
    type: "Out of scope",
    rate: "0",
    exemptionReason: "",
    arabicName: "",
    isDefault: false,
    active: true,
  },
  {
    id: "vat-reverse-charge",
    name: "Reverse charge 5%",
    code: "RC",
    type: "Reverse charge",
    rate: "5",
    exemptionReason: "",
    arabicName: "",
    isDefault: false,
    active: true,
  },
  {
    id: "vat-standard-rated",
    name: "Standard rated 5%",
    code: "SR",
    type: "Standard",
    rate: "5",
    exemptionReason: "",
    arabicName: "",
    isDefault: true,
    active: true,
  },
  {
    id: "vat-zero-rated",
    name: "Zero rated",
    code: "ZR",
    type: "Zero rated",
    rate: "0",
    exemptionReason: "",
    arabicName: "",
    isDefault: false,
    active: true,
  },
];

export const defaultCurrencies: CurrencyRecord[] = [
  {
    id: "currency-aed",
    code: "AED",
    decimals: "2",
    name: "UAE Dirham",
    rateToBase: "1",
    acceptCashAtPos: true,
    active: true,
  },
  {
    id: "currency-sar",
    code: "SAR",
    decimals: "2",
    name: "Saudi Riyal",
    rateToBase: "0.97933333",
    acceptCashAtPos: true,
    active: true,
  },
  {
    id: "currency-usd",
    code: "USD",
    decimals: "2",
    name: "US Dollar",
    rateToBase: "3.6725",
    acceptCashAtPos: true,
    active: true,
  },
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNamedRecord(value: unknown): value is Record<string, unknown> {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    value.id.length > 0 &&
    typeof value.name === "string" &&
    value.name.trim().length > 0 &&
    typeof value.arabicName === "string" &&
    typeof value.active === "boolean"
  );
}

export function isDepartmentRecord(value: unknown): value is DepartmentRecord {
  return isNamedRecord(value) && typeof value.parentId === "string";
}

export function isDesignationRecord(value: unknown): value is DesignationRecord {
  return isNamedRecord(value);
}

export function isVatCodeRecord(value: unknown): value is VatCodeRecord {
  return (
    isNamedRecord(value) &&
    typeof value.code === "string" &&
    value.code.trim().length > 0 &&
    typeof value.type === "string" &&
    vatTypes.some((type) => type === value.type) &&
    typeof value.rate === "string" &&
    value.rate.trim().length > 0 &&
    Number.isFinite(Number(value.rate)) &&
    Number(value.rate) >= 0 &&
    Number(value.rate) <= 100 &&
    typeof value.exemptionReason === "string" &&
    typeof value.isDefault === "boolean"
  );
}

export function isCurrencyRecord(value: unknown): value is CurrencyRecord {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    value.id.length > 0 &&
    typeof value.name === "string" &&
    value.name.trim().length > 0 &&
    typeof value.active === "boolean" &&
    typeof value.code === "string" &&
    /^[A-Z]{3}$/.test(value.code) &&
    typeof value.decimals === "string" &&
    /^\d+$/.test(value.decimals) &&
    Number(value.decimals) >= 0 &&
    Number(value.decimals) <= 6 &&
    typeof value.rateToBase === "string" &&
    Number.isFinite(Number(value.rateToBase)) &&
    Number(value.rateToBase) > 0 &&
    typeof value.acceptCashAtPos === "boolean"
  );
}

function parseCatalog<T extends { id: string }>(
  snapshot: string,
  defaults: T[],
  isItem: (value: unknown) => value is T,
  uniqueKey: (item: T) => string,
  noun: string,
  secondaryUniqueKey?: (item: T) => string,
): CatalogState<T> {
  if (!snapshot) return { items: defaults, error: null };
  if (snapshot.startsWith(storageErrorPrefix)) {
    return {
      items: defaults,
      error: `Could not read ${noun}: ${snapshot.slice(storageErrorPrefix.length)}`,
    };
  }

  try {
    const parsed: unknown = JSON.parse(snapshot);
    if (!Array.isArray(parsed)) throw new Error(`The saved ${noun} list has an unexpected format.`);
    const items: T[] = [];
    const ids = new Set<string>();
    const uniqueKeys = new Set<string>();
    for (const value of parsed) {
      if (!isItem(value)) throw new Error(`The saved ${noun} list contains an invalid entry.`);
      const keys = [
        uniqueKey(value),
        ...(secondaryUniqueKey ? [secondaryUniqueKey(value)] : []),
      ].map((key) => key.trim().toLowerCase());
      if (ids.has(value.id) || keys.some((key) => !key || uniqueKeys.has(key))) {
        throw new Error(`${noun} names and identifiers must be unique.`);
      }
      ids.add(value.id);
      keys.forEach((key) => uniqueKeys.add(key));
      items.push(value);
    }
    return { items, error: null };
  } catch (error) {
    return {
      items: defaults,
      error: error instanceof Error ? error.message : `Could not read ${noun}.`,
    };
  }
}

export function parseDepartmentsSnapshot(snapshot: string) {
  return parseCatalog(
    snapshot,
    defaultDepartments,
    isDepartmentRecord,
    (department) => department.name,
    "departments",
  );
}

export function parseDesignationsSnapshot(snapshot: string) {
  return parseCatalog(
    snapshot,
    defaultDesignations,
    isDesignationRecord,
    (designation) => designation.name,
    "designations",
  );
}

export function parseVatCodesSnapshot(snapshot: string) {
  return parseCatalog(
    snapshot,
    defaultVatCodes,
    isVatCodeRecord,
    (code) => code.code,
    "VAT codes",
    (code) => code.name,
  );
}

export function parseCurrenciesSnapshot(snapshot: string) {
  return parseCatalog(
    snapshot,
    defaultCurrencies,
    isCurrencyRecord,
    (currency) => currency.code,
    "currencies",
    (currency) => currency.name,
  );
}

export function readCatalogSnapshot(key: string) {
  try {
    return window.localStorage.getItem(key) ?? "";
  } catch (error) {
    const message = error instanceof Error ? error.message : "Storage is unavailable.";
    return `${storageErrorPrefix}${message}`;
  }
}

export function saveCatalog<T>(key: string, eventName: string, items: T[]) {
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
    window.dispatchEvent(new Event(eventName));
    return null;
  } catch (error) {
    return error instanceof Error ? error.message : "Storage is unavailable.";
  }
}
