import React from "react";

interface CommissionEntryProps {
  index: number;
  entry: {
    script: string;
    delivery: string;
    intraday: string;
  };
  onChange: (index: number, field: string, value: string) => void;
  onDelete: (index: number) => void;
  canDelete: boolean; 
  totalEntries: number;
}

const CommissionEntry: React.FC<CommissionEntryProps> = ({
  index,
  entry,
  onChange,
  onDelete,
  canDelete,
  totalEntries,
}) => {
  return (
    <div className="relative grid grid-cols-1 md:grid-cols-4 gap-4 p-2 rounded-xl mb-4 bg-gradient-panel ">
      {/* Close Button */}
      {canDelete && index > 0 && (
        <button
          onClick={() => onDelete(index)}
          className="absolute right-1 top-1 px-2 text-xs rounded bg-red-600 hover:bg-red-700 text-white cursor-pointer"
          title="Remove"
        >
          ×
        </button>
      )}

      {/* Selected Script */}
      <div className="mt-2">
        <label className="block text-xs text-black dark:text-white mb-1">
          Selected Script
        </label>
        <div className="relative">
          <select
            value={entry.script}
            onChange={(e) => onChange(index, "script", e.target.value)}
            className="w-full bg-gradient-panel border border-gray-800 rounded-md py-2 px-3 appearance-none text-sm text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF]"
          >
            <option value="all">All</option>
            {totalEntries > 1 && (
              <>
                <option className="text-gray-500" value="script1">
                  Script 1
                </option>
                <option className="text-gray-500" value="script2">
                  Script 2
                </option>
              </>
            )}
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
            <svg
              className="h-4 w-4 fill-current text-black dark:text-white"
              viewBox="0 0 20 20"
            >
              <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Delivery Comm */}
      <div className="mt-2">
        <label className="block text-xs text-black dark:text-white mb-1">
          All
        </label>
        <input
          type="number"
          value={entry.delivery}
          onChange={(e) => onChange(index, "delivery", e.target.value)}
          onWheel={(e) => e.currentTarget.blur()}
          className="w-full bg-gradient-panel border border-gray-800 rounded-md py-2 px-3 text-sm text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#5B58EF] appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
        />
      </div>

      {/* Intraday Comm */}
      <div className="mt-2">
        <label className="block text-xs text-black dark:text-white mb-1">
 All
        </label>
        <input
          type="number"
          value={entry.intraday}
          onChange={(e) => onChange(index, "intraday", e.target.value)}
          onWheel={(e) => e.currentTarget.blur()}
          className="w-full bg-gradient-panel border border-gray-800 rounded-md py-2 px-3 text-sm text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#5B58EF] appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
        />
      </div>
       <div className="mt-2">
        <label className="block text-xs text-black dark:text-white mb-1">
 All
        </label>
        <input
          type="number"
          value={entry.intraday}
          onChange={(e) => onChange(index, "intraday", e.target.value)}
          onWheel={(e) => e.currentTarget.blur()}
          className="w-full bg-gradient-panel border border-gray-800 rounded-md py-2 px-3 text-sm text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#5B58EF] appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
        />
      </div>

      

  
    </div>
  );
};

export default CommissionEntry;
