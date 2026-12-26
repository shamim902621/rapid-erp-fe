"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import type { FormEvent, ReactNode } from "react";
import { Save, UserPlus, X } from "lucide-react";
import { parseRolesSnapshot, readRolesSnapshot } from "./roles-data";
import type { WorkspaceRole } from "./roles-data";
import {
  departmentsStorageKey,
  departmentsUpdatedEvent,
  designationsStorageKey,
  designationsUpdatedEvent,
  parseDepartmentsSnapshot,
  parseDesignationsSnapshot,
} from "./settings-catalog-data";
import { useSettingsCatalog } from "./settings-catalog-store";
import {
  readSettingsStorageSnapshot,
  roleDirectoryUpdatedEvent,
  settingsStorageErrorPrefix,
  userDirectoryStorageKey,
  userDirectoryUpdatedEvent,
} from "./settings-storage";

const statusOptions = ["Active", "Invitation pending", "Suspended"] as const;
const locationOptions = ["All locations", "Main Store"] as const;

type UserStatus = (typeof statusOptions)[number];
type UserFormValues = {
  name: string;
  loginId: string;
  email: string;
  roleId: string;
  alsoAdmin: boolean;
  location: (typeof locationOptions)[number];
  department: string;
  designation: string;
  reportsTo: string;
  asEmployee: boolean;
};
type WorkspaceUser = UserFormValues & {
  id: string;
  lastSignIn: string;
  status: UserStatus;
};
type RowDraft = { roleId: string; status: UserStatus };
type PageMessage = { type: "success" | "error"; text: string };

const emptyForm = (roleId = "accountant"): UserFormValues => ({
  name: "",
  loginId: "",
  email: "",
  roleId,
  alsoAdmin: false,
  location: "All locations",
  department: "Not set",
  designation: "Not set",
  reportsTo: "",
  asEmployee: false,
});

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isRoleId(value: unknown, roles: WorkspaceRole[]): value is string {
  return typeof value === "string" && roles.some((role) => role.id === value);
}

function isUserStatus(value: unknown): value is UserStatus {
  return typeof value === "string" && statusOptions.some((status) => status === value);
}

function isLocation(value: unknown): value is UserFormValues["location"] {
  return typeof value === "string" && locationOptions.some((location) => location === value);
}

function isWorkspaceUser(value: unknown): value is WorkspaceUser {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.loginId === "string" &&
    typeof value.email === "string" &&
    typeof value.roleId === "string" &&
    typeof value.alsoAdmin === "boolean" &&
    isLocation(value.location) &&
    typeof value.department === "string" &&
    typeof value.designation === "string" &&
    typeof value.reportsTo === "string" &&
    typeof value.asEmployee === "boolean" &&
    typeof value.lastSignIn === "string" &&
    isUserStatus(value.status)
  );
}

function parseUsersSnapshot(snapshot: string, roles: WorkspaceRole[]) {
  if (!snapshot) return { users: [], error: null };
  if (snapshot.startsWith(settingsStorageErrorPrefix)) {
    return {
      users: [],
      error: `Could not load users: ${snapshot.slice(settingsStorageErrorPrefix.length)}`,
    };
  }

  try {
    const parsed: unknown = JSON.parse(snapshot);
    if (!Array.isArray(parsed)) throw new Error("The saved user list has an unexpected format.");
    const users = parsed.map((value) => {
      if (!isRecord(value)) throw new Error("The saved user list has an unexpected format.");
      const roleId =
        typeof value.roleId === "string"
          ? value.roleId
          : typeof value.role === "string"
            ? roles.find((role) => role.name === value.role)?.id
            : undefined;
      const user = {
        id: value.id,
        name: value.name,
        loginId: value.loginId,
        email: value.email,
        roleId,
        alsoAdmin: value.alsoAdmin,
        location: value.location,
        department: value.department,
        designation: value.designation,
        reportsTo: value.reportsTo,
        asEmployee: value.asEmployee,
        lastSignIn: value.lastSignIn,
        status: value.status,
      };
      if (!isWorkspaceUser(user) || !isRoleId(user.roleId, roles)) {
        throw new Error("A saved user refers to a role that is not available.");
      }
      return user;
    });
    return { users, error: null };
  } catch (error) {
    return { users: [], error: `Could not load users: ${errorMessage(error)}` };
  }
}

function suggestedLoginId(name: string, company: string, users: WorkspaceUser[]) {
  const firstName = name
    .trim()
    .split(/\s+/)[0]
    ?.toLowerCase()
    .replace(/[^a-z0-9._-]/g, "");
  if (!firstName) return "";

  let suffix = 1;
  let suggestion = `${firstName}@${company}`;
  while (users.some((user) => user.loginId.toLowerCase() === suggestion.toLowerCase())) {
    suffix += 1;
    suggestion = `${firstName}${suffix}@${company}`;
  }
  return suggestion;
}

function readCompanyLoginDomain() {
  const snapshot = window.localStorage.getItem("rapid-erp-settings:company");
  if (!snapshot) return "company";
  const parsed: unknown = JSON.parse(snapshot);
  if (!isRecord(parsed)) throw new Error("The company profile has an unexpected format.");
  const businessName = parsed["registered-business-name"];
  if (typeof businessName !== "string" || !businessName.trim()) return "company";
  const domain = businessName
    .trim()
    .split(/\s+/)[0]
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, "");
  return domain || "company";
}

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Storage is unavailable.";
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block">
        <span className="block text-[11px] font-medium text-[#dce5e6]">{label}</span>
        {children}
      </label>
      {hint && <p className="text-[10px] leading-4 text-[#91a5aa]">{hint}</p>}
    </div>
  );
}

const controlClass =
  "block h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[11px] text-[#dce5e6] outline-none focus:border-[#47a0af] disabled:cursor-not-allowed disabled:opacity-60";

export function UsersSettings() {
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
  const storedRoles = useMemo(() => parseRolesSnapshot(rolesSnapshot), [rolesSnapshot]);
  const roles = storedRoles.roles;
  const departmentCatalog = useSettingsCatalog(
    departmentsStorageKey,
    departmentsUpdatedEvent,
    parseDepartmentsSnapshot,
  );
  const designationCatalog = useSettingsCatalog(
    designationsStorageKey,
    designationsUpdatedEvent,
    parseDesignationsSnapshot,
  );
  const activeDepartments = departmentCatalog.items.filter((department) => department.active);
  const activeDesignations = designationCatalog.items.filter((designation) => designation.active);
  const snapshot = useSyncExternalStore(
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
  const storedUsers = useMemo(() => parseUsersSnapshot(snapshot, roles), [snapshot, roles]);
  const users = storedUsers.users;
  const [rowDrafts, setRowDrafts] = useState<Record<string, RowDraft>>({});
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [form, setForm] = useState<UserFormValues>(() =>
    emptyForm(roles.find((role) => role.name === "Accountant")?.id ?? roles[0]?.id),
  );
  const [loginIdSuggested, setLoginIdSuggested] = useState(true);
  const [loginDomain, setLoginDomain] = useState("company");
  const [formError, setFormError] = useState<string | null>(null);
  const [message, setMessage] = useState<PageMessage | null>(null);

  useEffect(() => {
    if (!drawerOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setDrawerOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [drawerOpen]);

  function persistUsers(nextUsers: WorkspaceUser[], successText: string) {
    try {
      window.localStorage.setItem(userDirectoryStorageKey, JSON.stringify(nextUsers));
      window.dispatchEvent(new Event(userDirectoryUpdatedEvent));
      setMessage({ type: "success", text: successText });
      return true;
    } catch (error) {
      setMessage({
        type: "error",
        text: `Could not save the user list: ${errorMessage(error)}`,
      });
      return false;
    }
  }

  function openAddForm() {
    setEditingUserId(null);
    setForm(emptyForm(roles.find((role) => role.name === "Accountant")?.id ?? roles[0]?.id));
    setLoginIdSuggested(true);
    setFormError(null);
    try {
      setLoginDomain(readCompanyLoginDomain());
    } catch (error) {
      setLoginDomain("company");
      setMessage({
        type: "error",
        text: `Could not read the company name for the User ID suggestion: ${errorMessage(error)}`,
      });
    }
    setDrawerOpen(true);
  }

  function openEditForm(user: WorkspaceUser) {
    setEditingUserId(user.id);
    setForm({
      name: user.name,
      loginId: user.loginId,
      email: user.email,
      roleId: user.roleId,
      alsoAdmin: user.alsoAdmin,
      location: user.location,
      department: user.department,
      designation: user.designation,
      reportsTo: user.reportsTo,
      asEmployee: user.asEmployee,
    });
    setLoginIdSuggested(false);
    setFormError(null);
    setDrawerOpen(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedLoginId = form.loginId.trim().toLowerCase();
    const duplicate = users.some(
      (user) =>
        user.id !== editingUserId && user.loginId.toLowerCase() === normalizedLoginId,
    );
    if (duplicate) {
      setFormError("That User ID is already in use. Choose a different one.");
      return;
    }

    const existingUser = users.find((user) => user.id === editingUserId);
    const nextUser: WorkspaceUser = {
      ...form,
      id: existingUser?.id ?? crypto.randomUUID(),
      loginId: normalizedLoginId,
      name: form.name.trim(),
      email: form.email.trim(),
      lastSignIn: existingUser?.lastSignIn ?? "Never",
      status: existingUser?.status ?? "Invitation pending",
    };
    const nextUsers = existingUser
      ? users.map((user) => (user.id === existingUser.id ? nextUser : user))
      : [...users, nextUser];

    const saved = persistUsers(
      nextUsers,
      existingUser
        ? "User details saved in this browser. No account service is connected."
        : "User added in this browser. No invitation email was sent.",
    );
    if (saved) setDrawerOpen(false);
  }

  function saveRow(user: WorkspaceUser) {
    const draft = rowDrafts[user.id];
    if (!draft) return;
    const nextUsers = users.map((current) =>
      current.id === user.id ? { ...current, ...draft } : current,
    );
    if (persistUsers(nextUsers, "User access updated in this browser.")) {
      setRowDrafts((current) => {
        const next = { ...current };
        delete next[user.id];
        return next;
      });
    }
  }

  return (
    <>
      <div className="mx-auto max-w-[1710px] px-[24px] pb-12 pt-[24px]">
        <header className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#91a5aa]">
              Settings
            </p>
            <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">Users</h1>
            <p className="mt-2 max-w-[900px] text-[11px] leading-4 text-[#91a5aa]">
              Manage team profiles, sign-in IDs, roles, and work locations.
            </p>
          </div>
          <button
            type="button"
            onClick={openAddForm}
            disabled={
              !!storedUsers.error ||
              !!storedRoles.error ||
              !!departmentCatalog.error ||
              !!designationCatalog.error ||
              roles.length === 0
            }
            className="inline-flex h-[34px] items-center gap-2 rounded-[5px] bg-[#4bad4b] px-3.5 text-[11px] font-semibold text-white transition hover:bg-[#55bd55] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <UserPlus size={14} />
            Add a user
          </button>
        </header>

        <p className="mb-4 rounded-[5px] border border-[#1d3d43] bg-[#08252a] px-3 py-2 text-[10px] text-[#91a5aa]">
          User entries are stored in this browser only. Account creation, password resets, and
          invitation emails are not connected.
        </p>

        {storedUsers.error && (
          <p role="alert" className="mb-4 rounded-[5px] border border-[#703b39] bg-[#321e20] p-3 text-[11px] text-[#ffaaa2]">
            {storedUsers.error}
          </p>
        )}
        {storedRoles.error && (
          <p role="alert" className="mb-4 rounded-[5px] border border-[#703b39] bg-[#321e20] p-3 text-[11px] text-[#ffaaa2]">
            {storedRoles.error} User role changes are disabled until the role list is fixed.
          </p>
        )}
        {departmentCatalog.error && (
          <p role="alert" className="mb-4 rounded-[5px] border border-[#703b39] bg-[#321e20] p-3 text-[11px] text-[#ffaaa2]">
            {departmentCatalog.error} User profile changes are disabled until the department list is fixed.
          </p>
        )}
        {designationCatalog.error && (
          <p role="alert" className="mb-4 rounded-[5px] border border-[#703b39] bg-[#321e20] p-3 text-[11px] text-[#ffaaa2]">
            {designationCatalog.error} User profile changes are disabled until the designation list is fixed.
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
          <table className="w-full table-fixed border-collapse text-left xl:table-auto xl:min-w-[960px]">
            <thead className="bg-[#0b3035]">
              <tr className="text-[9px] font-semibold uppercase tracking-[0.08em] text-[#91a5aa]">
                <th className="px-3 py-3">Name</th>
                <th className="px-3 py-3">User ID</th>
                <th className="px-3 py-3">Email</th>
                <th className="hidden px-3 py-3 xl:table-cell">Last sign-in</th>
                <th className="px-3 py-3">Location</th>
                <th className="px-3 py-3">Role / status</th>
                <th className="px-3 py-3"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#15383d]">
              {users.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-3 py-10 text-center">
                    <p className="text-[12px] font-medium text-[#dce5e6]">No users added yet</p>
                    <p className="mt-1 text-[10px] text-[#91a5aa]">
                      Add a team member to manage their access from this page.
                    </p>
                  </td>
                </tr>
              ) : (
                users.map((user) => {
                  const row = rowDrafts[user.id] ?? { roleId: user.roleId, status: user.status };
                  return (
                    <tr key={user.id} className="align-middle text-[10px] text-[#dce5e6]">
                      <td className="px-3 py-3">
                        <p className="font-medium">{user.name}</p>
                        {user.asEmployee && (
                          <p className="mt-1 text-[9px] text-[#91a5aa]">Employee profile linked</p>
                        )}
                        {user.alsoAdmin && (
                          <p className="mt-1 text-[9px] text-[#91a5aa]">Additional admin access</p>
                        )}
                      </td>
                      <td className="px-3 py-3 text-[#91a5aa]">{user.loginId}</td>
                      <td className="px-3 py-3 text-[#91a5aa]">{user.email}</td>
                      <td className="hidden px-3 py-3 text-[#91a5aa] xl:table-cell">
                        {user.lastSignIn}
                      </td>
                      <td className="px-3 py-3">{user.location}</td>
                      <td className="px-3 py-3">
                        <div className="flex flex-col gap-1.5">
                          <select
                            aria-label={`Role for ${user.name}`}
                            value={row.roleId}
                            onChange={(event) => {
                              const roleId = event.target.value;
                              if (!isRoleId(roleId, roles)) return;
                              setRowDrafts((current) => ({
                                ...current,
                                [user.id]: { ...row, roleId },
                              }));
                            }}
                            disabled={!!storedRoles.error}
                            className="h-[30px] w-full min-w-0 rounded-[4px] border border-[#1d3d43] bg-[#061d21] px-2 text-[10px] outline-none focus:border-[#47a0af]"
                          >
                            {roles.map((role) => (
                              <option key={role.id} value={role.id}>{role.name}</option>
                            ))}
                          </select>
                          <select
                            aria-label={`Status for ${user.name}`}
                            value={row.status}
                            onChange={(event) => {
                              const status = event.target.value;
                              if (!isUserStatus(status)) return;
                              setRowDrafts((current) => ({
                                ...current,
                                [user.id]: { ...row, status },
                              }));
                            }}
                            className="h-[30px] w-full min-w-0 rounded-[4px] border border-[#1d3d43] bg-[#061d21] px-2 text-[10px] outline-none focus:border-[#47a0af]"
                          >
                            {statusOptions.map((status) => <option key={status}>{status}</option>)}
                          </select>
                          <button
                            type="button"
                            onClick={() => saveRow(user)}
                            disabled={!rowDrafts[user.id] || !!storedUsers.error || !!storedRoles.error}
                            className="h-[30px] self-end rounded-[4px] border border-[#1d3d43] px-2.5 text-[10px] hover:bg-[#0d3035] disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            Save
                          </button>
                        </div>
                      </td>
                      <td className="px-3 py-3">
                        <button
                          type="button"
                          onClick={() => openEditForm(user)}
                          disabled={
                            !!storedUsers.error ||
                            !!departmentCatalog.error ||
                            !!designationCatalog.error
                          }
                          className="rounded-[4px] px-2 py-1 text-[10px] text-[#a9d2db] hover:bg-[#0d3035] disabled:opacity-50"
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

      {drawerOpen && (
        <div className="fixed inset-0 z-[70] flex justify-end">
          <button
            type="button"
            aria-label="Close user form"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-black/60"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="user-drawer-title"
            className="relative flex h-full w-full max-w-[460px] flex-col border-l border-[#15383d] bg-[#08252a] shadow-2xl"
          >
            <header className="flex h-[52px] shrink-0 items-center justify-between border-b border-[#15383d] px-4">
              <h2 id="user-drawer-title" className="text-[13px] font-semibold text-[#dce5e6]">
                {editingUserId ? "Edit user" : "Add a user"}
              </h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close user form"
                className="grid size-8 place-items-center rounded-[5px] text-[#91a5aa] hover:bg-[#0d3035] hover:text-white"
              >
                <X size={16} />
              </button>
            </header>

            <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
              <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
                <Field
                  label="Name"
                  hint="Enter the name that should appear in the workspace."
                >
                  <input
                    autoFocus
                    required
                    maxLength={120}
                    autoComplete="off"
                    value={form.name}
                    onChange={(event) => {
                      const name = event.target.value;
                      setForm((current) => ({
                        ...current,
                        name,
                        ...(loginIdSuggested
                          ? { loginId: suggestedLoginId(name, loginDomain, users) }
                          : {}),
                      }));
                    }}
                    placeholder="Enter a person's name"
                    className={controlClass}
                  />
                </Field>

                <Field
                  label="User ID"
                  hint="Suggested from the person's name and company. Use 3–40 characters with one @ and no spaces; this ID must be unique."
                >
                  <input
                    required
                    minLength={3}
                    maxLength={40}
                    autoComplete="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    dir="ltr"
                    pattern={"[A-Za-z0-9._\\-]+@[A-Za-z0-9._\\-]+"}
                    value={form.loginId}
                    onChange={(event) => {
                      setLoginIdSuggested(false);
                      setFormError(null);
                      setForm((current) => ({ ...current, loginId: event.target.value }));
                    }}
                    className={controlClass}
                  />
                </Field>

                <Field
                  label="Email"
                  hint="Used for account notices. More than one user can share an email address."
                >
                  <input
                    required
                    type="email"
                    inputMode="email"
                    autoComplete="off"
                    dir="ltr"
                    value={form.email}
                    onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                    className={controlClass}
                  />
                </Field>

                <Field label="Role">
                  <select
                    required
                    value={form.roleId}
                    onChange={(event) => {
                      const roleId = event.target.value;
                      if (isRoleId(roleId, roles)) {
                        setForm((current) => ({ ...current, roleId }));
                      }
                    }}
                    disabled={!!storedRoles.error || roles.length === 0}
                    className={controlClass}
                  >
                    {roles.map((role) => (
                      <option key={role.id} value={role.id}>{role.name}</option>
                    ))}
                  </select>
                </Field>

                <div className="rounded-[5px] border border-[#15383d] p-3">
                  <label className="flex min-h-[30px] items-center gap-2 text-[11px] text-[#dce5e6]">
                    <input
                      type="checkbox"
                      checked={form.alsoAdmin}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, alsoAdmin: event.target.checked }))
                      }
                      className="size-4 accent-[#4bad4b]"
                    />
                    Also grant administrator access
                  </label>
                  <p className="mt-1 text-[10px] leading-4 text-[#91a5aa]">
                    Adds workspace administration alongside the selected role.
                  </p>
                </div>

                <Field
                  label="Work location"
                  hint="Choose a location or allow access across all locations."
                >
                  <select
                    value={form.location}
                    onChange={(event) => {
                      const location = event.target.value;
                      if (isLocation(location)) {
                        setForm((current) => ({
                          ...current,
                          location,
                        }));
                      }
                    }}
                    className={controlClass}
                  >
                    {locationOptions.map((location) => <option key={location}>{location}</option>)}
                  </select>
                </Field>

                <Field label="Department">
                  <select
                    value={form.department}
                    onChange={(event) => {
                      setForm((current) => ({ ...current, department: event.target.value }));
                    }}
                    disabled={!!departmentCatalog.error}
                    className={controlClass}
                  >
                    <option value="Not set">Not set</option>
                    {!activeDepartments.some((department) => department.name === form.department) &&
                      form.department !== "Not set" && (
                        <option value={form.department}>
                          {form.department}
                          {departmentCatalog.items.some((department) => department.name === form.department)
                            ? " (inactive)"
                            : " (unlisted)"}
                        </option>
                      )}
                    {activeDepartments.map((department) => (
                      <option key={department.id} value={department.name}>{department.name}</option>
                    ))}
                  </select>
                </Field>

                <Field label="Designation">
                  <select
                    value={form.designation}
                    onChange={(event) => {
                      setForm((current) => ({ ...current, designation: event.target.value }));
                    }}
                    disabled={!!designationCatalog.error}
                    className={controlClass}
                  >
                    <option value="Not set">Not set</option>
                    {!activeDesignations.some((designation) => designation.name === form.designation) &&
                      form.designation !== "Not set" && (
                        <option value={form.designation}>
                          {form.designation}
                          {designationCatalog.items.some((designation) => designation.name === form.designation)
                            ? " (inactive)"
                            : " (unlisted)"}
                        </option>
                      )}
                    {activeDesignations.map((designation) => (
                      <option key={designation.id} value={designation.name}>{designation.name}</option>
                    ))}
                  </select>
                </Field>

                <Field
                  label="Reports to"
                  hint="Leave unset when this user has no manager configured."
                >
                  <select
                    value={form.reportsTo}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, reportsTo: event.target.value }))
                    }
                    className={controlClass}
                  >
                    <option value="">Not set</option>
                    {users
                      .filter((user) => user.id !== editingUserId)
                      .map((user) => (
                        <option key={user.id} value={user.id}>{user.name}</option>
                      ))}
                  </select>
                </Field>

                <div className="rounded-[5px] border border-[#15383d] p-3">
                  <label className="flex min-h-[30px] items-center gap-2 text-[11px] text-[#dce5e6]">
                    <input
                      type="checkbox"
                      checked={form.asEmployee}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, asEmployee: event.target.checked }))
                      }
                      className="size-4 accent-[#4bad4b]"
                    />
                    Also mark as an employee
                  </label>
                  <p className="mt-1 text-[10px] leading-4 text-[#91a5aa]">
                    Stores this preference with the user. Employee records are not connected in this prototype.
                  </p>
                </div>

                {formError && (
                  <p role="alert" className="text-[10px] text-[#ff9c92]">{formError}</p>
                )}
              </div>

              <footer className="sticky bottom-0 flex shrink-0 gap-2 border-t border-[#15383d] bg-[#08252a]/95 px-4 py-3 backdrop-blur">
                <button
                  type="submit"
                  disabled={
                    !!storedUsers.error ||
                    !!storedRoles.error ||
                    !!departmentCatalog.error ||
                    !!designationCatalog.error
                  }
                  className="inline-flex h-[36px] items-center justify-center gap-2 rounded-[5px] bg-[#4bad4b] px-4 text-[11px] font-semibold text-white hover:bg-[#55bd55] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Save size={14} />
                  {editingUserId ? "Save changes" : "Add user"}
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="h-[36px] rounded-[5px] border border-[#1d3d43] px-4 text-[11px] text-[#c0ced0] hover:bg-[#0d3035]"
                >
                  Cancel
                </button>
              </footer>
            </form>
          </aside>
        </div>
      )}
    </>
  );
}
