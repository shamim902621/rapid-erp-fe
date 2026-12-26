"use client";

import type { ReactNode } from "react";
import { Plus, X } from "lucide-react";

export const catalogControlClass =
  "block h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[11px] text-[#dce5e6] outline-none focus:border-[#47a0af]";

export function CatalogHeader({
  title,
  description,
  addLabel,
  onAdd,
  disabled = false,
}: {
  title: string;
  description: string;
  addLabel: string;
  onAdd: () => void;
  disabled?: boolean;
}) {
  return (
    <header className="mb-5 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#91a5aa]">
          Settings
        </p>
        <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">{title}</h1>
        <p className="mt-2 max-w-[1000px] text-[11px] leading-4 text-[#91a5aa]">
          {description}
        </p>
      </div>
      <button
        type="button"
        onClick={onAdd}
        disabled={disabled}
        className="inline-flex h-[34px] items-center gap-2 rounded-[5px] bg-[#4bad4b] px-3.5 text-[11px] font-semibold text-white transition hover:bg-[#55bd55] disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Plus size={14} />
        {addLabel}
      </button>
    </header>
  );
}

export function CatalogField({
  label,
  children,
  hint,
}: {
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-[10px] font-medium text-[#dce5e6]">
        <span className="mb-1.5 block">{label}</span>
        {children}
      </label>
      {hint && <p className="text-[9px] leading-4 text-[#91a5aa]">{hint}</p>}
    </div>
  );
}

export function CatalogDrawer({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-[70] flex justify-end">
      <button
        type="button"
        aria-label="Close form"
        onClick={onClose}
        className="absolute inset-0 bg-black/60"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative flex h-full w-full max-w-[380px] flex-col border-l border-[#15383d] bg-[#08252a] shadow-2xl"
      >
        <header className="flex h-[46px] shrink-0 items-center justify-between border-b border-[#15383d] px-4">
          <h2 className="text-[12px] font-semibold text-[#dce5e6]">{title}</h2>
          <button
            type="button"
            aria-label="Close form"
            onClick={onClose}
            className="grid size-8 place-items-center rounded-[5px] text-[#91a5aa] hover:bg-[#0d3035] hover:text-white"
          >
            <X size={15} />
          </button>
        </header>
        {children}
      </aside>
    </div>
  );
}

export function CatalogNotice({
  error,
  message,
}: {
  error: string | null;
  message: { type: "success" | "error"; text: string } | null;
}) {
  if (error) {
    return (
      <p role="alert" className="mb-4 rounded-[5px] border border-[#703b39] bg-[#321e20] p-3 text-[10px] text-[#ffaaa2]">
        {error}
      </p>
    );
  }
  if (!message) return null;
  return (
    <p
      role={message.type === "error" ? "alert" : "status"}
      className={`mb-4 rounded-[5px] border p-3 text-[10px] ${
        message.type === "error"
          ? "border-[#703b39] bg-[#321e20] text-[#ffaaa2]"
          : "border-[#27563e] bg-[#102d25] text-[#8fe0ac]"
      }`}
    >
      {message.text}
    </p>
  );
}
