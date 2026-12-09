import { useState, useId,  } from "react";


function McxCard() {
  const [mcxScriptPermission, setMcxScriptPermission] = useState("Allow");
  const uniqueId = useId();



  return (
    <div className="grid grid-cols-1 md:grid-cols-2">

      <div className="mb-4  ">
        <label className="block text-xs text-gray-600 dark:text-white mb-1">
          Type
        </label>
        <div className="flex items-center space-x-4 mb-2">
          {/* Allow Option */}
          <label className="flex items-center">
            <input
              type="radio"
              name={`mcxPermission-${uniqueId}`}
              value="Allow"
              checked={mcxScriptPermission === "Allow"}
              onChange={(e) => setMcxScriptPermission(e.target.value)}
              className="h-4 w-4 text-[#5B58EF] focus:ring-[#5B58EF] border-gray-300 dark:border-gray-600"
            />
            <span className="ml-2 text-xs text-gray-700 dark:text-white">Allow</span>
          </label>

          {/* Block Option */}
          <label className="flex items-center">
            <input
              type="radio"
              name={`mcxPermission-${uniqueId}`}
              value="Block"
              checked={mcxScriptPermission === "Block"}
              onChange={(e) => setMcxScriptPermission(e.target.value)}
              className="h-4 w-4 text-[#5B58EF] focus:ring-[#5B58EF] border-gray-300 dark:border-gray-600"
            />
            <span className="ml-2 text-xs text-gray-700 dark:text-white">Block</span>
          </label>
        </div>
      </div>
    
    </div>

  );
}

export default McxCard;
