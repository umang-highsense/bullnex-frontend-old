import React from "react";

export interface FormEntry {
  script: string;
  type: string;
  minOrder: string;
  maxOrder: string;
  positionLimit: string;
}

interface ScriptEntryProps {
  index: number;
  entry: FormEntry;
  onChange: (index: number, field: keyof FormEntry, value: string) => void;
  onDelete: (index: number) => void;
  disableDelete: boolean;
}

const ScriptEntry: React.FC<ScriptEntryProps> = ({
  index,
  entry,
  onChange,
  onDelete,
  disableDelete,
}) => {
  return (
    <div className="mb-6 py-4  relative">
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
            <option className="text-black" value="">All</option>
            <option className="text-black" value="Script1">Script1</option>
            <option className="text-black" value="Script2">Script2</option>
          </select>
        </div>

        {/* L/Q/V */}
        <div>
          <label className="block text-xs text-black dark:text-white mb-1 ">
            L/Q/V
          </label>
          <select
            value={entry.type}
            onChange={(e) => onChange(index, "type", e.target.value)}
            className="w-full bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 h-[34px] text-xs text-black dark:text-white"
          >
            <option className="text-black" value="">Lot</option>
            <option className="text-black" value="Qty">Qty</option>
            <option className="text-black" value="Value">Value</option>
          </select>
        </div>

        {/* Min Order */}
        <div>
          <label className="block text-xs text-black dark:text-white mb-1">
            Min Order
          </label>
          <input
            type="text"
            value={entry.minOrder}
            onChange={(e) => onChange(index, "minOrder", e.target.value)}
            placeholder="L/Q/V"
            className="w-full bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 h-[34px] text-xs text-black dark:text-white"
          />
          
        </div>

        {/* Max Order */}
        <div>
          <label className="block text-xs text-black dark:text-white mb-1">
            Max Order
          </label>
          <input
            type="text"
            value={entry.maxOrder}
            onChange={(e) => onChange(index, "maxOrder", e.target.value)}
            placeholder="L/Q/V"
            className="w-full bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 h-[34px] text-xs text-black dark:text-white"
          />
        </div>

        {/* Position Limit */}
        <div>
          <label className="block text-xs text-black dark:text-white mb-1">
            Position Limit
          </label>
          <input
            type="text"
            value={entry.positionLimit}
            onChange={(e) => onChange(index, "positionLimit", e.target.value)}
            placeholder=" L/Q/V"
            className="w-full bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 h-[34px] text-xs text-black dark:text-white"
          />
        </div>
      </div>

      {/* Delete Button */}
    {!disableDelete && index > 0 &&(
        <button
          onClick={() => onDelete(index)}
          className="absolute top-0 right-2 px-2 text-xs rounded bg-red-600 hover:bg-red-700 text-white cursor-pointer"
          title="Delete entry"
        >
          ×
        </button>
      )}
    </div>
  );
};

export default ScriptEntry;
