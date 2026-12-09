import { useState, useId } from "react";

function McxCard({ mode = "normal" }: { mode?: "normal" | "pro" }) {
  const [mcxScriptPermission, setMcxScriptPermission] = useState("LOT");
  const uniqueId = useId(); 

  return (
    <div className="mb-4">
       <div className="text-sm text-black dark:text-white mb-1">
                            Type
                          </div>
      <div className="flex items-center space-x-4 mb-2">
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
          <span className="ml-2 text-xs text-gray-700 dark:text-white">Lot</span>
        </label>
        {/* FIX Option
        <label className="flex items-center">
          <input
            type="radio"
            name={`mcxPermission-${uniqueId}`}
            value="AMOUNT"
            checked={mcxScriptPermission === "AMOUNT"}
            onChange={(e) => setMcxScriptPermission(e.target.value)}
            className="h-4 w-4 text-[#5B58EF] focus:ring-[#5B58EF] border-gray-300 dark:border-gray-600"
          />
          <span className="ml-2 text-xs text-gray-700 dark:text-white">Amount</span>
        </label> */}

        {/* PERCENTAGE Option */}
        {mode === "pro" && (
        <label className="flex items-center">
          <input
            type="radio"
            name={`mcxPermission-${uniqueId}`} 
            value="leaverage"
            checked={mcxScriptPermission === "leaverage"}
            onChange={(e) => setMcxScriptPermission(e.target.value)}
            className="h-4 w-4 text-[#5B58EF] focus:ring-[#5B58EF] border-gray-300 dark:border-gray-600"
          />
          <span className="ml-2 text-xs text-gray-700 dark:text-white">leaverage</span>
        </label>
        )}
      
      </div>

      {/* Conditional Inputs */}
      {mcxScriptPermission === "LOT" && (
         <div className="mb-4">
         <div className="grid grid-cols-12 gap-2">
           <div className="col-span-6">
             <div className="text-xs text-black dark:text-white mb-1">
             Min LOT Wise Brokerage
             </div>
             <input
               type="text"
               defaultValue=""
               className="bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 w-full h-[34px] text-xs text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF]"
             />
           </div>
           <div className="col-span-6">
             <div className="text-xs text-black dark:text-white mb-1">
             Free Space
             </div>
             <input
               type="number"
               defaultValue="143998900"
               className="bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 w-full h-[34px] text-xs text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF]"
             />
           </div>
         </div>
       </div>
      )}
      {/* {mcxScriptPermission === "AMOUNT" && (
       <div className="mb-4">
       <div className="grid grid-cols-12 gap-2">
         <div className="col-span-6">
           <div className="text-xs text-black dark:text-white mb-1">
           Min AMOUNT Wise Brokerage
           </div>
           <input
             type="text"
             defaultValue=""
             className="bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 w-full h-[34px] text-xs text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF]"
           />
         </div>
         <div className="col-span-6">
           <div className="text-xs text-black dark:text-white mb-1">
           Free Space
           </div>
           <input
             type="number"
             defaultValue="143998900"
             className="bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 w-full h-[34px] text-xs text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF]"
           />
         </div>
       </div>
     </div>
      )} */}

      {mcxScriptPermission === "leaverage" && (
       <div className="mb-4">
       <div className="grid grid-cols-12 gap-2">
         <div className="col-span-6">
           <div className="text-xs text-black dark:text-white mb-1">
             Total * Intraday
           </div>
           <input
             type="number"
             defaultValue="143998900"
             className="bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 w-full h-[34px] text-xs text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF]"
           />
         </div>
         <div className="col-span-6">
           <div className="text-xs text-black dark:text-white mb-1">
             Total * Delivery
           </div>
           <input
             type="number"
             defaultValue="143998900"
             className="bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 w-full h-[34px] text-xs text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF]"
           />
         </div>
       </div>
     </div>
      )}
   
    </div>
  );
}

export default McxCard;
