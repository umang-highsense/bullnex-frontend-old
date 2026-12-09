import React, { useEffect, useRef, useState } from "react";
import {
  FaSearch,
  FaGreaterThan,
  FaLessThan,
  FaUserShield,
} from "react-icons/fa";
import { IoPlaySkipBackSharp, IoPlaySkipForward } from "react-icons/io5";
import { Pencil, X, Check, Loader2 } from "lucide-react";
import AddRoleModal from "./AddRoleModal";
import { useNavigate } from "react-router";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  createRole,
  deleteRole,
  fetchRoles,
  resetCreateState,
} from "../../store/slices/rolesSlice";
import { fetchCoreRoles } from "../../store/slices/coreRolesSlice";
import DeleteRoleModal from "./DeleteRoleModal";

type Role = {
  hasPermissions?: any;
  id: number;
  roleName: string;
  parentId: number | null;
  parent: {
    id: number;
    roleName: string;
  } | null;
};

const SearchFilter: React.FC = () => {
  const dispatch = useAppDispatch();
  const {
    data: rolesData,
    loading: rolesLoading,
    error: rolesError,
  } = useAppSelector((state) => state.roles);

  const { deleteLoading } = useAppSelector((state) => state.roles);

  const [data, setData] = useState<Role[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValues, setEditValues] = useState<Partial<Role>>({});
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newRole, setNewRole] = useState<Omit<Role, "id">>({
    roleName: "",
    parentId: null,
    parent: null,
  });
  const [coreRoles, setCoreRoles] = useState<Role[]>([]);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const navigate = useNavigate();
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;
    dispatch(fetchRoles());
    dispatch(fetchCoreRoles()).then((action) => {
      if (fetchCoreRoles.fulfilled.match(action)) {
        setCoreRoles(action.payload.data.data);
      }
    });
  }, [dispatch]);

  useEffect(() => {
    if (rolesData?.data?.data && Array.isArray(rolesData.data.data)) {
      setData(rolesData.data.data);
    }
  }, [rolesData]);

  const handleEditClick = (row: Role) => {
    setEditingId(row.id);
    setEditValues(row);
  };

  const handleDeleteClick = (id: number) => {
    setDeleteConfirm(id);
  };

  const confirmDelete = async () => {
    if (!deleteConfirm) return;

    try {
      const result = await dispatch(deleteRole(deleteConfirm));
      if (deleteRole.fulfilled.match(result)) {
        setData(data.filter((row) => row.id !== deleteConfirm));
        setDeleteConfirm(null);
      }
    } catch (error) {
      console.error("Error deleting role:", error);
    }
  };

  const handleSaveClick = async (id: number) => {
    try {
      const updateData = {
        id: id, // Include the role ID for update
        roleName: editValues.roleName || "",
        parentId: editValues.parentId || null,
      };

      // Dispatch the update action (using createRole which seems to handle both)
      const result = await dispatch(createRole(updateData));

      // If successful, refresh the roles list
      if (createRole.fulfilled.match(result)) {
        dispatch(fetchRoles()); // Refresh the list
        setEditingId(null);
        setEditValues({});
      }
    } catch (error) {
      console.error("Error updating role:", error);
    }
  };

  const handleChange = (field: keyof Role, value: string) => {
    setEditValues({
      ...editValues,
      [field]: value,
    });
  };

  const handleAdd = () => {
    setNewRole({
      roleName: "",
      parentId: null,
      parent: null,
    });
    setIsAddModalOpen(true);
  };

  const handleAddSave = async (role: Omit<Role, "id">) => {
    try {
      // Dispatch the createRole action
      const result = await dispatch(
        createRole({
          roleName: role.roleName,
          parentId: role.parentId,
        })
      );

      // If successful, you might want to refresh the roles list
      if (createRole.fulfilled.match(result)) {
        dispatch(fetchRoles()); // Refresh the list
      }
    } catch (error) {
      console.error("Error creating role:", error);
    } finally {
      setIsAddModalOpen(false);
    }
  };

  const handleClick = (roleId: number) => {
    navigate(`/assign-permission/${roleId}`);
  };

  if (rolesLoading)
    return (
      <div className="flex justify-center items-center py-8">
        <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
      </div>
    );
  if (rolesError) return <div>Error: {rolesError}</div>;

  return (
    <>
      <AddRoleModal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false), dispatch(resetCreateState());
        }}
        onSave={handleAddSave}
        newRole={newRole}
        setNewRole={setNewRole}
        coreRoles={coreRoles}
      />

      <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6">
        <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] text-black dark:text-white p-4 sm:p-6 rounded-xl shadow-md space-y-4 transition-colors">
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mt-5">
            <button
              onClick={handleAdd}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white px-6 py-2 rounded-md"
            >
              +ADD
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6">
        <div className="flex items-center justify-end bg-white text-black dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] dark:text-white px-4 py-2 rounded-t-xl">
          <div className="flex items-center space-x-2 text-sm">
            <div className="flex items-center gap-2">
              <FaSearch />
              <input
                type="text"
                placeholder="Search here..."
                className="bg-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] dark:text-white px-3 py-2 rounded w-full md:w-auto"
              />
            </div>
            <div className="flex items-center space-x-1">
              <button className="p-1 hover:bg-blue-400 hover:dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] rounded">
                <IoPlaySkipBackSharp size={12} />
              </button>
              <button className="p-1 hover:bg-blue-400 hover:dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] rounded">
                <FaLessThan size={12} />
              </button>
              <span>1</span>
              <button className="p-1 hover:bg-blue-400 hover:dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] rounded">
                <FaGreaterThan size={12} />
              </button>
              <button className="p-1 hover:bg-blue-400 hover:dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] rounded">
                <IoPlaySkipForward size={12} />
              </button>
            </div>
            <div className="flex items-center space-x-1">
              <span>Show Entries</span>
              <select className="dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] dark:text-white text-black text-sm px-1 py-[2px] rounded outline-none">
                <option className="text-black" value="">
                  Select
                </option>
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="25">25</option>
              </select>
            </div>
          </div>
        </div>

        <div className="w-full overflow-x-auto rounded-b-xl border border-gray-300 dark:border-gray-600 shadow-md">
          <table className="w-full min-w-[900px] text-sm text-left text-black bg-white dark:text-white dark:bg-[#0a0f2c]">
            <thead className="bg-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] text-xs uppercase">
              <tr className="text-left border-b border-gray-600">
                <th className="p-3">Role Name</th>
                <th className="p-3">Parent Role</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] p-6 rounded-xl text-black dark:text-white shadow-lg border border-gray-300 dark:border-gray-600">
              {data.map((row) => (
                <tr key={row.id} className="border-b border-gray-700 ">
                  <td className="p-3">
                    {editingId === row.id ? (
                      <input
                        className="bg-blue-900 border border-gray-500 rounded p-1 text-white"
                        value={editValues.roleName || ""}
                        onChange={(e) =>
                          handleChange("roleName", e.target.value)
                        }
                      />
                    ) : (
                      row.roleName
                    )}
                  </td>
                  <td className="p-3">
                    {row.parent ? row.parent.roleName : "None"}
                  </td>
                  <td className="p-3 flex space-x-2">
                    {editingId === row.id ? (
                      <button
                        onClick={() => handleSaveClick(row.id)}
                        className="text-green-400 hover:text-green-200"
                      >
                        <Check size={16} />
                      </button>
                    ) : (
                      <button
                        onClick={() => handleEditClick(row)}
                        className="text-blue-400 hover:text-blue-200 group relative w-full sm:w-auto px-2 py-2 rounded-md flex items-center justify-center"
                      >
                        <Pencil size={16} />
                        <span className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gray-800 text-white text-xs rounded-md px-2 py-1 bottom-full mb-2 whitespace-nowrap">
                          Edit
                        </span>
                      </button>
                    )}
                    {!row.hasPermissions && (
                      <button
                        onClick={() => handleDeleteClick(row.id)}
                        className="group relative w-full sm:w-auto text-red-500 hover:text-red-300 px-2 py-2 rounded-md flex items-center justify-center"
                      >
                        <X size={16} />
                        <span className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gray-800 text-white text-xs rounded-md px-2 py-1 bottom-full mb-2 whitespace-nowrap">
                          Delete
                        </span>
                      </button>
                    )}
                    <button
                      onClick={() => handleClick(row.id)}
                      className="group relative w-full sm:w-auto text-white px-2 py-2 rounded-md flex items-center justify-center"
                    >

                      <FaUserShield className="text-xl text-black dark:text-white" />


                      <span className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gray-800 text-white text-xs rounded-md px-2 py-1 bottom-full mb-2 whitespace-nowrap">
                        Assign Permission
                      </span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-lg font-medium mb-4">Confirm Deletion</h3>
            <p>Are you sure you want to delete this role?</p>
            <div className="flex justify-end space-x-4 mt-6">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 border rounded-md"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-500 text-white rounded-md"
                disabled={deleteLoading}
              >
                {deleteLoading ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )} */}
      <DeleteRoleModal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        onConfirm={confirmDelete}
        isLoading={deleteLoading}
        roleName={data.find((role) => role.id === deleteConfirm)?.roleName}
      />
    </>
  );
};

export default SearchFilter;
