// components/TableToolbar.tsx

import React from "react";
import { FaSearch, FaGreaterThan, FaLessThan } from "react-icons/fa";
import { IoPlaySkipBackSharp, IoPlaySkipForward } from "react-icons/io5";

interface Props {
  searchValue: string;
  onSearchChange: (value: string) => void;
  currentPage: number;
  onPageChange: (page: number) => void;
  entriesPerPage: number;
  onEntriesChange: (value: number) => void;
}

const TableToolbar: React.FC<Props> = ({
  searchValue,
  onSearchChange,
  currentPage,
  onPageChange,
  entriesPerPage,
  onEntriesChange,
}) => {
  return (
    <div className="flex items-center justify-between bg-white text-black dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] dark:text-white px-4 py-2 rounded-t-md mt-5">
      <div className="flex items-center gap-2">
        <FaSearch />
        <input
          type="text"
          placeholder="Search here..."
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          className="bg-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] dark:text-white px-3 py-2 rounded"
        />
      </div>

      <div className="flex items-center space-x-1">
        <button onClick={() => onPageChange(1)} className="p-1 hover:bg-blue-400 dark:hover:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] rounded">
          <IoPlaySkipBackSharp size={12} />
        </button>
        <button onClick={() => onPageChange(currentPage - 1)} className="p-1 hover:bg-blue-400 dark:hover:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] rounded">
          <FaLessThan size={12} />
        </button>
        <span>{currentPage}</span>
        <button onClick={() => onPageChange(currentPage + 1)} className="p-1 hover:bg-blue-400 dark:hover:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] rounded">
          <FaGreaterThan size={12} />
        </button>
        <button onClick={() => onPageChange(999)} className="p-1 hover:bg-blue-400 dark:hover:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] rounded">
          <IoPlaySkipForward size={12} />
        </button>
      </div>

      <div className="flex items-center space-x-1">
        <span>Show Entries</span>
        <select
          value={entriesPerPage}
          onChange={(e) => onEntriesChange(Number(e.target.value))}
          className="dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] dark:text-white text-black text-sm px-1 py-[2px] rounded outline-none"
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={25}>25</option>
        </select>
      </div>
    </div>
  );
};

export default TableToolbar;
// import React, { useState } from "react";
// import { IoClose } from "react-icons/io5";
// import DataTable from "react-data-table-component";
// import TableToolbar from "./TableToolbar";

// interface Props {
//   onClose: () => void;
// }

// const columns = [
//   { name: "D", selector: (row: any) => row.d, sortable: true },
//   { name: "Name", selector: (row: any) => row.name, sortable: true },
//   { name: "Symbol", selector: (row: any) => row.symbol, sortable: true },
//   { name: "Lot", selector: (row: any) => row.lot, sortable: true },
//   { name: "Qty", selector: (row: any) => row.qty, sortable: true },
//   { name: "Order Price", selector: (row: any) => row.orderPrice, sortable: true },
//   { name: "Net Price", selector: (row: any) => row.netPrice, sortable: true },
//   { name: "LTP", selector: (row: any) => row.ltp, sortable: true },
//   { name: "Type", selector: (row: any) => row.type, sortable: true },
//   { name: "O.Time", selector: (row: any) => row.ordertime, sortable: true },
//   { name: "Execute", selector: (row: any) => row.execute, sortable: true },
//   { name: "Added By", selector: (row: any) => row.addedBy, sortable: true },
//   { name: "IP", selector: (row: any) => row.ip, sortable: true },
// ];

// Example dummy data
// const allData = [
  // Add your real data here
  // { d: "", name: "ABC", symbol: "XYZ", lot: 2, ... }
// ];

// const DeleteTradeModal: React.FC<Props> = ({ onClose }) => {
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);
//   const [entries, setEntries] = useState(10);

//   const filteredData = allData.filter((item) =>
//     Object.values(item).some((value) =>
//       value.toString().toLowerCase().includes(search.toLowerCase())
//     )
//   );

//   const paginatedData = filteredData.slice((page - 1) * entries, page * entries);

//   return (
//     <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
//       <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
//         <div className="bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] w-full max-w-6xl rounded-xl p-4 text-white relative">
//           {/* Close Button */}
//           <button
//             className="absolute top-2 right-2 text-2xl hover:text-red-500"
//             onClick={onClose}
//           >
//             <IoClose />
//           </button>

//           <div className="text-lg font-semibold text-black dark:text-white mb-3">
//             Delete Trade
//           </div>

//           {/* Reusable Toolbar */}
//           <TableToolbar
//             searchValue={search}
//             onSearchChange={setSearch}
//             currentPage={page}
//             onPageChange={setPage}
//             entriesPerPage={entries}
//             onEntriesChange={(val) => {
//               setEntries(val);
//               setPage(1);
//             }}
//           />

//           {/* Data Table */}
//           <div className="mt-3 bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] p-2 rounded overflow-x-auto">
//             <DataTable
//               columns={columns}
//               data={paginatedData}
//               noDataComponent={
//                 <div className="text-center py-10 font-semibold dark:text-white">
//                   No Matching Records Found
//                 </div>
//               }
//               customStyles={{
//                 headCells: {
//                   style: {
//                     fontWeight: 'bold',
//                     backgroundColor: 'transparent',
//                     color: 'inherit',
//                   },
//                 },
//                 rows: {
//                   style: {
//                     color: 'black',
//                   },
//                 },
//               }}
//               pagination={false}
//               dense
//             />
//           </div>
//         </div>   
//       </div>
//     </div>
//   );
// };

// export default DeleteTradeModal;
