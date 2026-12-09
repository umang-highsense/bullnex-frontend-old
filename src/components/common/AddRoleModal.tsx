import React, { useState } from "react";
import { useAppSelector } from "../../store/hooks";

type Role = {
  id?: number;
  roleName: string;
  parentId: number | null;
  parent: {
    id: number;
    roleName: string;
  } | null;
};

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (role: Omit<Role, "id">) => void;
  newRole: Omit<Role, "id">;
  setNewRole: React.Dispatch<React.SetStateAction<Omit<Role, "id">>>;
  coreRoles:any
}

const AddRoleModal: React.FC<Props> = ({
  isOpen,
  onClose,
  onSave,
  newRole,
  setNewRole,
  coreRoles
}) => {
  console.log("🚀 ~ coreRoles:", coreRoles)
const loading = useAppSelector((state) => state.api.loading);
  const [errors, setErrors] = useState({
    roleName: "",
    parentId: "",
  });

  if (!isOpen) return null;

  const validateForm = () => {
    const newErrors = {
      roleName: "",
      parentId: "",
    };
    let isValid = true;

    if (!newRole.roleName.trim()) {
      newErrors.roleName = "Role name is required";
      isValid = false;
    }

    if (newRole.parentId === null) {
      newErrors.parentId = "Parent role is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onSave(newRole);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center">
      <div className="rounded-lg p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6 w-full max-w-md">
        <div className="bg-white dark:bg-[#1a1a1a] text-black dark:text-white p-6 rounded-lg shadow-lg space-y-4 w-full max-w-md">
          <h2 className="text-lg font-semibold">Add New Role</h2>
          <div className="space-y-4">
            <div>
              <div className="rounded p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
                <input
                  type="text"
                  placeholder="Role Name"
                  className="w-full p-2 rounded dark:bg-[#2a2a2a]"
                  value={newRole.roleName}
                  onChange={(e) => {
                    setNewRole({ ...newRole, roleName: e.target.value });
                    if (errors.roleName) {
                      setErrors({ ...errors, roleName: "" });
                    }
                  }}
                />
              </div>
              {errors.roleName && (
                <p className="text-red-500 text-sm mt-1">{errors.roleName}</p>
              )}
            </div>

            <div>
              <div className="rounded p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
                <select
                  className="w-full p-2 rounded dark:bg-[#2a2a2a]"
                  value={newRole.parentId || ""}
                  onChange={(e) => {
                    setNewRole({
                      ...newRole,
                      parentId: e.target.value
                        ? parseInt(e.target.value)
                        : null,
                    });
                    if (errors.parentId) {
                      setErrors({ ...errors, parentId: "" });
                    }
                  }}
                  disabled={loading}
                >
                  <option value="">Select Parent Role</option>
                  {coreRoles?.map((role: any) => (
                    <option key={role.id} value={role.id}>
                      {role.roleName}
                    </option>
                  ))}
                </select>
              </div>
              {errors.parentId && (
                <p className="text-red-500 text-sm mt-1">{errors.parentId}</p>
              )}
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded bg-gray-300 dark:bg-gray-700 hover:opacity-80"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className={`px-4 py-2 rounded text-white hover:bg-blue-700 ${
                newRole.roleName.trim() && newRole.parentId !== null
                  ? "bg-blue-600 dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]"
                  : "bg-gray-400 dark:bg-gray-600 cursor-not-allowed"
              }`}
              disabled={
                !newRole.roleName.trim() || newRole.parentId === null || loading
              }
            >
              {loading ? "Loading..." : "Add"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddRoleModal;
