import React from "react";

type SubAdminActionsProps = {
  isActive: boolean;
  onToggleActive: () => void;
  onResetP: () => void;
  onClearL: () => void;
};

const SubAdminActions: React.FC<SubAdminActionsProps> = ({
  isActive,
  onToggleActive,
  onResetP,
  onClearL,
}) => {
  return (
    <div className="flex flex-wrap gap-2 pt-4">
      <button
        onClick={onToggleActive}
        className={`text-xs px-3 py-2 rounded-full text-white ${
          isActive ? "bg-green-500" : "bg-gray-500"
        }`}
      >
        ✓ {isActive ? "Active" : "Inactive"}
      </button>

      <button
        onClick={onResetP}
        className="bg-cyan-600 text-white text-xs px-3 py-1 rounded-full"
      >
        ↻ Reset P
      </button>

      <button
        onClick={onClearL}
        className="bg-orange-600 text-white text-xs px-3 py-1 rounded-full"
      >
        ✖ Clear L
      </button>
    </div>
  );
};

export default SubAdminActions;
