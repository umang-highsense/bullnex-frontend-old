import { useState, useId } from "react";

function McxCard() {
  const [mcxScriptPermission, setMcxScriptPermission] = useState("FIX");
  const uniqueId = useId(); 

  return (
    <div className="mb-4  p-4 ">
      {/* <label className="block text-xs text-gray-600 dark:text-white mb-1">
        Allow MCX Scripts
      </label> */}
      <div className="flex items-center space-x-4 mb-2">
      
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
    </div>
  );
}

export default McxCard;
