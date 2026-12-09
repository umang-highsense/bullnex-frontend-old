import React, { useState,useRef } from "react";
import { CalendarIcon, Search } from "lucide-react";
import { FaSearch, FaGreaterThan, FaLessThan } from "react-icons/fa";
import { IoPlaySkipBackSharp, IoPlaySkipForward } from "react-icons/io5";


interface FormState {
    master: string;
    client: string;
    userType: string;
    userStatus: string;
    startDate: string;
    endDate: string;
    clientCode: string;
}
interface TableRowData {
    client: string;
    type: string;
    code: string;
    date: string;
    amount: number;
    remark: string;
    logType: number;
    actionBy: string;
    userIp: string;
    oTime: string;
}

const tableData: TableRowData[] = Array(6).fill({
    client: "8474435- AKH08",
    type: "8474435- AKH08",
    code: "JIOFIN27march2025",
    date: "06-03-2025 12:36:58",
    amount: 219.5650,
    remark: "8474435- AKH08",
    logType: 0.12,
    actionBy: "Market",
    userIp: "160.250.29.94",
    oTime: "06-03-2025 12:36:58",
});


const Sub_Admin: React.FC = () => {
    const [form, setForm] = useState<FormState>({
        master: "",
        client: "",
        userType: "",
        userStatus: "",
        startDate: "",
        endDate: "",
        clientCode: "",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSearch = () => {
        console.log("Search data:", form);
    };

    const handleClear = () => {
        setForm({
            master: "",
            client: "",
            userType: "",
            userStatus: "",
            startDate: "",
            endDate: "",
            clientCode: "",
        });
    };

    const handleAddAccount = () => {
        console.log("Add Account clicked");
    };

    // Demo account data for cards

    const [selectedType, setSelectedType] = useState("Cash");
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
            <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] p-6 rounded-xl text-black dark:text-white shadow-lg">
                <div className="flex flex-wrap gap-4 items-end justify-between">
                    <div className="flex flex-wrap gap-4 flex-grow">
                        <div className=" dark:text-white text-black w-fit">
                            <label className="block mb-2 text-sm font-medium">Type</label>
                            <div className="flex items-center space-x-6">
                                <label className="inline-flex items-center space-x-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="type"
                                        value="Cash"
                                        checked={selectedType === "Cash"}
                                        onChange={() => setSelectedType("Cash")}
                                        className="accent-[#b7aaff] w-4 h-4"
                                    />
                                    <span className="text-sm">Cash</span>
                                </label>

                                <label className="inline-flex items-center space-x-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="type"
                                        value="Deposit"
                                        checked={selectedType === "Deposit"}
                                        onChange={() => setSelectedType("Deposit")}
                                        className="accent-[#b7aaff] w-4 h-4"
                                    />
                                    <span className="text-sm">Deposit</span>
                                </label>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm mb-1">Client</label>
                            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                            <input
                                type="text"
                                name="client"
                                value={form.client}
                                onChange={handleChange}
                                placeholder="Search client"
                                className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 rounded px-3 py-2 w-40"
                            />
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
                        <div className="flex flex-wrap gap-4 mt-5">
                            <button
                                onClick={handleSearch}
                                className="bg-indigo-600 hover:bg-indigo-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] px-6 py-1 rounded text-white font-semibold"
                            >
                                Search
                            </button>
                            <button
                                onClick={handleClear}
                                className="bg-indigo-600 hover:bg-indigo-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] px-6 py-1 rounded text-white font-semibold"
                            >
                                Clear
                            </button>
                            <button
                                onClick={handleAddAccount}
                                className="bg-transparent border dark:border-white px-6 py-2 rounded dark:text-white font-semibold"
                            >
                                + Add Account
                            </button>
                        </div>
                    </div>

                    {/* Client Code */}
                    <div className="relative">
                        <Search className="absolute left-2 top-2.5 h-5 w-5 text-gray-400" />
                        <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                        <input
                            type="text"
                            name="clientCode"
                            value={form.clientCode}
                            onChange={handleChange}
                            placeholder="Search Client Code"
                            className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 rounded pl-9 pr-3 py-2 w-60"
                        />
                        </div>
                    </div>
                </div>
            </div>
            </div>
            <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-5">
            <div className="flex items-center justify-between bg-white text-black dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] dark:text-white px-4 py-2 rounded-t-md">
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
            <div className="w-full overflow-x-auto grid grid-cols-12 gap-4 md:gap-6 ">
                
                <div className="rounded-b-md shadow-md bg-white text-black dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))]  dark:text-white min-w-[800px] sm:min-w-full col-span-12 space-y-6">
                    <table className="w-full table-auto text-sm">
                        <thead className="bg-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] dark:text-white">
                            <tr>
                                <th className="px-4 py-2 text-left">Client</th>
                                <th className="px-4 py-2 text-left">Type</th>
                                <th className="px-4 py-2 text-left">Code</th>
                                <th className="px-4 py-2 text-left">Date</th>
                                <th className="px-4 py-2 text-left">Amount</th>
                                <th className="px-4 py-2 text-left">Remark</th>
                                <th className="px-4 py-2 text-left">Log Type</th>
                                <th className="px-4 py-2 text-left">Action By</th>
                                <th className="px-4 py-2 text-left">User IP</th>
                                <th className="px-4 py-2 text-left">O.Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tableData.map((row, index) => (
                                <tr
                                    key={index}
                                    className="border-t border-gray-600  text-black dark:text-white transition"
                                >
                                    <td className="px-4 py-2 whitespace-nowrap">{row.client}</td>
                                    <td className="px-4 py-2 whitespace-nowrap">{row.type}</td>
                                    <td className="px-4 py-2 whitespace-nowrap">{row.code}</td>
                                    <td className="px-4 py-2 whitespace-nowrap">{row.date}</td>
                                    <td className="px-4 py-2 whitespace-nowrap">{row.amount}</td>
                                    <td className="px-4 py-2 whitespace-nowrap">{row.remark}</td>
                                    <td className="px-4 py-2 whitespace-nowrap">{row.logType}</td>
                                    <td className="px-4 py-2 whitespace-nowrap">{row.actionBy}</td>
                                    <td className="px-4 py-2 whitespace-nowrap">{row.userIp}</td>
                                    <td className="px-4 py-2 whitespace-nowrap">{row.oTime}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            </div>

        </>
    );
};
export default Sub_Admin;
