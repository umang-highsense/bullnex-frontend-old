import React, { useState,useRef } from 'react';
import { CalendarIcon, Search } from "lucide-react";
import {
  FaSearch, FaGreaterThan, FaLessThan,
} from "react-icons/fa";
import { IoPlaySkipBackSharp, IoPlaySkipForward } from "react-icons/io5";

type TradeData = {

  client: string;

  orderPrice: string;
 
  orderTime: string;

};
const trades: TradeData[] = [
  {
   
    client: "8474435- AKH08",
    orderPrice: "219.50",
    orderTime: "06-03-2025 12:36:58",
    
  },
  {
   
    client: "8474435- AKH08",
    orderPrice: "219.50",
    orderTime: "06-03-2025 12:36:58",
    
  },
  {
   
    client: "8474435- AKH08",
    orderPrice: "219.50",
    orderTime: "06-03-2025 12:36:58",
    
  },
  {
   
    client: "8474435- AKH08",
    orderPrice: "219.50",
    orderTime: "06-03-2025 12:36:58",
    
  },
  {
   
    client: "8474435- AKH08",
    orderPrice: "219.50",
    orderTime: "06-03-2025 12:36:58",
    
  },
  {
   
    client: "8474435- AKH08",
    orderPrice: "219.50",
    orderTime: "06-03-2025 12:36:58",
    
  },
  {
   
    client: "8474435- AKH08",
    orderPrice: "219.50",
    orderTime: "06-03-2025 12:36:58",
    
  },
  {
   
    client: "8474435- AKH08",
    orderPrice: "219.50",
    orderTime: "06-03-2025 12:36:58",
    
  },
  {
   
    client: "8474435- AKH08",
    orderPrice: "219.50",
    orderTime: "06-03-2025 12:36:58",
    
  },
  {
   
    client: "8474435- AKH08",
    orderPrice: "219.50",
    orderTime: "06-03-2025 12:36:58",
    
  },
 
];

const SearchFilter: React.FC = () => {
  const [market, setMarket] = useState('');
  const [scriptName, setScriptName] = useState('');
  const [client, setClient] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [clientCode, setClientCode] = useState('');
  const [updated, setUpdated] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  
      const openDatePicker = () => {
          inputRef.current?.showPicker?.(); // modern browsers
          inputRef.current?.focus();        // fallback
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
    console.log({ market, scriptName, client, startDate, endDate, clientCode, updated, deleted });
  };

  return (
    <>
    <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
      <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] text-black dark:text-white p-4 sm:p-6 rounded-lg shadow-md space-y-4 transition-colors">
        <div className="flex flex-wrap gap-4 items-end justify-between">
        <div className="flex flex-col lg:flex-row lg:flex-wrap gap-4">
         
        
          <div>
            <label className="block text-sm mb-1">Client</label>
            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
          <input
            type="text"
            value={client}
            onChange={(e) => setClient(e.target.value)}
            placeholder="Search user"
            className="w-full lg:w-auto bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 px-4 py-2 rounded-md"
          />
          </div>
          </div>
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

       
        <div className="relative  sm:flex-row gap-2 sm:gap-4 justify-end mt-5">
            <Search className="absolute justify-end left-1 top-2.5 h-5 w-5 text-gray-400" />
            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] w-60 ">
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
      <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-5">
      <div className="flex items-center justify-between bg-white text-black dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] dark:text-white px-4 py-2 rounded-t-md ">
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
       <div className="w-full overflow-x-auto rounded-b-lg border border-gray-300 dark:border-gray-600 shadow-md">
      <table className="w-full min-w-[900px] text-sm text-left text-black bg-white dark:text-white dark:bg-[#0a0f2c]">
        <thead className="bg-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] text-xs uppercase">
          <tr>
            <th className="px-2 sm:px-3 py-2">Client</th>
            <th className="px-2 sm:px-3 py-2">Amount</th> 
            <th className="px-2 sm:px-4 py-2">O.Time</th>
            {/* <th className="px-2 sm:px-4 py-2">Executed Time</th> */}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
          {trades.map((trade, idx) => (
            <tr
              key={idx}
              className="hover:bg-gray-100 text-black dark:text-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] whitespace-nowrap"
            >
              <td className="px-2 sm:px-3 py-2">{trade.client}</td>

              <td className="px-2 sm:px-3 py-2">{trade.orderPrice}</td>

            
              <td className="px-2 sm:px-4 py-2">{trade.orderTime}</td>
              {/* <td className="px-2 sm:px-4 py-2">{trade.executedTime}</td> */}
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
