// components/BlockedScripts.tsx
import React from "react";

const blockedScripts = [
  { script: "BSE", blockedBy: "BLOCKED BY NSE" },
  { script: "HINDCOPPER", blockedBy: "BLOCKED BY NSE" },
  { script: "INDUSINDBK", blockedBy: "BLOCKED BY NSE" },
  { script: "MANAPPURAM", blockedBy: "BLOCKED BY NSE" },
];

const BlockedScripts: React.FC = () => {
    
  return (
    <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6">
    <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] p-6 rounded-xl text-black dark:text-white shadow-lg border border-gray-300 dark:border-gray-600 w-full ">
      <div className="grid grid-cols-2 font-semibold text-sm border-b border-gray-300 dark:border-gray-700 pb-2 mb-2">
        <span>Script:</span>
        <span>Blocked By</span>
      </div>
      {blockedScripts.map((item, idx) => (
        <div
          key={idx}
          className="grid grid-cols-2 text-sm py-1 last:border-0"
        >
          <span>{item.script}</span>
          <span className="text-gray-700 dark:text-gray-300">{item.blockedBy}</span>
        </div>
      ))}
     <div className="flex justify-center mt-6">
          <button
            // onClick={handleClear}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white px-6 py-1 rounded-md"
          >
            Upload
          </button>
          </div> 
    </div>
    </div>
  );
};

export default BlockedScripts;
