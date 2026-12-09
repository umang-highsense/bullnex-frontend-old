import React from "react";

interface AccountActionsProps {
  isActive: boolean;
  onToggleActive: () => void;
  onEdit: () => void;
  onResetP: () => void;
  onClearL: () => void;
  onLedger: () => void;
    showDeactivate?: boolean;
}

const AccountActions: React.FC<AccountActionsProps> = ({
  isActive,
  onToggleActive,
  onEdit,
  onResetP,
  onClearL,
  onLedger,
  showDeactivate = false,
}) => {
  return (
    <div className="flex flex-wrap gap-2 pt-4">
      <button
        type="button"
        onClick={onToggleActive}
        className={`text-xs px-3 py-1 rounded-full text-white ${isActive ? "bg-green-500" : "bg-gray-500"}`}
      >
        ✓ {isActive ? "Active" : "Inactive"}
      </button>

      <button onClick={onEdit} className="bg-purple-600 text-white text-xs px-2 py-1 rounded-full">✎ Edit</button>
      <button onClick={onResetP} className="bg-cyan-600 text-white text-xs px-2 py-1 rounded-full">↻ Reset P</button>
      <button onClick={onClearL} className="bg-orange-600 text-white text-xs px-2 py-1 rounded-full">✖ Clear L</button>
      <button onClick={onLedger} className="bg-indigo-800 text-white text-xs px-2 py-1 rounded-full">📘 Ledger</button>
       {showDeactivate && (
      <button className="bg-red-700 text-white text-xs px-3 py-1 rounded-full">
        ⊘ Deactivate
      </button>
    )}
    </div>
  );
};

export default AccountActions;
