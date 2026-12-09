import React, { useState } from "react";

type TableRow = {
  userName: string;
  backEntry: number;
  oldBalance: number;
  entry: number;
  week: number;
  jv: number;
  total: number;
  newTrialBalance: number;
  mismatch: number;
};

const data: TableRow[] = [
  {
    userName: "2025-2025",
    backEntry: 1.26859,
    oldBalance: 1.26859,
    entry: -0.11,
    week: -0.00211,
    jv: 1.26859,
    total: 1.26859,
    newTrialBalance: 1.26859,
    mismatch: 1.26859,
  },
  {
    userName: "ABI - AABH1 (RIN)",
    backEntry: 0.89927,
    oldBalance: 0.89927,
    entry: -0.28,
    week: -0.00211,
    jv: 0.89927,
    total: 0.89927,
    newTrialBalance: 0.89927,
    mismatch: 0.89927,
  },
  {
    userName: "ABI - AABH1 (RIN)",
    backEntry: 1.04763,
    oldBalance: 1.04763,
    entry: -0.11,
    week: -0.00155,
    jv: 1.04763,
    total: 1.04763,
    newTrialBalance: 1.04763,
    mismatch: 1.04763,
  },
  {
    userName: "ABI - AABH1 (RIN)",
    backEntry: 0,
    oldBalance: 0,
    entry: 0,
    week: 0,
    jv: 0,
    total: 0,
    newTrialBalance: 0,
    mismatch: 0,
  },
   {
    userName: "ABI - AABH1 (RIN)",
    backEntry: 0,
    oldBalance: 0,
    entry: 0,
    week: 0,
    jv: 0,
    total: 0,
    newTrialBalance: 0,
    mismatch: 0,
  },
];

const TableComponent: React.FC = () => {
       const [selected, setSelected] = useState<boolean[]>(Array(data.length).fill(false));
      const [selectAll, setSelectAll] = useState(false);
    
      const toggleAll = () => {
        const value = !selectAll;
        setSelectAll(value);
        setSelected(Array(data.length).fill(value));
      };
    
      const toggleRow = (index: number) => {
        const updated = [...selected];
        updated[index] = !updated[index];
        setSelected(updated);
        setSelectAll(updated.every((v) => v));
      };
  return (
    <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6">
    <div className="overflow-auto rounded-xl shadow-md bg-white text-black dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))]  dark:text-white">
      <table className="min-w-[1000px] w-full table-auto text-sm text-left">
        <thead>
          <tr className="border-b border-gray-400 dark:border-gray-600 bg-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)]">
            <th className="p-2">
             <input type="checkbox" checked={selectAll} onChange={toggleAll} />
            </th>
            <th className="p-2">User Name</th>
            <th className="p-2">Back Entry</th>
            <th className="p-2">Old Balance</th>
            <th className="p-2">Entry</th>
            <th className="p-2">Week</th>
            <th className="p-2">JV</th>
            <th className="p-2">Total</th>
            <th className="p-2">New Trial Balance</th>
            <th className="p-2">Mismatch</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr
              key={idx}
              className="border-b border-slate-300 dark:border-slate-700 transition"
            >
              <td className="p-2">
                 <input
                  type="checkbox"
                  checked={selected[idx]}
                  onChange={() => toggleRow(idx)}
                />
              </td>
              <td className="p-2">{row.userName}</td>
              <td className={`p-2 ${row.backEntry < 1 ? "bg-red-200 dark:bg-red-800" : ""}`}>
                {row.backEntry}
              </td>
              <td className="p-2">{row.oldBalance}</td>
              <td className="p-2">{row.entry}</td>
              <td className={`p-2 ${row.week < 0 ? "bg-red-100 dark:bg-red-800" : ""}`}>
                {row.week}
              </td>
              <td className="p-2">{row.jv}</td>
              <td className={`p-2 ${row.total < 1 ? "bg-blue-100 dark:bg-blue-800" : ""}`}>
                {row.total}
              </td>
              <td className="p-2">{row.newTrialBalance}</td>
              <td className="p-2">{row.mismatch}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
  );
};

export default TableComponent;
