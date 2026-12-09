import React, { useState, useRef } from 'react';
import { CalendarIcon, Search } from "lucide-react";


import { FaTimesCircle } from "react-icons/fa";

interface TableRowData {
  segment: string;
  holiday: string;
  startDate: string;
  endDate: string;
  ipAddress: string;
  addedBy: string;
}

const initialData: TableRowData[] = [
  {
    segment: "JIOFIN27march2025",
    holiday: "N",
    startDate: "N",
    endDate: "N",
    ipAddress: "N",
    addedBy: "N",
  },
  {
    segment: "JIOFIN27march2025",
    holiday: "N",
    startDate: "N",
    endDate: "N",
    ipAddress: "N",
    addedBy: "N",
  },
  {
    segment: "JIOFIN27march2025",
    holiday: "N",
    startDate: "N",
    endDate: "N",
    ipAddress: "N",
    addedBy: "N",
  },
  {
    segment: "JIOFIN27march2025",
    holiday: "N",
    startDate: "N",
    endDate: "N",
    ipAddress: "N",
    addedBy: "N",
  },
  {
    segment: "JIOFIN27march2025",
    holiday: "N",
    startDate: "N",
    endDate: "N",
    ipAddress: "N",
    addedBy: "N",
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
  const [tableData, setTableData] = useState<TableRowData[]>(initialData);

  const  handleDelete = (index: number) => {
    const updated = [...tableData];
    updated.splice(index, 1);
    setTableData(updated);
  };
  const handleSearch = () => {
    console.log({ market, scriptName, client, startDate, endDate, clientCode, updated, deleted });
  };
 const [selectedTime, setSelectedTime] = useState<string>("");

  const fixedTimes = ["06:00", "09:00"];

  const handleCheckboxChange = (time: string) => {
    setSelectedTime((prev) => (prev === time ? "" : time));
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
                <option className="text-black" value="">Select</option>
                <option className="text-black" value="NSE">NSE</option>
                <option className="text-black" value="MCX">MCX</option>
              </select>
              </div>
            </div>
      {market === "MCX" && (
        <div className="space-y-2">
          <label className="block text-sm font-medium">Select One Time</label>
          <div className="flex flex-col gap-2">
            {fixedTimes.map((time) => (
              <label key={time} className="flex items-center space-x-2 text-sm">

                <input
                  type="checkbox"
                  value={time}
                  checked={selectedTime === time}
                  onChange={() => handleCheckboxChange(time)}
                  className="accent-blue-600"
                />
                <span>{time}</span>
              </label>
            ))}
          </div>
        </div>
      )}
            <div>
              <label className="block text-sm mb-1">Holiday</label>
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
              <label className="block text-sm mb-1">Date</label>
              <div className="relative">
                 <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                <input
                  type="date"
                  ref={inputRef}
                  placeholder="dd-mm-yyyy"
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
                Submit
              </button>
               <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
              <button
                onClick={handleClear}
                className="w-full sm:w-auto   px-6 py-2 rounded-md"
              >
                Clear
              </button>
              </div>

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

      <div className="overflow-x-auto rounded-xl bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] text-black dark:text-white shadow-lg ">
        {/* Table for desktop */}
        <table className="hidden md:table w-full text-sm text-left text-black dark:text-white ">
          <thead className="border-b border-gray-300 dark:border-white/20 bg-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)]">
            <tr>
              <th className="px-4 py-2">Segment</th>
              <th className="px-4 py-2">Holiday</th>
              <th className="px-4 py-2">Start Date</th>
              <th className="px-4 py-2">End Date</th>
              <th className="px-4 py-2">IP Address</th>
              <th className="px-4 py-2">Added By</th>
              <th className="px-4 py-2 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {tableData.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-4 text-gray-500">
                  No data available
                </td>
              </tr>
            ) : (
              tableData.map((row, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/5"
                >
                  <td className="px-4 py-2">{row.segment}</td>
                  <td className="px-4 py-2">{row.holiday}</td>
                  <td className="px-4 py-2">{row.startDate}</td>
                  <td className="px-4 py-2">{row.endDate}</td>
                  <td className="px-4 py-2">{row.ipAddress}</td>
                  <td className="px-4 py-2">{row.addedBy}</td>
                  <td className="px-4 py-2 text-center">
                    <button
                      onClick={() => handleDelete(index)}
                      className="text-red-500 hover:text-red-700"
                      title="Delete"
                    >
                      <FaTimesCircle />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Card layout for mobile */}
        <div className="md:hidden p-4 space-y-4">
          {tableData.length === 0 ? (
            <div className="text-center text-gray-500">No data available</div>
          ) : (
            tableData.map((row, index) => (
              <div
                key={index}
                className="rounded-lg border border-gray-200 dark:border-white/10 p-4 bg-white dark:bg-white/5"
              >
                <div className="flex justify-between items-center mb-2">
                  <h2 className="font-semibold">{row.segment}</h2>
                  <button
                    onClick={() => handleDelete(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FaTimesCircle />
                  </button>
                </div>
                <p><strong>Holiday:</strong> {row.holiday}</p>
                <p><strong>Start Date:</strong> {row.startDate}</p>
                <p><strong>End Date:</strong> {row.endDate}</p>
                <p><strong>IP Address:</strong> {row.ipAddress}</p>
                <p><strong>Added By:</strong> {row.addedBy}</p>
              </div>
            ))
          )}
        </div>
      </div>
      </div>
    </>
  );
};

export default SearchFilter;
