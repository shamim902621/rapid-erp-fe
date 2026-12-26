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
  currenciesStorageKey,
  currenciesUpdatedEvent,
  parseCurrenciesSnapshot,
  saveCatalog,
} from "./settings-catalog-data";
import type { CurrencyRecord } from "./settings-catalog-data";
import { useSettingsCatalog } from "./settings-catalog-store";

type PageMessage = { type: "success" | "error"; text: string };

function newCurrency(): CurrencyRecord {
  return {
    id: crypto.randomUUID(),
    code: "",
    decimals: "2",
    name: "",
    rateToBase: "",
    acceptCashAtPos: false,
    active: true,
  };
}

export function CurrenciesSettings() {
  const stored = useSettingsCatalog(
    currenciesStorageKey,
    currenciesUpdatedEvent,
    parseCurrenciesSnapshot,
  );
  const currencies = stored.items;
  const [draft, setDraft] = useState<CurrencyRecord | null>(null);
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
    setDraft(newCurrency());
    setFormError(null);
    setMessage(null);
  }

  function startEdit(currency: CurrencyRecord) {
    setDraft({ ...currency });
    setFormError(null);
    setMessage(null);
  }

  function saveCurrency(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft) return;
    const code = draft.code.trim().toUpperCase();
    const name = draft.name.trim();
    const rate = Number(draft.rateToBase);
    const decimals = Number(draft.decimals);
    if (!/^[A-Z]{3}$/.test(code)) {
      setFormError("Enter a valid three-letter currency code.");
      return;
    }
    if (!name) {
      setFormError("Enter a currency name.");
      return;
    }
    if (!Number.isInteger(decimals) || decimals < 0 || decimals > 6) {
      setFormError("Decimal places must be a whole number from 0 to 6.");
      return;
    }
    if (!Number.isFinite(rate) || rate <= 0) {
      setFormError("Enter a rate to base greater than zero.");
      return;
    }
    if (currencies.some((currency) =>
      currency.id !== draft.id && currency.code.trim().toUpperCase() === code,
    )) {
      setFormError("This currency code is already in use.");
      return;
    }
    if (currencies.some((currency) =>
      currency.id !== draft.id && currency.name.trim().toLowerCase() === name.toLowerCase(),
    )) {
      setFormError("A currency with this name already exists.");
      return;
    }

    const nextCurrency = {
      ...draft,
      code,
      name,
      decimals: String(decimals),
      rateToBase: String(rate),
    };
    const nextCurrencies = currencies.some((currency) => currency.id === draft.id)
      ? currencies.map((currency) => currency.id === draft.id ? nextCurrency : currency)
      : [...currencies, nextCurrency];
    const error = saveCatalog(currenciesStorageKey, currenciesUpdatedEvent, nextCurrencies);
    if (error) {
      setMessage({ type: "error", text: `Could not save currencies: ${error}` });
      return;
    }
    setDraft(null);
    setFormError(null);
    setMessage({ type: "success", text: "Currency saved in this browser." });
  }

  return (
    <div className="mx-auto max-w-[1710px] px-[24px] pb-12 pt-[24px]">
      <CatalogHeader
        title="Currencies"
        description="Rate = value of 1 unit of the currency in AED. USD and SAR are pegged; update other currencies regularly."
        addLabel="Add: Currencies"
        onAdd={startAdd}
        disabled={!!stored.error}
      />
      <CatalogNotice error={stored.error} message={message} />

      <div className="overflow-x-auto rounded-[8px] border border-[#15383d] bg-[#08252a]">
        <table className="w-full min-w-[790px] border-collapse text-left">
          <thead className="bg-[#0b3035]">
            <tr className="text-[9px] font-semibold uppercase tracking-[0.08em] text-[#91a5aa]">
              <th className="px-3 py-3">Name</th>
              <th className="px-3 py-3">Code</th>
              <th className="px-3 py-3">Rate to base (AED)</th>
              <th className="px-3 py-3">Accept as cash at POS</th>
              <th className="px-3 py-3">Status</th>
              <th className="w-[60px] px-3 py-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#15383d]">
            {currencies.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-3 py-8 text-center text-[10px] text-[#91a5aa]">
                  No currencies added yet.
                </td>
              </tr>
            ) : (
              currencies.map((currency) => (
                <tr key={currency.id} className="text-[10px] text-[#dce5e6]">
                  <td className="px-3 py-3">{currency.name}</td>
                  <td className="px-3 py-3">{currency.code}</td>
                  <td className="px-3 py-3">{currency.rateToBase}</td>
                  <td className="px-3 py-3">{currency.acceptCashAtPos ? "Yes" : "No"}</td>
                  <td className="px-3 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-[8px] ${
                      currency.active
                        ? "bg-[#123d2b] text-[#78d699]"
                        : "bg-[#34383b] text-[#aeb9bb]"
                    }`}>
                      {currency.active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-right">
                    <button
                      type="button"
                      onClick={() => startEdit(currency)}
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
          title={currencies.some((currency) => currency.id === draft.id) ? "Edit: Currencies" : "Add: Currencies"}
          onClose={() => setDraft(null)}
        >
          <form onSubmit={saveCurrency} className="flex min-h-0 flex-1 flex-col">
            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
              <div className="grid grid-cols-2 gap-3">
                <CatalogField label="Code">
                  <input
                    autoFocus
                    required
                    maxLength={3}
                    minLength={3}
                    placeholder="USD"
                    autoCapitalize="characters"
                    value={draft.code}
                    onChange={(event) => {
                      setFormError(null);
                      setDraft((current) => current && { ...current, code: event.target.value });
                    }}
                    className={catalogControlClass}
                  />
                </CatalogField>
                <CatalogField label="Decimals">
                  <input
                    required
                    type="number"
                    min="0"
                    max="6"
                    step="1"
                    value={draft.decimals}
                    onChange={(event) =>
                      setDraft((current) => current && { ...current, decimals: event.target.value })
                    }
                    className={catalogControlClass}
                  />
                </CatalogField>
              </div>
              <CatalogField label="Name">
                <input
                  required
                  maxLength={120}
                  value={draft.name}
                  onChange={(event) =>
                    setDraft((current) => current && { ...current, name: event.target.value })
                  }
                  className={catalogControlClass}
                />
              </CatalogField>
              <CatalogField label="Rate to base (AED)">
                <input
                  required
                  type="number"
                  min="0.00000001"
                  step="any"
                  inputMode="decimal"
                  value={draft.rateToBase}
                  onChange={(event) =>
                    setDraft((current) => current && { ...current, rateToBase: event.target.value })
                  }
                  className={catalogControlClass}
                />
              </CatalogField>
              <div className="flex flex-wrap gap-5 pt-1">
                <label className="flex items-center gap-2 text-[10px] text-[#dce5e6]">
                  <input
                    type="checkbox"
                    checked={draft.acceptCashAtPos}
                    onChange={(event) =>
                      setDraft((current) => current && { ...current, acceptCashAtPos: event.target.checked })
                    }
                    className="size-3.5 accent-[#4bad4b]"
                  />
                  Accept as cash at POS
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
                {currencies.some((currency) => currency.id === draft.id) ? "Save" : "Add"}
              </button>
            </div>
          </form>
        </CatalogDrawer>
      )}
    </div>
  );
}
