"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  CatalogDrawer,
  CatalogField,
  CatalogHeader,
  CatalogNotice,
  catalogControlClass,
} from "./settings-catalog-ui";
import {
  parseVatCodesSnapshot,
  saveCatalog,
  vatCodesStorageKey,
  vatCodesUpdatedEvent,
  vatTypes,
} from "./settings-catalog-data";
import type { VatCodeRecord } from "./settings-catalog-data";
import { useSettingsCatalog } from "./settings-catalog-store";

type PageMessage = { type: "success" | "error"; text: string };

const exemptionReasons = [
  "Financial services",
  "Residential property",
  "Bare land",
  "Local passenger transport",
  "Other",
] as const;

function newVatCode(): VatCodeRecord {
  return {
    id: crypto.randomUUID(),
    name: "",
    code: "",
    type: "Standard",
    rate: "5",
    exemptionReason: "",
    arabicName: "",
    isDefault: false,
    active: true,
  };
}

export function VatCodesSettings() {
  const stored = useSettingsCatalog(
    vatCodesStorageKey,
    vatCodesUpdatedEvent,
    parseVatCodesSnapshot,
  );
  const vatCodes = stored.items;
  const [draft, setDraft] = useState<VatCodeRecord | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [message, setMessage] = useState<PageMessage | null>(null);

  useEffect(() => {
    if (!draft) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setDraft(null);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [draft]);

  function startAdd() {
    setDraft(newVatCode());
    setFormError(null);
    setMessage(null);
  }

  function startEdit(code: VatCodeRecord) {
    setDraft({ ...code });
    setFormError(null);
    setMessage(null);
  }

  function saveVatCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft) return;
    const name = draft.name.trim();
    const code = draft.code.trim().toUpperCase();
    const rate = Number(draft.rate);
    if (!name) {
      setFormError("Enter a VAT code name.");
      return;
    }
    if (!/^[A-Z0-9._-]{1,20}$/.test(code)) {
      setFormError("Enter a code using up to 20 letters, numbers, dots, dashes, or underscores.");
      return;
    }
    if (!Number.isFinite(rate) || rate < 0 || rate > 100) {
      setFormError("Enter a rate between 0 and 100.");
      return;
    }
    if (vatCodes.some((item) =>
      item.id !== draft.id && item.name.trim().toLowerCase() === name.toLowerCase(),
    )) {
      setFormError("A VAT code with this name already exists.");
      return;
    }
    if (vatCodes.some((item) =>
      item.id !== draft.id && item.code.trim().toLowerCase() === code.toLowerCase(),
    )) {
      setFormError("This code is already in use.");
      return;
    }

    const nextCode = {
      ...draft,
      name,
      code,
      rate: String(rate),
      arabicName: draft.arabicName.trim(),
      exemptionReason: draft.type === "Exempt" ? draft.exemptionReason : "",
    };
    const nextVatCodes = vatCodes.map((item) =>
      nextCode.isDefault ? { ...item, isDefault: item.id === nextCode.id } : item,
    );
    const nextItems = vatCodes.some((item) => item.id === nextCode.id)
      ? nextVatCodes.map((item) => item.id === nextCode.id ? nextCode : item)
      : [...nextVatCodes, nextCode];
    const error = saveCatalog(vatCodesStorageKey, vatCodesUpdatedEvent, nextItems);
    if (error) {
      setMessage({ type: "error", text: `Could not save VAT codes: ${error}` });
      return;
    }
    setDraft(null);
    setFormError(null);
    setMessage({ type: "success", text: "VAT code saved in this browser." });
  }

  return (
    <div className="mx-auto max-w-[1710px] px-[24px] pb-12 pt-[24px]">
      <CatalogHeader
        title="VAT codes"
        description="Maintain the tax codes used on sales and purchasing documents. These settings are stored in this browser and are not connected to tax filing."
        addLabel="Add: VAT codes"
        onAdd={startAdd}
        disabled={!!stored.error}
      />
      <CatalogNotice error={stored.error} message={message} />

      <div className="overflow-x-auto rounded-[8px] border border-[#15383d] bg-[#08252a]">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead className="bg-[#0b3035]">
            <tr className="text-[9px] font-semibold uppercase tracking-[0.08em] text-[#91a5aa]">
              <th className="px-3 py-3">Name</th>
              <th className="px-3 py-3">Code</th>
              <th className="px-3 py-3">Type</th>
              <th className="px-3 py-3">Rate %</th>
              <th className="px-3 py-3">Status</th>
              <th className="w-[60px] px-3 py-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#15383d]">
            {vatCodes.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-3 py-8 text-center text-[10px] text-[#91a5aa]">
                  No VAT codes added yet.
                </td>
              </tr>
            ) : (
              vatCodes.map((code) => (
                <tr key={code.id} className="text-[10px] text-[#dce5e6]">
                  <td className="px-3 py-3">
                    {code.name}
                    {code.isDefault && (
                      <span className="ml-2 rounded-full bg-[#1d3d43] px-1.5 py-0.5 text-[8px] text-[#a9c2c6]">
                        Default
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-3 text-[#91a5aa]">{code.code}</td>
                  <td className="px-3 py-3">{code.type}</td>
                  <td className="px-3 py-3">{Number(code.rate)}%</td>
                  <td className="px-3 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-[8px] ${
                      code.active
                        ? "bg-[#123d2b] text-[#78d699]"
                        : "bg-[#34383b] text-[#aeb9bb]"
                    }`}>
                      {code.active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-right">
                    <button
                      type="button"
                      onClick={() => startEdit(code)}
                      disabled={!!stored.error}
                      className="rounded-[4px] px-2 py-1 text-[10px] text-[#a9d2db] hover:bg-[#0d3035] disabled:opacity-50"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {draft && (
        <CatalogDrawer
          title={vatCodes.some((code) => code.id === draft.id) ? "Edit VAT code" : "Add: VAT codes"}
          onClose={() => setDraft(null)}
        >
          <form onSubmit={saveVatCode} className="flex min-h-0 flex-1 flex-col">
            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
              <CatalogField label="Name">
                <input
                  autoFocus
                  required
                  maxLength={120}
                  value={draft.name}
                  onChange={(event) => {
                    setFormError(null);
                    setDraft((current) => current && { ...current, name: event.target.value });
                  }}
                  className={catalogControlClass}
                />
              </CatalogField>
              <div className="grid grid-cols-2 gap-3">
                <CatalogField label="Code">
                  <input
                    required
                    maxLength={20}
                    autoCapitalize="characters"
                    value={draft.code}
                    onChange={(event) =>
                      setDraft((current) => current && { ...current, code: event.target.value })
                    }
                    className={catalogControlClass}
                  />
                </CatalogField>
                <CatalogField label="Rate %">
                  <input
                    required
                    type="number"
                    min="0"
                    max="100"
                    step="0.01"
                    inputMode="decimal"
                    value={draft.rate}
                    onChange={(event) =>
                      setDraft((current) => current && { ...current, rate: event.target.value })
                    }
                    className={catalogControlClass}
                  />
                </CatalogField>
              </div>
              <CatalogField label="Type">
                <select
                  value={draft.type}
                  onChange={(event) => {
                    const type = vatTypes.find((vatType) => vatType === event.target.value);
                    if (!type) return;
                    setDraft((current) =>
                      current && {
                        ...current,
                        type,
                        exemptionReason: type === "Exempt" ? current.exemptionReason : "",
                      },
                    );
                  }}
                  className={catalogControlClass}
                >
                  {vatTypes.map((type) => <option key={type}>{type}</option>)}
                </select>
              </CatalogField>
              <CatalogField
                label="Exemption reason"
                hint="Choose a legal reason for exempt codes; other code types do not use this field."
              >
                <select
                  value={draft.exemptionReason}
                  disabled={draft.type !== "Exempt"}
                  onChange={(event) =>
                    setDraft((current) => current && { ...current, exemptionReason: event.target.value })
                  }
                  className={`${catalogControlClass} disabled:cursor-not-allowed disabled:opacity-60`}
                >
                  <option value="">Not set</option>
                  {exemptionReasons.map((reason) => <option key={reason}>{reason}</option>)}
                </select>
              </CatalogField>
              <CatalogField label="Name (Arabic)">
                <input
                  dir="rtl"
                  maxLength={120}
                  value={draft.arabicName}
                  onChange={(event) =>
                    setDraft((current) => current && { ...current, arabicName: event.target.value })
                  }
                  className={catalogControlClass}
                />
              </CatalogField>
              <div className="flex flex-wrap gap-5 pt-1">
                <label className="flex items-center gap-2 text-[10px] text-[#dce5e6]">
                  <input
                    type="checkbox"
                    checked={draft.isDefault}
                    onChange={(event) =>
                      setDraft((current) => current && { ...current, isDefault: event.target.checked })
                    }
                    className="size-3.5 accent-[#4bad4b]"
                  />
                  Default
                </label>
                <label className="flex items-center gap-2 text-[10px] text-[#dce5e6]">
                  <input
                    type="checkbox"
                    checked={draft.active}
                    onChange={(event) =>
                      setDraft((current) => current && { ...current, active: event.target.checked })
                    }
                    className="size-3.5 accent-[#4bad4b]"
                  />
                  Active
                </label>
              </div>
              {formError && <p role="alert" className="text-[10px] text-[#ff9c92]">{formError}</p>}
            </div>
            <div className="border-t border-[#15383d] px-4 py-3">
              <button
                type="submit"
                disabled={!!stored.error}
                className="h-[32px] rounded-[5px] bg-[#16803f] px-4 text-[10px] font-semibold text-white hover:bg-[#1a9148] disabled:opacity-50"
              >
                {vatCodes.some((code) => code.id === draft.id) ? "Save" : "Add"}
              </button>
            </div>
          </form>
        </CatalogDrawer>
      )}
    </div>
  );
}
