import React, { useState } from 'react';
import { Search } from "lucide-react";


const clients = Array(5).fill("JIOFIN27march2025");
const columns = ["A", "B", "C", "D", "E", "F", "G", "H"];

const SearchFilter: React.FC = () => {
  const [market, setMarket] = useState('');

  const [client, setClient] = useState('');

  const [clientCode, setClientCode] = useState('');
  
 

  const handleClear = () => {
    setMarket('');
    setClient('');
    setClientCode('');

  };

  const handleSearch = () => {
    console.log({ market, client,clientCode,});
  };

  return (
    <>
    <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6">
      <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] text-black dark:text-white p-4 sm:p-6 rounded-xl shadow-md space-y-4 transition-colors">
        <div className="flex flex-wrap gap-4 items-end justify-between">
        <div className="flex flex-col lg:flex-row lg:flex-wrap gap-4">
         
        <div>
            <label className="block text-sm mb-1">Market</label>
            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
          <select
            value={market}
            onChange={(e) => setMarket(e.target.value)}
            className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 rounded px-3 py-2 w-full lg:w-40"
          >
            <option  className="text-black" value="">Select</option>
            <option className="text-black" value="NSE">NSE</option>
            <option className="text-black" value="MCX">MCX</option>
          </select>
          </div>
          </div>
          <div>
            <label className="block text-sm mb-1">Client</label>
            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
          <input
            type="text"
            value={client}
            onChange={(e) => setClient(e.target.value)}
            placeholder="Search user"
            className="w-full lg:w-auto bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 px-4 py-2 rounded-md"
          />
          </div>
          </div>
        
         
           <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 justify-end mt-5">
          <button
            onClick={handleSearch}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white px-6 py-2 rounded-md"
          >
            Search
          </button>
           <button
            onClick={handleClear}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white  px-6 py-2 rounded-md "
          >
            Clear
          </button>
          
        
        </div>

      </div>

      <div className="relative  sm:flex-row gap-2 sm:gap-4 justify-end mt-5">
            <Search className="absolute justify-end left-1 top-2.5 h-5 w-5 text-gray-400" />
             <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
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
     <div className="w-full overflow-x-auto rounded-xl shadow-lg bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))]   text-black dark:text-white ">
      <table className="min-w-[700px] w-full text-sm text-left text-gray-800 dark:text-white ">
        <thead>
          <tr className="border-b border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)]">
            <th className="px-4 sm:px-6 py-3 font-bold">Client</th>
            {columns.map((col) => (
              <th key={col} className="px-4 sm:px-6 py-3 font-bold">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {clients.map((client, index) => (
            <tr
              key={index}
              className="border-b border-gray-200 dark:border-gray-700  transition"
            >
              <td className="px-4 sm:px-6 py-4 whitespace-nowrap">{client}</td>
              {columns.map((col) => (
                <td key={col} className="px-4 sm:px-6 py-4">
                  N
                </td>
              ))}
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
