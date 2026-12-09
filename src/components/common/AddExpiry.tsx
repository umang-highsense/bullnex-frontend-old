import React, { useState, useRef } from 'react';
import { CalendarIcon } from "lucide-react";
import {
  FaSearch, FaGreaterThan, FaLessThan,
} from "react-icons/fa";
import { IoPlaySkipBackSharp, IoPlaySkipForward } from "react-icons/io5";
import { IoMdCloudUpload } from 'react-icons/io';
// import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";


const SearchFilter: React.FC = () => {
  const [market, setMarket] = useState('');
  const [script, setScript] = useState('');
  const [scriptName, setScriptName] = useState('');
  const [client, setClient] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [clientCode, setClientCode] = useState('');
  const [updated, setUpdated] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const endDateRef = useRef<HTMLInputElement>(null);
  const expiryDateRef = useRef<HTMLInputElement>(null);


  const openDatePicker = () => {
    inputRef.current?.showPicker?.(); // modern browsers
    inputRef.current?.focus();        // fallback
  };
  const openEndDatePicker = () => {
    endDateRef.current?.showPicker?.(); // modern browsers
    endDateRef.current?.focus();        // fallback
  };
  const openExpiryDatePicker = () => {
    expiryDateRef.current?.showPicker?.(); // modern browsers
    expiryDateRef.current?.focus();        // fallback
  };

  const handleClear = () => {
    setMarket('');
    setScriptName('');
    setClient('');
    setStartDate('');
    setEndDate('');
    setClientCode('');
    setUpdated(false);
    setDeleted(false);
  };

  const handleSearch = () => {
    console.log({ market,script, scriptName, client, startDate, endDate, clientCode, updated, deleted });
  };
  


  return (
    <>
     <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
      <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] text-black dark:text-white p-4 sm:p-6 rounded-xl shadow-md space-y-4 transition-colors">
        <div className="flex flex-col lg:flex-row lg:flex-wrap gap-4">

          
           <div>
                                <label className="block text-sm mb-1">Market</label>
                                <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                    <select
                                        name="master"
                                       value={market}
              onChange={(e) => setMarket(e.target.value)}
                                        className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 rounded px-3 py-2 w-full lg:w-40"
                                    >
                                        <option value="">Select</option>
                                        <option value="master1">Master 1</option>
                                        <option value="master2">Master 2</option>
                                    </select>
                                </div>
                            </div>

          <div>
            <label className="block text-sm mb-1">Script</label>
            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
            <select
              value={script}
              onChange={(e) => setScript(e.target.value)}
              className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 rounded px-3 py-2 w-full lg:w-40"
            >
              <option className='text-black' value="">All Select</option>
              <option className='text-black' value="NSE">NSE</option>
              <option className='text-black' value="MCX">MCX</option>
            </select>
            </div>
          </div>

          {/* Start Date */}
          <div>
            <label className="block text-sm mb-1">Start Date</label>
            <div className="relative">
              <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
              <input
                type="date"
                ref={inputRef}
                placeholder="dd-mm-yyyy"
                onClick={openDatePicker}
                className="custom-date-input block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2 pl-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              </div>
              <div
                onClick={openDatePicker}
                className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer text-gray-400"
              >
                <CalendarIcon className="h-5 w-5" />
              </div>
            </div>
          </div>
          <div>
            <label className="block text-sm mb-1">End Date</label>
            <div className="relative">
              <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
              <input
                type="date"
                ref={endDateRef}
                placeholder="dd-mm-yyyy"
                onClick={openEndDatePicker}
                className="custom-date-input block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2 pl-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              </div>
              <div
                onClick={openEndDatePicker}
                className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer text-gray-400"
              >
                <CalendarIcon className="h-5 w-5" />
              </div>
            </div>
          </div>
           <div>
            <label className="block text-sm mb-1">Expiry Date</label>
            <div className="relative">
              <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
              <input
                type="date"
                ref={expiryDateRef}
                placeholder="dd-mm-yyyy"
                onClick={openExpiryDatePicker}
                className="custom-date-input block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2 pl-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              </div>
              <div
                onClick={openExpiryDatePicker}
                className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer text-gray-400"
              >
                <CalendarIcon className="h-5 w-5" />
              </div>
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
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white px-6 py-2 rounded-md"
            >
              Clear
            </button>

            <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium border rounded-md bg-white dark:bg-transparent hover:bg-blue-600 hover:text-white focus:outline-none focus:ring-2 border-blue-600 dark:border-white">

<IoMdCloudUpload className="w-4 h-4 text-black dark:text-white" />
<span className="dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b]">
    Upload
</span>
</button>
          </div>
          

          {/* <div className="relative w-full lg:w-auto">
          <input
            type="text"
            value={clientCode}
            onChange={(e) => setClientCode(e.target.value)}
            placeholder="Search Client Code"
            className="w-full bg-gray-100 dark:bg-[#1F1B47] text-black dark:text-white px-8 py-2 rounded-md placeholder-purple-300"
          />
          <span className="absolute left-2 top-2.5 text-gray-500 dark:text-purple-300">🔍</span>
        </div> */}
        </div>


        {/* <div className="relative  sm:flex-row gap-2 sm:gap-4 justify-end mt-5">
            <Search className="absolute justify-end left-1 top-2.5 h-5 w-5 text-gray-400" />
            <input
              type="text"
              name="clientCode"
              value={clientCode}
              onChange={(e) => setClientCode(e.target.value)}
              placeholder="   Search Client Code"
              className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 rounded pl-9 pr-3 py-2 w-60"
            />
          </div> */}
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
             <tr>
              <th className="px-4 py-3 text-left text-sm font-medium">Sagment</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Script</th>
              <th className="px-4 py-3 text-left text-sm font-medium"> Start Date</th>
              <th className="px-4 py-3 text-left text-sm font-medium">End Date </th>
              <th className="px-4 py-3 text-left text-sm font-medium">Expiry Date</th>
               <th className="px-4 py-3 text-left text-sm font-medium">Ip Address</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Added By</th>
                 <th className="px-4 py-3 text-left text-sm font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] p-6 rounded-xl text-black dark:text-white shadow-lg border border-gray-300 dark:border-gray-600">
            {/* Empty row example */}
            <tr>
              <td colSpan={15} className="text-center py-6 text-gray-400">
                No data available
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>  
    </>
  );
};

export default SearchFilter;
