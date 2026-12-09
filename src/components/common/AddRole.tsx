import React, { useState } from "react";
import { ChevronRight, ChevronDown } from "lucide-react";

type Permission = {
  id: string;
  label: string;
  children?: Permission[];
};

const dashboardPermissions: Permission = {
  id: "dashboard",
  label: "Dashboard",
  children: [
    {
      id: "dashboard1",
      label: "Overview",
      children: [{ id: "dashboard1a", label: "Edit" }],
    },
  ],
};

const tradingPermissions: Permission = {
  id: "trading",
  label: "Trading",
  children: [
    {
      id: "trading1",
      label: "Buy/Sell",
      children: [{ id: "trading1a", label: "Execute Trade" }],
    },
  ],
};

const positionReportPermissions: Permission = {
  id: "positionReport",
  label: "Position Report",
  children: [
    {
      id: "positionReport1",
      label: "Position Report 1",
      children: [
        { id: "report2", label: "Edit" },
        { id: "report3", label: "Reset Password" },
      ],
    },
    {
      id: "positionReport2",
      label: "Position Report 2",
      children: [{ id: "report4", label: "Edit" }],
    },
    {
      id: "positionReport3",
      label: "Position Report 3",
      children: [{ id: "report5", label: "Edit" }],
    },
  ],
};

const userPermissions: Permission = {
  id: "user",
  label: "User",
  children: [
    {
      id: "user1",
      label: "Customer",
      children: [
        { id: "user2", label: "Edit" },
        { id: "user3", label: "Reset Password" },
      ],
    },
  ],
};

const RolePermissionUI: React.FC = () => {
  const [form, setForm] = useState({ Role: "" });
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [expandedMap, setExpandedMap] = useState<Record<string, boolean>>({});

  const allSections: Permission[] = [
    dashboardPermissions,
    tradingPermissions,
    positionReportPermissions,
    userPermissions,
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const toggleExpand = (id: string) => {
    setExpandedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setChildrenChecked = (
    permission: Permission,
    checked: boolean,
    state: Record<string, boolean>
  ): Record<string, boolean> => {
    const updated = { ...state, [permission.id]: checked };
    permission.children?.forEach((child) => {
      Object.assign(updated, setChildrenChecked(child, checked, updated));
    });
    return updated;
  };

  const updateParentChecked = (
    root: Permission,
    state: Record<string, boolean>
  ): Record<string, boolean> => {
    const updated = { ...state };

    const recurse = (perm: Permission): boolean => {
      if (!perm.children || perm.children.length === 0) {
        return !!updated[perm.id];
      }
      const allChecked = perm.children.map(recurse).every(Boolean);
      updated[perm.id] = allChecked;
      return allChecked;
    };

    recurse(root);
    return updated;
  };

  const handleCheckboxToggle = (perm: Permission, root: Permission) => {
    const isChecked = !checkedMap[perm.id];
    const withChildren = setChildrenChecked(perm, isChecked, checkedMap);
    const withParents = updateParentChecked(root, withChildren);
    setCheckedMap(withParents);
  };

  const renderTree = (perm: Permission, root: Permission): React.ReactNode => {
    const isExpanded = !!expandedMap[perm.id];
    const hasChildren = !!perm.children?.length;

    return (
      <div key={perm.id} className="ml-4">
        <div
          className="flex items-center justify-between border-b border-gray-600 py-2 px-3 cursor-pointer"
          onClick={(e) => {
            const target = e.target as HTMLElement;
            if (target.tagName !== "INPUT") {
              hasChildren && toggleExpand(perm.id);
            }
          }}
        >
          <div className="flex items-center space-x-2">
            {hasChildren &&
              (isExpanded ? (
                <ChevronDown className="w-4 h-4 text-black dark:text-white" />
              ) : (
                <ChevronRight className="w-4 h-4 text-black dark:text-white" />
              ))}
            <input
              type="checkbox"
              checked={!!checkedMap[perm.id]}
              onChange={(e) => {
                e.stopPropagation();
                handleCheckboxToggle(perm, root);
              }}
              onClick={(e) => e.stopPropagation()}
            />
            <span className="text-black dark:text-white">{perm.label}</span>
          </div>
        </div>
        {isExpanded &&
          hasChildren &&
          perm.children?.map((child) => renderTree(child, root))}
      </div>
    );
  };

  return (
    <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6">
      <div className="bg-white rounded-xl dark:bg-gradient-to-r from-[#0a0a0a] to-[#050505] text-white border border-gray-300 dark:border-gray-600 p-4 sm:p-6 lg:p-8">
        <div className="mb-4">
          <label className="block text-sm text-black dark:text-white mb-1">Role</label>
          <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] w-41">
            <input
              type="text"
              name="Role"
              value={form.Role}
              onChange={handleChange}
              placeholder="Search role"
              className="bg-white dark:bg-[#0a0a0a] text-black dark:text-white border border-gray-300 dark:border-gray-600 rounded px-3 py-2 w-40"
            />
          </div>
        </div>

        {allSections.map((section) => {
          const isExpanded = !!expandedMap[section.id];
          const hasChildren = !!section.children?.length;

          return (
            <div
              key={section.id}
              className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-2"
            >
              <div className="bg-white dark:bg-[#0a0a0a] border border-gray-300 dark:border-gray-600 rounded-md">
                <div
                  className="flex items-center justify-between p-3 border-b border-gray-600 cursor-pointer"
                  onClick={(e) => {
                    const target = e.target as HTMLElement;
                    if (target.tagName !== "INPUT") {
                      hasChildren && toggleExpand(section.id);
                    }
                  }}
                >
                  <div className="flex items-center space-x-2">
                    {hasChildren &&
                      (isExpanded ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      ))}
                    <input
                      type="checkbox"
                      checked={!!checkedMap[section.id]}
                      onChange={(e) => {
                        e.stopPropagation();
                        handleCheckboxToggle(section, section);
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />
                    <span className="text-black dark:text-white font-medium">
                      {section.label}
                    </span>
                  </div>
                </div>
                {isExpanded &&
                  hasChildren &&
                  section.children?.map((child) => renderTree(child, section))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RolePermissionUI;
