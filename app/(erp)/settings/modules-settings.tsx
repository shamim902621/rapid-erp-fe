"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import { Copy } from "lucide-react";
import {
  readSettingsStorageSnapshot,
  settingsStorageErrorPrefix,
} from "./settings-storage";

type ModuleItem = { name: string; status: "Trial"; until: string };
type ModuleBundle = { name: string; description: string; modules: string[] };

const modules: ModuleItem[] = [
  { name: "Products", status: "Trial", until: "1 Jan 2027" },
  { name: "Inventory", status: "Trial", until: "1 Jan 2027" },
  { name: "Purchasing", status: "Trial", until: "1 Jan 2027" },
  { name: "Sales", status: "Trial", until: "1 Jan 2027" },
  { name: "Point of Sale", status: "Trial", until: "1 Jan 2027" },
  { name: "E-commerce", status: "Trial", until: "1 Jan 2027" },
  { name: "Accounting", status: "Trial", until: "1 Jan 2027" },
  { name: "CRM", status: "Trial", until: "1 Jan 2027" },
  { name: "Marketing", status: "Trial", until: "1 Jan 2027" },
  { name: "HR and Payroll", status: "Trial", until: "1 Jan 2027" },
  { name: "Fixed Assets", status: "Trial", until: "1 Jan 2027" },
  { name: "Document Management", status: "Trial", until: "1 Jan 2027" },
  { name: "Legal", status: "Trial", until: "1 Jan 2027" },
  { name: "Internal Audit", status: "Trial", until: "1 Jan 2027" },
  { name: "E-learning", status: "Trial", until: "1 Jan 2027" },
  { name: "Fleet Management", status: "Trial", until: "1 Jan 2027" },
  { name: "Expense Management", status: "Trial", until: "1 Jan 2027" },
];

const bundles: ModuleBundle[] = [
  {
    name: "Store Operations",
    description: "Core tools for a physical store.",
    modules: ["Products", "Inventory", "Purchasing", "Point of Sale"],
  },
  {
    name: "Commerce",
    description: "Storefront, sales, and customer engagement.",
    modules: ["Products", "Inventory", "Sales", "Point of Sale", "E-commerce", "CRM", "Marketing"],
  },
  {
    name: "Finance",
    description: "Accounting and asset controls.",
    modules: ["Accounting", "Fixed Assets", "Internal Audit"],
  },
  {
    name: "People",
    description: "Team, learning, and workplace operations.",
    modules: ["HR and Payroll", "Document Management", "E-learning", "Fleet Management"],
  },
  {
    name: "Retail Suite",
    description: "A broad retail configuration across business operations.",
    modules: modules.map((module) => module.name),
  },
];

const companyStorageKey = "rapid-erp-settings:company";
const settingsUpdatedEvent = "rapid-erp-settings-updated";
const subscribeToNothing = () => () => {};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readCompanySnapshot() {
  return readSettingsStorageSnapshot(companyStorageKey);
}

function referralCodeFromSnapshot(snapshot: string) {
  if (!snapshot) return { code: "rapid-erp", error: null as string | null };
  if (snapshot.startsWith(settingsStorageErrorPrefix)) {
    return {
      code: "rapid-erp",
      error: `Could not read the company profile: ${snapshot.slice(settingsStorageErrorPrefix.length)}`,
    };
  }
  try {
    const parsed: unknown = JSON.parse(snapshot);
    if (!isRecord(parsed)) throw new Error("The saved company profile has an unexpected format.");
    const registeredName = parsed["registered-business-name"];
    if (typeof registeredName !== "string" || !registeredName.trim()) {
      return { code: "rapid-erp", error: null };
    }
    const code = registeredName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    return { code: code || "rapid-erp", error: null };
  } catch (error) {
    return {
      code: "rapid-erp",
      error: error instanceof Error ? error.message : "The company profile could not be read.",
    };
  }
}

function ModulePanel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-5 overflow-hidden rounded-[8px] border border-[#15383d] bg-[#08252a]">
      <header className="flex min-h-[44px] items-center border-b border-[#15383d] px-4">
        <h2 className="text-[11px] font-semibold text-[#dce5e6]">{title}</h2>
      </header>
      {children}
    </section>
  );
}

export function ModulesSettings() {
  const companySnapshot = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("storage", onStoreChange);
      window.addEventListener(settingsUpdatedEvent, onStoreChange);
      return () => {
        window.removeEventListener("storage", onStoreChange);
        window.removeEventListener(settingsUpdatedEvent, onStoreChange);
      };
    },
    readCompanySnapshot,
    () => "",
  );
  const referralState = useMemo(
    () => referralCodeFromSnapshot(companySnapshot),
    [companySnapshot],
  );
  const [message, setMessage] = useState<string | null>(null);
  const siteOrigin = useSyncExternalStore(
    subscribeToNothing,
    () => window.location.origin,
    () => "",
  );

  async function copyValue(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setMessage(`${label} copied.`);
    } catch (error) {
      setMessage(
        `Could not copy ${label.toLowerCase()}: ${
          error instanceof Error ? error.message : "Clipboard access is unavailable."
        }`,
      );
    }
  }

  const referralLink = `${siteOrigin}/?ref=${encodeURIComponent(referralState.code)}`;

  return (
    <div className="mx-auto max-w-[1710px] px-[24px] pb-12 pt-[24px]">
      <header className="mb-5">
        <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#91a5aa]">
          Settings
        </p>
        <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">Modules</h1>
        <p className="mt-2 text-[11px] leading-4 text-[#91a5aa]">
          Review the business areas currently available to this workspace.
        </p>
      </header>

      <p className="mb-4 rounded-[5px] border border-[#1d3d43] bg-[#08252a] px-3 py-2 text-[10px] text-[#91a5aa]">
        Module availability is a local display only. Subscription changes and license management are not connected.
      </p>

      <ModulePanel title="Modules">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <thead className="bg-[#0b3035]">
              <tr className="text-[9px] font-semibold uppercase tracking-[0.08em] text-[#91a5aa]">
                <th className="px-3 py-2.5">Modules</th>
                <th className="px-3 py-2.5">Status</th>
                <th className="px-3 py-2.5">Until</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#15383d]">
              {modules.map((module) => (
                <tr key={module.name} className="text-[10px] text-[#dce5e6]">
                  <td className="px-3 py-3">{module.name}</td>
                  <td className="px-3 py-3">
                    <span className="rounded-full bg-[#493719] px-2 py-0.5 text-[8px] text-[#f4c368]">
                      {module.status}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-[#91a5aa]">{module.until}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ModulePanel>

      <ModulePanel title="Refer a business">
        <div className="space-y-3 px-4 py-4">
          <p className="text-[10px] leading-4 text-[#91a5aa]">
            Share a workspace referral code or link. Referral tracking is not connected in this prototype.
          </p>
          {referralState.error && (
            <p role="alert" className="text-[10px] text-[#ff9c92]">{referralState.error}</p>
          )}
          {message && (
            <p
              role={message.startsWith("Could not") ? "alert" : "status"}
              className={`text-[10px] ${
                message.startsWith("Could not") ? "text-[#ff9c92]" : "text-[#78d699]"
              }`}
            >
              {message}
            </p>
          )}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="min-w-0">
              <p className="mb-1 text-[9px] text-[#91a5aa]">Referral code</p>
              <div className="flex items-center gap-2">
                <code className="min-w-0 truncate rounded-[4px] bg-[#344148] px-2 py-1.5 text-[10px] text-[#dce5e6]">
                  {referralState.code}
                </code>
                <button
                  type="button"
                  onClick={() => copyValue("Referral code", referralState.code)}
                  className="inline-flex h-[28px] items-center gap-1.5 rounded-[5px] border border-[#1d3d43] px-2 text-[9px] text-[#c0ced0] hover:bg-[#0d3035]"
                >
                  <Copy size={11} />
                  Copy
                </button>
              </div>
            </div>
            <div className="min-w-0">
              <p className="mb-1 text-[9px] text-[#91a5aa]">Referral link</p>
              <div className="flex items-center gap-2">
                <code className="min-w-0 truncate rounded-[4px] bg-[#344148] px-2 py-1.5 text-[10px] text-[#dce5e6]" title={referralLink}>
                  {referralLink}
                </code>
                <button
                  type="button"
                  onClick={() => copyValue("Referral link", referralLink)}
                  className="inline-flex h-[28px] items-center gap-1.5 rounded-[5px] border border-[#1d3d43] px-2 text-[9px] text-[#c0ced0] hover:bg-[#0d3035]"
                >
                  <Copy size={11} />
                  Copy
                </button>
              </div>
            </div>
          </div>
        </div>
      </ModulePanel>

      <ModulePanel title="Bundles">
        <div className="grid gap-2 p-4 sm:grid-cols-2">
          {bundles.map((bundle) => (
            <article
              key={bundle.name}
              className="min-w-0 rounded-[6px] border border-[#1d3d43] p-3"
            >
              <h3 className="text-[10px] font-semibold text-[#dce5e6]">{bundle.name}</h3>
              <p className="mt-1 text-[9px] leading-4 text-[#91a5aa]">{bundle.description}</p>
              <p className="mt-1 text-[9px] leading-4 text-[#91a5aa]">
                {bundle.modules.join(" · ")}
              </p>
            </article>
          ))}
        </div>
      </ModulePanel>
    </div>
  );
}
