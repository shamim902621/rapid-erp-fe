"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import type { FormEvent, ReactNode } from "react";
import { ArrowLeft, Plus, Save } from "lucide-react";
import {
  allPermissionIds,
  parseAssignedRoleCounts,
  parseRolesSnapshot,
  permissionGroups,
  readRolesSnapshot,
} from "./roles-data";
import type { PermissionId, WorkspaceRole } from "./roles-data";
import {
  readSettingsStorageSnapshot,
  roleDirectoryStorageKey,
  roleDirectoryUpdatedEvent,
  userDirectoryStorageKey,
  userDirectoryUpdatedEvent,
} from "./settings-storage";

type PageMessage = { type: "success" | "error"; text: string };
type RoleDraft = WorkspaceRole;

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Storage is unavailable.";
}

function RoleField({
  label,
  children,
  hint,
}: {
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <div>
      <label className="block text-[10px] font-medium text-[#dce5e6]">
        <span className="mb-1.5 block">{label}</span>
        {children}
      </label>
      {hint && <p className="mt-1 text-[9px] leading-4 text-[#91a5aa]">{hint}</p>}
    </div>
  );
}

const fieldClass =
  "h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[11px] text-[#dce5e6] outline-none focus:border-[#47a0af]";

export function RolesSettings() {
  const rolesSnapshot = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("storage", onStoreChange);
      window.addEventListener(roleDirectoryUpdatedEvent, onStoreChange);
      return () => {
        window.removeEventListener("storage", onStoreChange);
        window.removeEventListener(roleDirectoryUpdatedEvent, onStoreChange);
      };
    },
    readRolesSnapshot,
    () => "",
  );
  const rolesState = useMemo(() => parseRolesSnapshot(rolesSnapshot), [rolesSnapshot]);
  const usersSnapshot = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("storage", onStoreChange);
      window.addEventListener(userDirectoryUpdatedEvent, onStoreChange);
      return () => {
        window.removeEventListener("storage", onStoreChange);
        window.removeEventListener(userDirectoryUpdatedEvent, onStoreChange);
      };
    },
    () => readSettingsStorageSnapshot(userDirectoryStorageKey),
    () => "",
  );
  const userCounts = useMemo(
    () => parseAssignedRoleCounts(usersSnapshot, rolesState.roles),
    [usersSnapshot, rolesState.roles],
  );
  const [draft, setDraft] = useState<RoleDraft | null>(null);
  const [editingRoleId, setEditingRoleId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [message, setMessage] = useState<PageMessage | null>(null);
  const storageError = rolesState.error;

  function startNewRole() {
    setEditingRoleId(null);
    setDraft({
      id: crypto.randomUUID(),
      name: "",
      description: "",
      maxDiscount: "",
      permissions: [],
    });
    setFormError(null);
    setMessage(null);
  }

  function startEditing(role: WorkspaceRole) {
    if (role.builtIn) return;
    setEditingRoleId(role.id);
    setDraft({ ...role, permissions: [...role.permissions] });
    setFormError(null);
    setMessage(null);
  }

  function closeEditor() {
    setDraft(null);
    setEditingRoleId(null);
    setFormError(null);
  }

  function togglePermission(permission: PermissionId, checked: boolean) {
    setDraft((current) => {
      if (!current) return current;
      return {
        ...current,
        permissions: checked
          ? [...new Set([...current.permissions, permission])]
          : current.permissions.filter((item) => item !== permission),
      };
    });
  }

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft) return;
    const name = draft.name.trim();
    const duplicate = rolesState.roles.some(
      (role) =>
        role.id !== draft.id && role.name.trim().toLowerCase() === name.toLowerCase(),
    );
    if (duplicate) {
      setFormError("A role with this name already exists.");
      return;
    }

    const nextRole = { ...draft, name, description: draft.description.trim() };
    const nextRoles = editingRoleId
      ? rolesState.roles.map((role) => (role.id === editingRoleId ? nextRole : role))
      : [...rolesState.roles, nextRole];
    try {
      window.localStorage.setItem(roleDirectoryStorageKey, JSON.stringify(nextRoles));
      window.dispatchEvent(new Event(roleDirectoryUpdatedEvent));
      setDraft(null);
      setEditingRoleId(null);
      setFormError(null);
      setMessage({
        type: "success",
        text: editingRoleId
          ? "Role changes saved in this browser."
          : "Role added in this browser.",
      });
    } catch (error) {
      setMessage({
        type: "error",
        text: `Could not save the role: ${errorMessage(error)}`,
      });
    }
  }

  if (draft) {
    return (
      <div className="mx-auto max-w-[1710px] px-[24px] pb-12 pt-[24px]">
        <button
          type="button"
          onClick={closeEditor}
          className="mb-4 inline-flex items-center gap-1.5 text-[10px] text-[#91a5aa] hover:text-white"
        >
          <ArrowLeft size={13} />
          All roles
        </button>
        <header className="mb-4">
          <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#91a5aa]">
            Settings
          </p>
          <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">
            Roles &amp; permissions
          </h1>
        </header>

        <form
          onSubmit={handleSave}
          className="rounded-[8px] border border-[#15383d] bg-[#08252a] p-4 sm:p-5"
        >
          <h2 className="mb-4 border-b border-[#15383d] pb-3 text-[12px] font-semibold text-[#dce5e6]">
            {editingRoleId ? `Edit: ${draft.name}` : "Create role"}
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            <RoleField label="Name">
              <input
                required
                maxLength={60}
                value={draft.name}
                onChange={(event) => {
                  setFormError(null);
                  setDraft((current) => current && { ...current, name: event.target.value });
                }}
                className={fieldClass}
              />
            </RoleField>
            <RoleField label="Details">
              <input
                maxLength={200}
                value={draft.description}
                onChange={(event) =>
                  setDraft((current) => current && { ...current, description: event.target.value })
                }
                className={fieldClass}
              />
            </RoleField>
            <RoleField
              label="Largest discount (%)"
              hint="Leave blank for no limit. A lower typed price counts as a discount; promotions are not included."
            >
              <input
                type="number"
                min="0"
                max="100"
                step="0.01"
                inputMode="decimal"
                value={draft.maxDiscount}
                onChange={(event) =>
                  setDraft((current) => current && { ...current, maxDiscount: event.target.value })
                }
                className={fieldClass}
              />
            </RoleField>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 2xl:grid-cols-3">
            {permissionGroups.map((group) => (
              <fieldset
                key={group.title}
                className="min-w-0 rounded-[7px] border border-[#1d3d43] p-3"
              >
                <legend className="px-1 text-[9px] font-semibold uppercase tracking-[0.08em] text-[#91a5aa]">
                  {group.title}
                </legend>
                <div className="space-y-3">
                  {group.permissions.map((permission) => {
                    const checked = draft.permissions.includes(permission.id);
                    return (
                      <div key={permission.id} className="min-w-0">
                        <label className="flex min-h-[24px] cursor-pointer items-start gap-2 text-[10px] text-[#dce5e6]">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(event) =>
                              togglePermission(permission.id, event.target.checked)
                            }
                            className="mt-0.5 size-3.5 shrink-0 accent-[#4bad4b]"
                          />
                          <span className="font-medium">{permission.label}</span>
                        </label>
                        <p className="ms-[22px] text-[9px] leading-4 text-[#91a5aa]">
                          {permission.description}{" "}
                          <code dir="ltr" className="break-all font-mono text-[#7d969b]">
                            {permission.id}
                          </code>
                        </p>
                      </div>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>

          {formError && (
            <p role="alert" className="mt-4 text-[10px] text-[#ff9c92]">
              {formError}
            </p>
          )}
          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#15383d] pt-4">
            <button
              type="submit"
              disabled={!!storageError}
              className="inline-flex h-[34px] items-center gap-2 rounded-[5px] bg-[#4bad4b] px-4 text-[11px] font-semibold text-white hover:bg-[#55bd55] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={14} />
              Save
            </button>
            <button
              type="button"
              onClick={closeEditor}
              className="h-[34px] rounded-[5px] border border-[#1d3d43] px-3 text-[11px] text-[#c0ced0] hover:bg-[#0d3035]"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  }

  const roleCount = (role: WorkspaceRole) => role.permissions.length;
  const roleUserCount = (role: WorkspaceRole) => userCounts.counts[role.id] ?? 0;

  return (
    <div className="mx-auto max-w-[1710px] px-[24px] pb-12 pt-[24px]">
      <header className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#91a5aa]">
            Settings
          </p>
          <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">
            Roles &amp; permissions
          </h1>
          <p className="mt-2 max-w-[900px] text-[11px] leading-4 text-[#91a5aa]">
            Choose which areas and actions each role can access.
          </p>
        </div>
        <button
          type="button"
          onClick={startNewRole}
          disabled={!!storageError}
          className="inline-flex h-[34px] items-center gap-2 rounded-[5px] bg-[#4bad4b] px-3.5 text-[11px] font-semibold text-white hover:bg-[#55bd55] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Plus size={14} />
          Add role
        </button>
      </header>

      <p className="mb-4 rounded-[5px] border border-[#1d3d43] bg-[#08252a] px-3 py-2 text-[10px] text-[#91a5aa]">
        Role settings are stored in this browser. They define the UI configuration only; server-side access enforcement is not connected.
      </p>
      {storageError && (
        <p role="alert" className="mb-4 rounded-[5px] border border-[#703b39] bg-[#321e20] p-3 text-[11px] text-[#ffaaa2]">
          {storageError}
        </p>
      )}
      {userCounts.error && (
        <p role="alert" className="mb-4 rounded-[5px] border border-[#703b39] bg-[#321e20] p-3 text-[11px] text-[#ffaaa2]">
          {userCounts.error}
        </p>
      )}
      {message && (
        <p
          role={message.type === "error" ? "alert" : "status"}
          className={`mb-4 rounded-[5px] border p-3 text-[11px] ${
            message.type === "error"
              ? "border-[#703b39] bg-[#321e20] text-[#ffaaa2]"
              : "border-[#27563e] bg-[#102d25] text-[#8fe0ac]"
          }`}
        >
          {message.text}
        </p>
      )}

      <div className="overflow-x-auto rounded-[8px] border border-[#15383d] bg-[#08252a]">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead className="bg-[#0b3035]">
            <tr className="text-[9px] font-semibold uppercase tracking-[0.08em] text-[#91a5aa]">
              <th className="px-3 py-3">Role</th>
              <th className="px-3 py-3">Details</th>
              <th className="px-3 py-3">Permissions</th>
              <th className="px-3 py-3">Users</th>
              <th className="px-3 py-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#15383d]">
            {rolesState.roles.map((role) => (
              <tr key={role.id} className="text-[10px] text-[#dce5e6]">
                <td className="px-3 py-3 font-medium">
                  {role.name}
                  {role.builtIn && (
                    <span className="ml-2 rounded-full bg-[#1d3d43] px-1.5 py-0.5 text-[8px] text-[#a9c2c6]">
                      Default
                    </span>
                  )}
                </td>
                <td className="px-3 py-3 text-[#91a5aa]">{role.description || "—"}</td>
                <td className="px-3 py-3">
                  {role.builtIn ? "All" : roleCount(role)}
                </td>
                <td className="px-3 py-3">{roleUserCount(role)}</td>
                <td className="px-3 py-3 text-right">
                  {!role.builtIn && (
                    <button
                      type="button"
                      onClick={() => startEditing(role)}
                      disabled={!!storageError}
                      className="rounded-[4px] px-2 py-1 text-[10px] text-[#a9d2db] hover:bg-[#0d3035] disabled:opacity-50"
                    >
                      Edit
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-[9px] text-[#71898e]">
        {allPermissionIds.length} individual permissions across {permissionGroups.length} areas.
      </p>
    </div>
  );
}
