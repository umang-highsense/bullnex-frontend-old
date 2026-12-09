import React, { useState } from 'react';
import { FaFilter } from 'react-icons/fa';

const SearchFilter: React.FC = () => {
  const [market, setMarket] = useState('');
  const [script, setScript] = useState('');
  const [master, setMaster] = useState('');
  const [client, setClient] = useState('');
   const [showFilters, setShowFilters] = useState(false);

  const handleClear = () => {
    setMarket('');
    setScript('');
    setMaster('');
    setClient('');
  };

  const handleSearch = () => {
    console.log({ market, script, master, client });
  };

  return (
   <>
   <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6"> 
    <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 p-5 rounded-xl shadow-md w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Market */}
        <div>
          <label className="block text-sm mb-1 text-black dark:text-white">Market</label>
          <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
          <select
            value={market}
            onChange={(e) => setMarket(e.target.value)}
            className="w-full px-3 py-2 rounded-md bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 focus:outline-none"
          >
            <option value="">Select Market</option>
            <option value="NSE">NSE</option>
            <option value="MCX">MCX</option>
          </select>
          </div>
        </div>

        {/* Script */}
        <div>
          <label className="block text-sm mb-1 text-black dark:text-white">Script</label>
          <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
          <input
            type="text"
            value={script}
            onChange={(e) => setScript(e.target.value)}
            placeholder="Select Script"
            className="w-full px-3 py-2 rounded-md bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 focus:outline-none"
          />
          </div>
        </div>

        {/* Master */}
        <div>
          <label className="block text-sm mb-1 text-black dark:text-white">Master</label>
          <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
          <input
            type="text"
            value={master}
            onChange={(e) => setMaster(e.target.value)}
            placeholder="Select Master"
            className="w-full px-3 py-2 rounded-md bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 focus:outline-none"
          />
          </div>
        </div>

        {/* Client */}
        <div>
          <label className="block text-sm mb-1 text-black dark:text-white">Client</label>
          <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
          <input
            type="text"
            value={client}
            onChange={(e) => setClient(e.target.value)}
            placeholder="Select Client"
            className="w-full px-3 py-2 rounded-md bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 focus:outline-none"
          />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex sm:justify-start gap-2 items-end">
          <button
            onClick={handleSearch}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white rounded-md  w-full sm:w-auto"
          >
            Search
          </button>
          <button
            onClick={handleClear}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white rounded-md  w-full sm:w-auto"
          >
            🧹 Clear
          </button>
        </div>
      </div>
    </div>
    </div>
    <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] max-w-sm mt-6">
     <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 p-5 rounded-xl shadow-md w-full max-w-sm relative">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-black dark:text-white">Allow Block Script</h2>
        <button onClick={() => setShowFilters(!showFilters)} className="text-gray-500">
          <FaFilter />
        </button>
      </div>
<div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
      <input
        type="text"
        placeholder="Search"
        className="w-full px-4 py-2 rounded-md bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 dark:placeholder:text-gray-300 focus:outline-none"
      />
      </div>

      {/* Filter Dropdown */}
      {showFilters && (
        <div className="absolute top-20 left-0 w-full bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 rounded-md shadow-md p-4 mt-9 z-10">
          <p className="text-sm mb-2">📋 Filter Options</p>
          <div className="space-y-2">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-blue-500" />
              Option A
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-blue-500" />
              Option B
            </label>
          </div>
        </div>
      )}
    </div>
    </div>
   </> 
  );
};

export default SearchFilter;
