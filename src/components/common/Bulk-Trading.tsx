import { CalendarIcon } from "lucide-react";
import React, { useState,useRef } from "react";
import {
    FaGreaterThan, FaLessThan, 
} from "react-icons/fa";
import { IoPlaySkipBackSharp,IoPlaySkipForward } from "react-icons/io5";



const TradeFilter: React.FC = () => {
    const [noOfTrades, setNoOfTrades] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const handleSearch = () => {
        console.log("Searching with:", { noOfTrades, startDate, endDate });
    };

    const handleClear = () => {
        setNoOfTrades("");
        setStartDate("");
        setEndDate("");
    };
    const data = Array(6).fill({
        script: '8474435 - AKH08',
        trades: 219.5,
        startTime: '06-03-2025 12:36:58',
        endTime: '06-03-2025 12:36:58',
    })
    const fullData = Array.from({ length: 90 }, (_, i) => ({
        script: `8474435 - AKH${i + 1}`,
        trades: 219.5 + i,
        startTime: '06-03-2025 12:36:58',
        endTime: '06-03-2025 12:36:58',
    }))

    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 6
    const totalPages = Math.ceil(fullData.length / itemsPerPage)



    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page)
        }
    }

    // Dynamic pagination logic
    const getVisiblePages = () => {
        if (totalPages <= 7) {
            return Array.from({ length: totalPages }, (_, i) => i + 1)
        }

        if (currentPage <= 4) {
            return [1, 2, 3, 4, 5, '...', totalPages]
        } else if (currentPage >= totalPages - 3) {
            return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages]
        } else {
            return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages]
        }
    }
      const inputRef = useRef<HTMLInputElement>(null);
        const endDateRef = useRef<HTMLInputElement>(null);
    
        
            const openDatePicker = () => {
                inputRef.current?.showPicker?.(); // modern browsers
                inputRef.current?.focus();        // fallback
            };
      const openEndDatePicker = () => {
                endDateRef.current?.showPicker?.(); // modern browsers
                endDateRef.current?.focus();        // fallback
      };


    return (
        <>
            <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
            <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] text-black dark:text-white p-6 rounded-xl shadow-lg w-full  mx-auto">
                <div className="flex flex-col md:flex-row items-end gap-4 md:gap-6">
                    {/* No Of Trades Dropdown */}
                    <div className="flex flex-col w-full md:w-[180px]">
                        <label className="text-sm mb-1">No Of Trades</label>
                        <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] w-full ">
                        <select
                            value={noOfTrades}
                            onChange={(e) => setNoOfTrades(e.target.value)}
                            className="bg-white w-full dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] text-black dark:text-white border border-gray-300 dark:border-gray-600 px-3 py-2 rounded"
                        >
                            <option className="text-black" value="">Select</option>
                            <option className="text-black" value="1">1</option>
                            <option className="text-black" value="5">5</option>
                            <option className="text-black" value="10">10</option>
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

                    {/* Search Button */}
                    <div className="w-full md:w-[120px]">
                        <button
                            onClick={handleSearch}
                            className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] dark:hover:bg-indigo-600 text-white font-semibold px-4 py-2 rounded"
                        >
                            Search
                        </button>
                    </div>

                    {/* Clear & Manual Trade Buttons */}
                     <div className=" w-full md:w-[120px] ">
                     <button
                            onClick={handleClear}
                            className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] dark:hover:bg-indigo-600 text-white font-semibold px-4 rounded py-2"
                        >
                            Clear
                        </button>
                        </div>
                    <div className="flex w-full md:w-auto ">
                        
                        <button className="border border-gray-400 text-black dark:text-white dark:border-gray-600 px-4 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 ">
                            Manual Trade
                        </button>
                    </div>
                </div>
            </div>
            </div>
            <div>
                 <div className="rounded-xl rounded-b p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-5">
                <div className="flex items-center justify-between bg-white text-black dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] dark:text-white px-4 py-2 rounded-t-xl ">
                    <span className="font-semibold"></span>

                    <div className="flex items-center space-x-2 text-sm">

                        {/* Pagination buttons */}
                       <div className="flex items-center space-x-1">
                                                                     <button className="p-1 hover:bg-blue-400 hover:dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] rounded">
                                                                         <IoPlaySkipBackSharp size={12} />
                                                                     </button>
                                                                     <button className="p-1 hover:bg-blue-400  hover:dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] rounded">
                                                                         <FaLessThan size={12} />
                                                                     </button>
                                                                    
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
                            <select className="dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] dark:text-white text-black text-sm px-1 py-[2px] rounded-b-xl outline-none">
                                <option className="text-black" value="">Select</option>
                                <option value="5">5</option>
                                <option value="10">10</option>
                                <option value="25">25</option>
                            </select>
                        </div>

                        {/* Close Button */}

                    </div>

                </div>

                <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] text-black dark:text-white py-4 px-5  shadow-lg overflow-hidden">
                    {/* Table */}
                    <div className="overflow-x-auto rounded-lg">
                        <table className="min-w-full text-sm">
                            <thead className="text-left uppercase border-b dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border-white">
                                <tr>
                                    <th className="px-4 py-3">Script</th>
                                    <th className="px-4 py-3">No of Trades</th>
                                    <th className="px-4 py-3">Start Time</th>
                                    <th className="px-4 py-3">End Time</th>
                                </tr>
                            </thead>

                            <tbody>
                                {data.map((row, i) => (
                                    <tr key={i} className=" border-white/10 hover:bg-white/5 transition">
                                        <td className="px-4 py-3">{row.script}</td>
                                        <td className="px-4 py-3">{row.trades}</td>
                                        <td className="px-4 py-3">{row.startTime}</td>
                                        <td className="px-4 py-3">{row.endTime}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>


                </div>
                </div>

                <div className="mt-6 flex justify-center items-center gap-2 text-sm text-white">
                    <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        className="px-3 py-2 dark:text-white rounded text-black"
                        disabled={currentPage === 1}
                    >
                        &lt;
                    </button>

                    {getVisiblePages().map((page, index) =>
                        page === '...' ? (
                            <span key={index} className="px-2 text-black dark:text-white py-1">...</span>
                        ) : (
                            <button
                                key={index}
                                onClick={() => handlePageChange(Number(page))}
                                className={`px-3 py-2 rounded ${page === currentPage ? 'dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-black' : 'dark:text-white text-black'
                                }`}
                            >
                                {page}
                            </button>
                        )
                    )}

                    <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        className="px-3 py-2 text-black dark:text-white rounded"
                        disabled={currentPage === totalPages}
                    >
                        &gt;
                    </button>
                </div>
            </div>
        </>
    );
};

export default TradeFilter;
