type PermissionItem = {
  id?: string;
  permition_name?: string;
  permition_value?: string;
  permission_name?: string;
  permission_value?: string;
  module_name?: string;
};

// Roles that see every module regardless of the permission list
const FULL_ACCESS_ROLES = ["superadmin", "super_admin", "admin"];

const normalize = (v: unknown) =>
  String(v ?? "")
    .trim()
    .toLowerCase();

export const isFullAccessRole = (role?: string | null) =>
  FULL_ACCESS_ROLES.includes(normalize(role).replace(/\s+/g, ""));

export const hasPermission = (
  permissions: PermissionItem[] | null | undefined,
  requiredPermission: string,
  role?: string | null
): boolean => {
  if (isFullAccessRole(role)) return true;
  if (!Array.isArray(permissions)) return false;

  const required = normalize(requiredPermission);
  return permissions.some(
    (perm) =>
      normalize(perm?.permition_value) === required ||
      normalize(perm?.permission_value) === required
  );
};
