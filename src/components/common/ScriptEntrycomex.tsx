import React from "react";

export interface FormEntrycomex {
  script: string;
  type: string;
  minOrder: string;
  maxOrder: string;
  positionLimit: string;
}

interface ScriptEntryProps {
  index: number;
  entry: FormEntrycomex;
  onChange: (index: number, field: keyof FormEntrycomex, value: string) => void;
  onDelete: (index: number) => void;
  disableDelete: boolean;
}

const ScriptEntrycomex: React.FC<ScriptEntryProps> = ({
  index,
  entry,
  onChange,
  onDelete,
  disableDelete,
}) => {
  return (
    <div className="mb-6   py-4 relative">
      <div className="grid grid-cols-3 lg:grid-cols-5 gap-2">
        {/* Select Script */}
        <div>
          <label className="block text-xs text-black dark:text-white mb-1">
            Select Script
          </label>
          <select
            value={entry.script}
            onChange={(e) => onChange(index, "script", e.target.value)}
            className="w-full bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 h-[34px] text-xs text-black dark:text-white"
          >
            <option value="">All</option>
            <option className="text-black" value="Script1">Script1</option>
            <option className="text-black" value="Script2">Script2</option>
          </select>
        </div>

        {/* Min Order */}
        <div>
          <label className="block text-xs text-black dark:text-white mb-1 ">
            Min Order
          </label>
          <input
            type="number"
            value={entry.minOrder}
            onChange={(e) => onChange(index, "minOrder", e.target.value)}
            placeholder="Min Order"
            onWheel={(e) => e.currentTarget.blur()}
            className="w-full bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 h-[34px] text-xs text-black dark:text-white appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
          />
        </div>

        {/* Max Order */}
        <div>
          <label className="block text-xs text-black dark:text-white mb-1 ">
            Max Order
          </label>
          <input
            type="number"
            value={entry.maxOrder}
            onChange={(e) => onChange(index, "maxOrder", e.target.value)}
            placeholder="Max Order"
            onWheel={(e) => e.currentTarget.blur()}
            className="w-full bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 h-[34px] text-xs text-black dark:text-white appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
          />
        </div>

        {/* Position Limit */}
        <div>
          <label className="block text-xs text-black dark:text-white mb-1">
            Position Limit
          </label>
          <input
            type="number"
            value={entry.positionLimit}
            onChange={(e) => onChange(index, "positionLimit", e.target.value)}
            placeholder="Position Limit"
            onWheel={(e) => e.currentTarget.blur()}
            className="w-full bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 h-[34px] text-xs text-black dark:text-white appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
          />
        </div>
        <div>
          <label className="block text-xs text-gray-700 dark:text-white mb-1">
            Strike
          </label>
          <input
            type="number"
            placeholder="Strike"
            onWheel={(e) => e.currentTarget.blur()}
            className="w-full  border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 h-[34px] text-xs text-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF] appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
          />
        </div>
      </div>

      {/* Delete Button */}
      {!disableDelete && index > 0 && (
        <button
          onClick={() => onDelete(index)}
          className="absolute top-2 right-2 px-2 text-xs rounded bg-red-600 hover:bg-red-700 text-white cursor-pointer appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
          title="Delete entry"
        >
          ×
        </button>
      )}
    </div>
  );
};

export default ScriptEntrycomex;
