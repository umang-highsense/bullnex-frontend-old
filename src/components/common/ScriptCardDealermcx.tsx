import { useState, useId } from "react";

function McxCard() {
  const [mcxScriptPermission, setMcxScriptPermission] = useState("FIX");
  const uniqueId = useId(); 

  return (
    <div className="mb-4 ">
      <div className="flex items-center space-x-4 mb-2">
        {/* FIX Option */}
        <label className="flex items-center">
          <input
            type="radio"
            name={`mcxPermission-${uniqueId}`}
            value="FIX"
            checked={mcxScriptPermission === "FIX"}
            onChange={(e) => setMcxScriptPermission(e.target.value)}
            className="h-4 w-4 text-[#5B58EF] focus:ring-[#5B58EF] border-gray-300 dark:border-gray-600"
          />
          <span className="ml-2 text-xs text-gray-700 dark:text-white">FIX</span>
        </label>

        {/* PERCENTAGE Option */}
        <label className="flex items-center">
          <input
            type="radio"
            name={`mcxPermission-${uniqueId}`} 
            value="PERCENTAGE"
            checked={mcxScriptPermission === "PERCENTAGE"}
            onChange={(e) => setMcxScriptPermission(e.target.value)}
            className="h-4 w-4 text-[#5B58EF] focus:ring-[#5B58EF] border-gray-300 dark:border-gray-600"
          />
          <span className="ml-2 text-xs text-gray-700 dark:text-white">PERCENTAGE</span>
        </label>
            {/* LOT Option */}
            <label className="flex items-center">
          <input
            type="radio"
            name={`mcxPermission-${uniqueId}`}
            value="LOT"
            checked={mcxScriptPermission === "LOT"}
            onChange={(e) => setMcxScriptPermission(e.target.value)}
            className="h-4 w-4 text-[#5B58EF] focus:ring-[#5B58EF] border-gray-300 dark:border-gray-600"
          />
          <span className="ml-2 text-xs text-gray-700 dark:text-white">LOT</span>
        </label>
      </div>

      {/* Conditional Inputs */}
      {mcxScriptPermission === "FIX" && (
        <div className="mb-4">
          <label className="block text-xs text-black dark:text-white mb-1">
            Min Fix Wise Brokerage
          </label>
          <input
            type="number"
            onWheel={(e) => e.currentTarget.blur()}
            className="w-full bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 h-[34px] text-xs text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#5B58EF] appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
          />
        </div>
      )}

      {mcxScriptPermission === "PERCENTAGE" && (
        <div className="mb-4">
          <label className="block text-xs text-black dark:text-white mb-1">
            Min Percentage Wise Brokerage
          </label>
          <input
            type="number"
            onWheel={(e) => e.currentTarget.blur()}
            className="w-full bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 h-[34px] text-xs text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#5B58EF] appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
          />
        </div>
      )}
      {mcxScriptPermission === "LOT" && (
        <div className="mb-4">
          <label className="block text-xs text-black dark:text-white mb-1">
            Min LOT Wise Brokerage
          </label>
          <input
            type="number"
             onWheel={(e) => e.currentTarget.blur()}
            className="w-full bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 h-[34px] text-xs text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#5B58EF] appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
          />
        </div>
      )}
    </div>
  );
}

export default McxCard;
