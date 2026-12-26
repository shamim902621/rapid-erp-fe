"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { CatalogDrawer, CatalogField, CatalogHeader, CatalogNotice, catalogControlClass } from "./settings-catalog-ui";
import {
  departmentsStorageKey,
  departmentsUpdatedEvent,
  designationsStorageKey,
  designationsUpdatedEvent,
  parseDepartmentsSnapshot,
  parseDesignationsSnapshot,
  saveCatalog,
} from "./settings-catalog-data";
import type { DepartmentRecord, DesignationRecord } from "./settings-catalog-data";
import { useSettingsCatalog } from "./settings-catalog-store";

type PageMessage = { type: "success" | "error"; text: string };

function descendantIds(departmentId: string, departments: DepartmentRecord[]) {
  const descendants = new Set<string>();
  const pending = [departmentId];
  while (pending.length > 0) {
    const currentId = pending.pop();
    if (!currentId) continue;
    for (const department of departments) {
      if (department.parentId === currentId && !descendants.has(department.id)) {
        descendants.add(department.id);
        pending.push(department.id);
      }
    }
  }
  return descendants;
}

export function DepartmentsSettings() {
  const stored = useSettingsCatalog(
    departmentsStorageKey,
    departmentsUpdatedEvent,
    parseDepartmentsSnapshot,
  );
  const departments = stored.items;
  const [draft, setDraft] = useState<DepartmentRecord | null>(null);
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
    setDraft({
      id: crypto.randomUUID(),
      name: "",
      arabicName: "",
      parentId: "",
      active: true,
    });
    setFormError(null);
    setMessage(null);
  }

  function startEdit(department: DepartmentRecord) {
    setDraft({ ...department });
    setFormError(null);
    setMessage(null);
  }

  function saveDepartment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft) return;
    const name = draft.name.trim();
    if (!name) {
      setFormError("Enter a department name.");
      return;
    }
    if (departments.some((department) =>
      department.id !== draft.id && department.name.trim().toLowerCase() === name.toLowerCase(),
    )) {
      setFormError("A department with this name already exists.");
      return;
    }

    const blockedParents = new Set([draft.id, ...descendantIds(draft.id, departments)]);
    const parent = departments.find((department) => department.id === draft.parentId);
    if (draft.parentId && (!parent || blockedParents.has(draft.parentId))) {
      setFormError("Choose a valid parent department.");
      return;
    }

    const nextDepartment = {
      ...draft,
      name,
      arabicName: draft.arabicName.trim(),
    };
    const nextDepartments = departments.some((department) => department.id === draft.id)
      ? departments.map((department) => department.id === draft.id ? nextDepartment : department)
      : [...departments, nextDepartment];
    const error = saveCatalog(departmentsStorageKey, departmentsUpdatedEvent, nextDepartments);
    if (error) {
      setMessage({ type: "error", text: `Could not save departments: ${error}` });
      return;
    }
    setDraft(null);
    setFormError(null);
    setMessage({ type: "success", text: "Department saved in this browser." });
  }

  const excludedParents = draft
    ? new Set([draft.id, ...descendantIds(draft.id, departments)])
    : new Set<string>();
  const parentChoices = departments.filter(
    (department) =>
      !excludedParents.has(department.id) &&
      (department.active || department.id === draft?.parentId),
  );

  return (
    <div className="mx-auto max-w-[1710px] px-[24px] pb-12 pt-[24px]">
      <CatalogHeader
        title="Departments"
        description="Departments appear in team records and other workflows. Mark a department inactive rather than removing it so existing records keep their reference."
        addLabel="Add a department"
        onAdd={startAdd}
        disabled={!!stored.error}
      />
      <CatalogNotice error={stored.error} message={message} />

      <section className="overflow-hidden rounded-[8px] border border-[#15383d] bg-[#08252a]">
        <header className="flex min-h-[48px] items-center border-b border-[#15383d] px-4">
          <h2 className="text-[11px] font-semibold text-[#dce5e6]">Departments</h2>
        </header>
        <div className="px-4 py-4">
          <div className="overflow-x-auto rounded-[7px] border border-[#1d3d43]">
            <table className="w-full min-w-[460px] border-collapse text-left">
              <thead className="bg-[#0b3035]">
                <tr className="text-[9px] font-semibold uppercase tracking-[0.08em] text-[#91a5aa]">
                  <th className="px-3 py-2.5">Name</th>
                  <th className="px-3 py-2.5">Part of</th>
                  <th className="w-[130px] px-3 py-2.5"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#15383d]">
                {departments.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="px-3 py-8 text-center text-[10px] text-[#91a5aa]">
                      No departments added yet.
                    </td>
                  </tr>
                ) : (
                  departments.map((department) => {
                    const parent = departments.find((item) => item.id === department.parentId);
                    return (
                      <tr key={department.id} className="text-[10px] text-[#dce5e6]">
                        <td className="px-3 py-3">
                          {department.name}
                          {!department.active && (
                            <span className="ml-2 rounded-full bg-[#34383b] px-1.5 py-0.5 text-[8px] text-[#aeb9bb]">
                              Inactive
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-3 text-[#91a5aa]">
                          {parent?.name ?? "—"}
                        </td>
                        <td className="px-3 py-2 text-center">
                          <button
                            type="button"
                            onClick={() => startEdit(department)}
                            disabled={!!stored.error}
                            className="h-[30px] rounded-[5px] border border-[#1d3d43] px-3 text-[10px] text-[#c0ced0] hover:bg-[#0d3035] disabled:opacity-50"
                          >
                            Edit
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {draft && (
        <CatalogDrawer
          title={departments.some((department) => department.id === draft.id) ? "Edit department" : "Add a department"}
          onClose={() => setDraft(null)}
        >
          <form onSubmit={saveDepartment} className="flex min-h-0 flex-1 flex-col">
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
              <CatalogField label="Arabic name">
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
              <CatalogField label="Part of">
                <select
                  value={draft.parentId}
                  onChange={(event) =>
                    setDraft((current) => current && { ...current, parentId: event.target.value })
                  }
                  className={catalogControlClass}
                >
                  <option value="">Not set</option>
                  {parentChoices.map((department) => (
                    <option key={department.id} value={department.id}>{department.name}</option>
                  ))}
                </select>
              </CatalogField>
              {departments.some((department) => department.id === draft.id) && (
                <label className="flex min-h-[30px] items-center gap-2 text-[10px] text-[#dce5e6]">
                  <input
                    type="checkbox"
                    checked={draft.active}
                    onChange={(event) =>
                      setDraft((current) => current && { ...current, active: event.target.checked })
                    }
                    className="size-4 accent-[#4bad4b]"
                  />
                  Active
                </label>
              )}
              {formError && <p role="alert" className="text-[10px] text-[#ff9c92]">{formError}</p>}
            </div>
            <div className="border-t border-[#15383d] px-4 py-3">
              <button
                type="submit"
                disabled={!!stored.error}
                className="h-[32px] w-full rounded-[5px] bg-[#16803f] text-[10px] font-semibold text-white hover:bg-[#1a9148] disabled:opacity-50"
              >
                {departments.some((department) => department.id === draft.id) ? "Save" : "Add"}
              </button>
            </div>
          </form>
        </CatalogDrawer>
      )}
    </div>
  );
}

export function DesignationsSettings() {
  const stored = useSettingsCatalog(
    designationsStorageKey,
    designationsUpdatedEvent,
    parseDesignationsSnapshot,
  );
  const designations = stored.items;
  const [draft, setDraft] = useState<DesignationRecord | null>(null);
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
    setDraft({ id: crypto.randomUUID(), name: "", arabicName: "", active: true });
    setFormError(null);
    setMessage(null);
  }

  function startEdit(designation: DesignationRecord) {
    setDraft({ ...designation });
    setFormError(null);
    setMessage(null);
  }

  function saveDesignation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft) return;
    const name = draft.name.trim();
    if (!name) {
      setFormError("Enter a designation name.");
      return;
    }
    if (designations.some((designation) =>
      designation.id !== draft.id && designation.name.trim().toLowerCase() === name.toLowerCase(),
    )) {
      setFormError("A designation with this name already exists.");
      return;
    }

    const nextDesignation = { ...draft, name, arabicName: draft.arabicName.trim() };
    const nextDesignations = designations.some((designation) => designation.id === draft.id)
      ? designations.map((designation) => designation.id === draft.id ? nextDesignation : designation)
      : [...designations, nextDesignation];
    const error = saveCatalog(designationsStorageKey, designationsUpdatedEvent, nextDesignations);
    if (error) {
      setMessage({ type: "error", text: `Could not save designations: ${error}` });
      return;
    }
    setDraft(null);
    setFormError(null);
    setMessage({ type: "success", text: "Designation saved in this browser." });
  }

  return (
    <div className="mx-auto max-w-[1710px] px-[24px] pb-12 pt-[24px]">
      <CatalogHeader
        title="Designations"
        description="Designations are reusable job titles for team profiles. Mark a title inactive rather than removing it when it is no longer in use."
        addLabel="Add a designation"
        onAdd={startAdd}
        disabled={!!stored.error}
      />
      <CatalogNotice error={stored.error} message={message} />

      <section className="overflow-hidden rounded-[8px] border border-[#15383d] bg-[#08252a]">
        <header className="flex min-h-[48px] items-center border-b border-[#15383d] px-4">
          <h2 className="text-[11px] font-semibold text-[#dce5e6]">Designations</h2>
        </header>
        <div className="px-4 py-4">
          <div className="overflow-x-auto rounded-[7px] border border-[#1d3d43]">
            <table className="w-full min-w-[380px] border-collapse text-left">
              <thead className="bg-[#0b3035]">
                <tr className="text-[9px] font-semibold uppercase tracking-[0.08em] text-[#91a5aa]">
                  <th className="px-3 py-2.5">Name</th>
                  <th className="w-[130px] px-3 py-2.5"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#15383d]">
                {designations.length === 0 ? (
                  <tr>
                    <td colSpan={2} className="px-3 py-8 text-center text-[10px] text-[#91a5aa]">
                      No designations added yet.
                    </td>
                  </tr>
                ) : (
                  designations.map((designation) => (
                    <tr key={designation.id} className="text-[10px] text-[#dce5e6]">
                      <td className="px-3 py-3">
                        {designation.name}
                        {!designation.active && (
                          <span className="ml-2 rounded-full bg-[#34383b] px-1.5 py-0.5 text-[8px] text-[#aeb9bb]">
                            Inactive
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2 text-center">
                        <button
                          type="button"
                          onClick={() => startEdit(designation)}
                          disabled={!!stored.error}
                          className="h-[30px] rounded-[5px] border border-[#1d3d43] px-3 text-[10px] text-[#c0ced0] hover:bg-[#0d3035] disabled:opacity-50"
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
        </div>
      </section>

      {draft && (
        <CatalogDrawer
          title={designations.some((designation) => designation.id === draft.id) ? "Edit a designation" : "Add a designation"}
          onClose={() => setDraft(null)}
        >
          <form onSubmit={saveDesignation} className="flex min-h-0 flex-1 flex-col">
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
              <CatalogField label="Arabic name">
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
              {designations.some((designation) => designation.id === draft.id) && (
                <label className="flex min-h-[30px] items-center gap-2 text-[10px] text-[#dce5e6]">
                  <input
                    type="checkbox"
                    checked={draft.active}
                    onChange={(event) =>
                      setDraft((current) => current && { ...current, active: event.target.checked })
                    }
                    className="size-4 accent-[#4bad4b]"
                  />
                  Active
                </label>
              )}
              {formError && <p role="alert" className="text-[10px] text-[#ff9c92]">{formError}</p>}
            </div>
            <div className="border-t border-[#15383d] px-4 py-3">
              <button
                type="submit"
                disabled={!!stored.error}
                className="h-[32px] w-full rounded-[5px] bg-[#16803f] text-[10px] font-semibold text-white hover:bg-[#1a9148] disabled:opacity-50"
              >
                {designations.some((designation) => designation.id === draft.id) ? "Save" : "Add"}
              </button>
            </div>
          </form>
        </CatalogDrawer>
      )}
    </div>
  );
}
