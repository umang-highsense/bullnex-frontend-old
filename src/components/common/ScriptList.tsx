import React, { useState, } from 'react';
// import { CalendarIcon } from "lucide-react";
import {
  FaSearch, FaGreaterThan, FaLessThan,
} from "react-icons/fa";
import { IoPlaySkipBackSharp, IoPlaySkipForward } from "react-icons/io5";

import { Pencil, X, Check, Search, } from "lucide-react";

type MarketRow = {
  id: number;
  Segment: string;
  script: string;
  ExpiryDate: string;
  qty: string;
};
const initialData: MarketRow[] = [
  { id: 1, Segment: "8474435- AKH08", script: "JIOFIN27march2025", ExpiryDate: "06-03-2025 12:36:58", qty: "06-03-2025 12:36:58" },
  { id: 2, Segment: "8474135- AKH08", script: "JIOFIN27march2025", ExpiryDate: "06-03-2025 12:36:58", qty: "06-03-2025 12:36:58" },
  { id: 3, Segment: "8474135- AKH08", script: "JIOFIN27march2025", ExpiryDate: "06-03-2025 12:36:58", qty: "06-03-2025 12:36:58" },
  { id: 4, Segment: "8474135- AKH08", script: "JIOFIN27march2025", ExpiryDate: "06-03-2025 12:36:58", qty: "06-03-2025 12:36:58" },
];
const SearchFilter: React.FC = () => {


  const handleAdd = () => {
    console.log("Add button clicked");
  };
  const [data, setData] = useState<MarketRow[]>(initialData);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValues, setEditValues] = useState<Partial<MarketRow>>({});
  const [market, setMarket] = useState('');
  const [scriptName, setScriptName] = useState('');
  const [clientCode, setClientCode] = useState('');
  // const [expiryDate, setExpiryDate] = useState("");
 
 

  const handleEditClick = (row: MarketRow) => {
    setEditingId(row.id);
    setEditValues(row);
  };

  const handleDeleteClick = (id: number) => {
    setData(data.filter((row) => row.id !== id));
  };

  const handleSaveClick = (id: number) => {
    setData(data.map((row) => (row.id === id ? { ...row, ...editValues } as MarketRow : row)));
    setEditingId(null);
    setEditValues({});
  };

  const handleChange = (field: keyof MarketRow, value: string) => {
    setEditValues({ ...editValues, [field]: field === "ExpiryDate" ? value : value });
  };
  const handleClear = () => {
    setData(initialData);
    setEditingId(null);
    setEditValues({});
  };





  return (
    <>
      <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6">
        <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] text-black dark:text-white p-4 sm:p-6 rounded-xl shadow-md space-y-4 transition-colors">


          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mt-5">
            <div>
              <label className="block text-sm mb-1">Market</label>
              <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
                <select
                  value={market}
                  onChange={(e) => setMarket(e.target.value)}
                  className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 rounded px-3 py-2 w-full lg:w-40"
                >
                  <option className="text-black" value="">Select</option>
                  <option className="text-black" value="NSE">NSE</option>
                  <option className="text-black" value="MCX">MCX</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm mb-1 font-medium">Script (Name + Expiry)</label>
              <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]  w-full ">
                <div className="flex overflow-hidden rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gradient-to-r from-[#0a0a0a] via-[#0e0e0f] to-[#050505db] text-black dark:text-white   
                w-full 
              ">

                  {/* Script Name */}
                  <input
                    type="text"
                    value={scriptName}
                    onChange={(e) => setScriptName(e.target.value)}
                    placeholder="NIFTY 31JUl2025"
                    className="w-full px-4 py-2  bg-transparent "
                  />

         
                </div>
              </div>
            </div>

          
            <div>
              <label className="block text-sm mb-1">Lot Size</label>
              <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
                <input
                  type="number"
                  value={scriptName}
                  onChange={(e) => setScriptName(e.target.value)}
                  placeholder="Lot Number"
                  onWheel={(e) => e.currentTarget.blur()}
                  className="w-full py-2 lg:w-auto bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 px-4  rounded-md appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                />
              </div>
            </div>
            <div className='flex gap-2 items-end'>
            <div>
          <button
            onClick={handleAdd}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white px-6 py-2 rounded-md"
          >
            +ADD
          </button>
          </div>
          <div>
          <button
            onClick={handleClear}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white px-6 py-2 rounded-md"
          >
            Clear
          </button>
          </div>
          <div>
          <button
          
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white px-6 py-2 rounded-md"
          >
            Search
          </button>
          </div>
          </div>
          </div>

<div className='flex justify-end'>
          <div className="relative   sm:flex-row gap-2 sm:gap-4 justify-end ">
            <Search className="absolute justify-end left-1 top-2.5 h-5 w-5 text-gray-400" />
            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
            <input
              type="text"
              name="clientCode"
              value={clientCode}
              onChange={(e) => setClientCode(e.target.value)}
              placeholder="   Search Client Code"
              className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 rounded pl-9 pr-3 py-2 w-60"
            />
            </div>  
          </div>
          </div>
        </div>
      </div>
      <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6">
        <div className="flex items-center justify-between bg-white text-black dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] dark:text-white px-4 py-2 rounded-t-xl ">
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
        <div className="w-full overflow-x-auto rounded-b-xl border border-gray-300 dark:border-gray-600 shadow-md">
          <table className="w-full min-w-[900px] text-sm text-left text-black bg-white dark:text-white dark:bg-[#0a0f2c]">
            <thead className="bg-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] text-xs uppercase">
              <tr className="text-left border-b border-gray-600">
                <th className="p-3">Segment</th>
                <th className="p-3">Script</th>
                <th className="p-3">Expiry Date</th>
                <th className="p-3">Quantity</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] p-6 rounded-xl text-black dark:text-white shadow-lg border border-gray-300 dark:border-gray-600">
              {data.map((row) => (
                <tr key={row.id} className="border-b border-gray-700 hover:bg-blue-800/30">
                  <td className="p-3">
                    {editingId === row.id ? (
                      <input
                        className="bg-blue-900 border border-gray-500 rounded p-1 text-white"
                        value={editValues.Segment || ""}
                        onChange={(e) => handleChange("Segment", e.target.value)}
                      />
                    ) : (
                      row.Segment
                    )}
                  </td>
                  <td className="p-3">
                    {editingId === row.id ? (
                      <input
                        className="bg-blue-900 border border-gray-500 rounded p-1 text-white"
                        value={editValues.script || ""}
                        onChange={(e) => handleChange("script", e.target.value)}
                      />
                    ) : (
                      row.script
                    )}
                  </td>
                  <td className="p-3">
                    {editingId === row.id ? (
                      <input
                        type="datetime"
                        className="bg-blue-900 border border-gray-500 rounded p-1 text-white "
                        value={editValues.ExpiryDate || ""}
                        onChange={(e) => handleChange("ExpiryDate", e.target.value)}
                      />
                    ) : (
                      row.ExpiryDate
                    )}
                  </td>
                  <td className="p-3">
                    {editingId === row.id ? (
                      <input
                        type="text"
                        className="bg-blue-900 border border-gray-500 rounded p-1 text-white w-32"
                        value={editValues.qty || ""}
                        onChange={(e) => handleChange("qty", e.target.value)}
                      />
                    ) : (
                      row.qty
                    )}
                  </td>

                  <td className="p-3 flex space-x-2">
                    {editingId === row.id ? (
                      <button
                        onClick={() => handleSaveClick(row.id)}
                        className="text-green-400 hover:text-green-200"
                      >
                        <Check size={16} />
                      </button>
                    ) : (
                      <button
                        onClick={() => handleEditClick(row)}
                        className="text-blue-400 hover:text-blue-200"
                      >
                        <Pencil size={16} />
                      </button>
                    )}
                    <button
                      onClick={() => handleDeleteClick(row.id)}
                      className="text-red-500 hover:text-red-300"
                    >
                      <X size={16} />
                    </button>
                  </td>
                </tr>
              ))}

            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default SearchFilter;
