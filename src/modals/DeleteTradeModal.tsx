import React from "react";
import {
   FaSearch ,FaGreaterThan, FaLessThan, 
} from "react-icons/fa";
import { IoPlaySkipBackSharp,IoPlaySkipForward } from "react-icons/io5";
import { IoClose } from "react-icons/io5";

interface Props {
  onClose: () => void;
}

const DeleteTradeModal: React.FC<Props> = ({ onClose }) => {
  return (
     
    <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
      <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">

      <div className="bg-white  dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] w-full max-w-6xl rounded-xl p-4 text-white relative">
        {/* Close Button */}
        <button
          className="absolute top-2 right-2 text-2xl hover:text-red-500"
          onClick={onClose}
        >
          <IoClose />
        </button>

        {/* Top Bar */}
        <div className="flex justify-between items-center mb-4">
          <div className="text-lg font-semibold text-black dark:text-white">Delete trade</div>
         <div className="flex items-center justify-between bg-white text-black dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] dark:text-white px-4 py-2 rounded-t-md mt-5">
                         <span className="font-semibold"></span>
         
                         <div className="flex items-center space-x-2 text-sm">
                             {/* Search input */}
                             <div className="flex items-center gap-2">
                                 <FaSearch />
                                 <input
                                     type="text"
                                     placeholder="Search here..."
                                     className="bg-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] dark:text-white px-3 py-2 rounded w-full md:w-auto"
                                 />
                             </div>
         
                             {/* Pagination buttons */}
                             <div className="flex items-center space-x-1">
                                 <button className="p-1 hover:bg-blue-400 hover:dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] rounded">
                                     <IoPlaySkipBackSharp size={12} />
                                 </button>
                                 <button className="p-1 hover:bg-blue-400  hover:dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] rounded">
                                     <FaLessThan size={12} />
                                 </button>
                                 <span>1</span>
                                 <button className="p-1 hover:bg-blue-400  hover:dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] rounded">
                                     <FaGreaterThan size={12} />
                                 </button>
                                 <button className="p-1 hover:bg-blue-400  hover:dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] rounded">
                                     <IoPlaySkipForward size={12} />
                                 </button>
                             </div>
         
                             {/* Show Entries */}
                             <div className="flex items-center space-x-1">
                                 <span>Show Entries</span>
                                 <select className="dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] dark:text-white text-black text-sm px-1 py-[2px] rounded outline-none">
                                     <option className="text-black" value="">Select</option>
                                     <option value="5">5</option>
                                     <option value="10">10</option>
                                     <option value="25">25</option>
                                 </select>
                             </div>
                         </div>
                     </div>
        </div>

        {/* Table */}
        <div className="bg-white  dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] p-2 rounded overflow-x-auto">
          <table className="min-w-full border-collapse text-sm text-left text-black">
            <thead className="border-b border-white">
              <tr className="text-black dark:text-white font-medium">
                <th className="px-4 py-2">D</th>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Symbol</th>
                <th className="px-4 py-2">Lot</th>
                <th className="px-4 py-2">Qty</th>
                <th className="px-4 py-2">Order Price</th>
                <th className="px-4 py-2">Net Price</th>
                <th className="px-4 py-2">LTP</th>
                <th className="px-4 py-2">Type</th>
                <th className="px-4 py-2">O.Time</th>
                <th className="px-4 py-2">Execute</th>
                <th className="px-4 py-2">Added By</th>
                <th className="px-4 py-2">IP</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={13} className="text-center py-10 font-semibold dark:text-white">
                  No Matching Records Found
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
    </div>
  );
};

export default DeleteTradeModal;
