export const roleDirectoryStorageKey = "rapid-erp-settings:roles:directory";
export const userDirectoryStorageKey = "rapid-erp-settings:users:directory";
export const roleDirectoryUpdatedEvent = "rapid-erp-roles-updated";
export const userDirectoryUpdatedEvent = "rapid-erp-users-updated";
export const settingsStorageErrorPrefix = "__rapid_erp_settings_storage_error__:";

export function readSettingsStorageSnapshot(key: string) {
  try {
    return window.localStorage.getItem(key) ?? "";
  } catch (error) {
    const message = error instanceof Error ? error.message : "Storage is unavailable.";
    return `${settingsStorageErrorPrefix}${message}`;
  }
}
