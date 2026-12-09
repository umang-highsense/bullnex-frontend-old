export const hasPermission = (
  permissions: Array<{
    id: string;
    permition_name: string;
    permition_value: string;
    module_name: string;
  }> | null,
  requiredPermission: string
): boolean => {
  if (!permissions) return false;
  return permissions.some(
    (perm) => perm.permition_value === requiredPermission
  );
};
