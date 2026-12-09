import React from "react";
import { Loader2 } from "lucide-react";

interface DeleteRoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading: boolean;
  roleName?: string;
}

const DeleteRoleModal: React.FC<DeleteRoleModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  isLoading,
  roleName,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center">
      <div className="rounded-lg p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6 w-full max-w-md">
        <div className="bg-white dark:bg-[#1a1a1a] text-black dark:text-white p-6 rounded-lg shadow-lg space-y-4 w-full max-w-md">
          <h2 className="text-lg font-semibold">Confirm Deletion</h2>
          <div className="space-y-4">
            <p>
              Are you sure you want to delete the role{" "}
              {roleName && <span className="font-semibold">"{roleName}"</span>}?
            </p>
          </div>
          <div className="flex justify-end space-x-4 mt-6">
            <button
              onClick={onClose}
              disabled={isLoading}
              className="px-4 py-2 border rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={isLoading}
              className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Delete"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteRoleModal;
