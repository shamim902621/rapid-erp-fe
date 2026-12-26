"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import type { FormEvent } from "react";
import { ArrowLeft, Plus, RotateCcw, Save, Trash2 } from "lucide-react";
import type { SettingField, SettingItem } from "./settings-data";

type SettingValues = Record<string, string | boolean | string[]>;
type StatusMessage = { type: "success" | "error"; text: string };
type StoredSettings = { values: SettingValues; error: string | null };

const settingsUpdatedEvent = "rapid-erp-settings-updated";
const storageErrorPrefix = "__rapid_settings_storage_error__:";

type SettingsEditorProps = {
  groupTitle: string;
  item: Omit<SettingItem, "icon">;
};

function createDefaults(item: SettingsEditorProps["item"]): SettingValues {
  return Object.fromEntries(
    item.sections.flatMap((section) =>
      section.fields.map((field) => [
        field.key,
        field.defaultValue ??
          (field.type === "checkbox" ? false : field.type === "repeatable" ? [] : ""),
      ]),
    ),
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readSettingsSnapshot(storageKey: string) {
  try {
    return window.localStorage.getItem(storageKey) ?? "";
  } catch (error) {
    const message = error instanceof Error ? error.message : "Storage is unavailable.";
    return `${storageErrorPrefix}${message}`;
  }
}

function parseStoredSettings(snapshot: string, item: SettingsEditorProps["item"]): StoredSettings {
  const defaults = createDefaults(item);
  if (!snapshot) return { values: defaults, error: null };
  if (snapshot.startsWith(storageErrorPrefix)) {
    return { values: defaults, error: snapshot.slice(storageErrorPrefix.length) };
  }

  try {
    const parsed: unknown = JSON.parse(snapshot);
    if (!isRecord(parsed)) {
      throw new Error("The saved value must be an object.");
    }

    for (const section of item.sections) {
      for (const field of section.fields) {
        if (field.disabled) continue;
        const storedValue = parsed[field.key];
        if (storedValue === undefined) continue;
        if (field.type === "checkbox" && typeof storedValue === "boolean") {
          defaults[field.key] = storedValue;
        } else if (
          field.type === "repeatable" &&
          Array.isArray(storedValue) &&
          storedValue.every((entry) => typeof entry === "string")
        ) {
          defaults[field.key] = storedValue;
        } else if (
          field.type !== "checkbox" &&
          field.type !== "repeatable" &&
          typeof storedValue === "string"
        ) {
          defaults[field.key] = storedValue;
        } else {
          throw new Error(`The saved value for "${field.label}" has an invalid type.`);
        }
      }
    }

    return { values: defaults, error: null };
  } catch (error) {
    return {
      values: defaults,
      error: error instanceof Error ? error.message : "The saved settings could not be read.",
    };
  }
}

function FieldControl({
  field,
  value,
  onChange,
}: {
  field: SettingField;
  value: string | boolean | string[];
  onChange: (value: string | boolean | string[]) => void;
}) {
  const controlClass =
    "mt-1.5 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[11px] text-[#dce5e6] outline-none focus:border-[#47a0af] disabled:cursor-not-allowed disabled:opacity-60";

  if (field.type === "checkbox") {
    return (
      <label className="flex min-h-[36px] items-center gap-2 text-[11px] text-[#dce5e6]">
        <input
          type="checkbox"
          checked={value === true}
          onChange={(event) => onChange(event.target.checked)}
          className="size-4 accent-[#4bad4b]"
        />
        {field.label}
      </label>
    );
  }

  if (field.type === "repeatable") {
    const entries = Array.isArray(value) ? value : [];
    return (
      <div className="space-y-2">
        <p className="text-[10px] font-medium text-[#dce5e6]">{field.label}</p>
        {entries.map((entry, index) => (
          <div key={`${field.key}-${index}`} className="flex items-center gap-2">
            <input
              id={`${field.key}-${index}`}
              type={field.entryType ?? "text"}
              value={entry}
              onChange={(event) =>
                onChange(entries.map((current, entryIndex) =>
                  entryIndex === index ? event.target.value : current,
                ))
              }
              aria-label={`${field.label} ${index + 1}`}
              className={controlClass}
            />
            <button
              type="button"
              aria-label={`Remove ${field.label} ${index + 1}`}
              onClick={() => onChange(entries.filter((_, entryIndex) => entryIndex !== index))}
              className="grid size-9 shrink-0 place-items-center rounded-[5px] border border-[#1d3d43] text-[#91a5aa] hover:bg-[#0d3035] hover:text-white"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => onChange([...entries, ""])}
          className="inline-flex h-[30px] items-center gap-1.5 rounded-[5px] border border-[#1d3d43] px-2.5 text-[10px] text-[#c0ced0] hover:bg-[#0d3035]"
        >
          <Plus size={13} />
          {field.addLabel ?? "Add another"}
        </button>
      </div>
    );
  }

  if (field.type === "select") {
    return (
      <select
        id={field.key}
        value={typeof value === "string" ? value : ""}
        disabled={field.disabled}
        required={field.required}
        dir={field.direction}
        onChange={(event) => onChange(event.target.value)}
        className={controlClass}
      >
        <option value="">Choose an option</option>
        {field.options?.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    );
  }

  if (field.type === "textarea") {
    return (
      <textarea
        id={field.key}
        value={typeof value === "string" ? value : ""}
        required={field.required}
        maxLength={field.maxLength}
        dir={field.direction}
        onChange={(event) => onChange(event.target.value)}
        placeholder={field.placeholder}
        rows={3}
        className="mt-1.5 min-h-[82px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 py-2 text-[11px] text-[#dce5e6] outline-none placeholder:text-[#71898e] focus:border-[#47a0af]"
      />
    );
  }

  return (
    <input
      id={field.key}
      type={field.type}
      value={typeof value === "string" ? value : ""}
      required={field.required}
      maxLength={field.maxLength}
      inputMode={field.inputMode}
      dir={field.direction}
      onChange={(event) => onChange(event.target.value)}
      placeholder={field.placeholder}
      className={controlClass}
    />
  );
}

export function SettingsEditor({ groupTitle, item }: SettingsEditorProps) {
  const storageKey = `rapid-erp-settings:${item.slug}`;
  const snapshot = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("storage", onStoreChange);
      window.addEventListener(settingsUpdatedEvent, onStoreChange);
      return () => {
        window.removeEventListener("storage", onStoreChange);
        window.removeEventListener(settingsUpdatedEvent, onStoreChange);
      };
    },
    () => readSettingsSnapshot(storageKey),
    () => "",
  );
  const storedSettings = useMemo(
    () => parseStoredSettings(snapshot, item),
    [item, snapshot],
  );
  const [draft, setDraft] = useState<SettingValues | null>(null);
  const [message, setMessage] = useState<StatusMessage | null>(null);
  const values = draft ?? storedSettings.values;

  function updateValue(key: string, value: string | boolean | string[]) {
    setDraft((current) => ({ ...(current ?? values), [key]: value }));
    setMessage(null);
  }

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(values));
      window.dispatchEvent(new Event(settingsUpdatedEvent));
      setDraft(null);
      setMessage({ type: "success", text: "Changes saved in this browser." });
    } catch (error) {
      setMessage({
        type: "error",
        text: `Could not save these settings: ${error instanceof Error ? error.message : "Storage is unavailable."}`,
      });
    }
  }

  function handleReset() {
    try {
      window.localStorage.removeItem(storageKey);
      window.dispatchEvent(new Event(settingsUpdatedEvent));
      setDraft(null);
      setMessage({ type: "success", text: "Form values restored to their defaults." });
    } catch (error) {
      setMessage({
        type: "error",
        text: `Could not reset these settings: ${error instanceof Error ? error.message : "Storage is unavailable."}`,
      });
    }
  }

  return (
    <div className="mx-auto max-w-[1710px] px-[24px] pb-12 pt-[24px]">
      <Link
        href="/settings"
        className="mb-4 inline-flex items-center gap-1.5 text-[10px] text-[#91a5aa] hover:text-white"
      >
        <ArrowLeft size={13} />
        All settings
      </Link>
      <header className="mb-5">
        <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#91a5aa]">
          {groupTitle}
        </p>
        <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">{item.title}</h1>
        <p className="mt-2 max-w-[900px] text-[11px] leading-4 text-[#91a5aa]">
          {item.description}
        </p>
      </header>

      <form
        onSubmit={handleSave}
        className="rounded-[8px] border border-[#15383d] bg-[#08252a] p-4 sm:p-5"
      >
        <div className="space-y-5">
          {item.sections.map((section) => (
            <section key={section.title} aria-labelledby={`section-${section.title}`}>
              <h2
                id={`section-${section.title}`}
                className="mb-3 border-b border-[#15383d] pb-2 text-[11px] font-semibold text-[#dce5e6]"
              >
                {section.title}
              </h2>
              <div className="grid gap-x-3 gap-y-3 sm:grid-cols-2">
                {section.fields.map((field) => (
                  <div
                    key={field.key}
                    className={field.type === "textarea" ? "sm:col-span-2" : ""}
                  >
                    {field.type !== "checkbox" && field.type !== "repeatable" && (
                      <label
                        htmlFor={field.key}
                        className="block text-[10px] font-medium text-[#dce5e6]"
                      >
                        {field.label}
                      </label>
                    )}
                    <FieldControl
                      field={field}
                      value={values[field.key] ?? ""}
                      onChange={(value) => updateValue(field.key, value)}
                    />
                    {field.helpText && (
                      <p className="mt-1 text-[9px] leading-4 text-[#82989d]">{field.helpText}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#15383d] pt-4">
          <button
            type="submit"
            className="inline-flex h-[34px] items-center gap-2 rounded-[5px] bg-[#4bad4b] px-4 text-[11px] font-semibold text-white transition hover:bg-[#55bd55]"
          >
            <Save size={14} />
            Save changes
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-[34px] items-center gap-2 rounded-[5px] border border-[#1d3d43] px-3 text-[11px] text-[#c0ced0] hover:bg-[#0d3035]"
          >
            <RotateCcw size={13} />
            Restore defaults
          </button>
          {storedSettings.error && (
            <p role="alert" className="text-[10px] text-[#ff9c92]">
              Could not load saved settings: {storedSettings.error}
            </p>
          )}
          {message && (
            <p
              role={message.type === "error" ? "alert" : "status"}
              className={`text-[10px] ${
                message.type === "error" ? "text-[#ff9c92]" : "text-[#78d699]"
              }`}
            >
              {message.text}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
