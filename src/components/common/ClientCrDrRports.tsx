import { CalendarIcon } from "lucide-react";
import React, { useState, useRef } from "react";
import { FiSearch } from "react-icons/fi";
interface FormState {
    master: string;
    client: string;
    userType: string;
    userStatus: string;
    startDate: string;
    endDate: string;
    clientCode: string;
}

type TableRow = {
  code: string;
  name: string;
  balance: string;
};

const initialData: TableRow[] = [
  { code: "JIOFIN27march2025", name: "N", balance: "0.00 Dr" },
  { code: "JIOFIN27march2025", name: "RUH", balance: "0.00 Cr" },
  { code: "JIOFIN27march2025", name: "PAULO JOSÉ MOUTINHO TAVARES", balance: "0.00 Dr" },
  { code: "JIOFIN27march2025", name: "PRATHMESH PATIL", balance: "0.00 Dr" },
  { code: "JIOFIN27march2025", name: "PRATHMESH PATIL", balance: "0.00 Dr" },
];



const ReportFilter: React.FC = () => {
    const [reportType, setReportType] = useState("Cash");
    const [valenType, setValenType] = useState("All");
    const [searchText, setSearchText] = useState("");
    const [form, setForm] = useState<FormState>({
        master: "",
        client: "",
        userType: "",
        userStatus: "",
        startDate: "",
        endDate: "",
        clientCode: "",

    });


    const handleSearch = () => {
        console.log("Search data:", form);
    };

    const handleClear = () => {
       if (inputRef.current) inputRef.current.value = "";
  if (endDateRef.current) endDateRef.current.value = "";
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
     const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const allSelected = selectedRows.length === initialData.length;

  const toggleSelectAll = () => {
    setSelectedRows(allSelected ? [] : initialData.map((_, i) => i));
  };

  const toggleSelectRow = (index: number) => {
    setSelectedRows((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

    return (
    <>   
    <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6"> 
        <div className=" bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] p-6 rounded-xl text-black dark:text-white shadow-lg border border-gray-300 dark:border-gray-600 w-full">
            <div className="flex flex-col md:flex-row md:items-center  md:justify-between my-4 gap-4 w-full md:w-auto">
                {/* Report Type Section */}
              <div className="flex flex-wrap items-center gap-6">  
                <div className="flex flex-wrap items-center  gap-3">    
                    <span className="text-sm">Type:</span>
                    {["Cash", "Valan"].map((type) => (
                        <label key={type} className="flex items-center gap-1 text-sm cursor-pointer">
                            <input
                                type="radio"
                                name="Type"
                                value={type}
                                checked={reportType === type}
                                onChange={() => setReportType(type)}
                                className="accent-blue-500"
                            />
                            {type}
                        </label>
                    ))}
                </div>
                <div className="flex flex-wrap items-center  gap-3">    
                    <span className="text-sm"> Valan Type:</span>
                    {["All", "Mcx","Nse"].map((typev) => (
                        <label key={typev} className="flex items-center gap-1 text-sm cursor-pointer">
                            <input
                                type="radio"
                                name="valantType"
                                value={typev}
                                checked={valenType === typev}
                                onChange={() => setValenType(typev)}
                                className="accent-blue-500"
                            />
                            {typev}
                        </label>
                    ))}
                </div>
              </div>
                {/* Search Input */}
                <div className="relative w-full md:w-64">
                    <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-500 dark:text-gray-400" />
                     <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
                    <input
                        type="text"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        placeholder="Search Client Code"
                        className="w-full pl-8 pr-4 py-1.5 rounded bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-1 focus:ring-gray-500"
                    />
                    </div>
                </div>
            </div>
            <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                <div>
                    <label className="block text-sm mb-1">Start Date</label>
                    <div className="relative">
                       <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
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
                       <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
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

                </div>
            </div>

        </div>
        </div>
        <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6">
        <div className="w-full overflow-x-auto rounded-xl shadow-md bg-white text-black dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))]  dark:text-white   "> 
      <table className="min-w-[600px] w-full text-sm text-left bg-white text-black dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))]  dark:text-white ">
        <thead className="border-b border-gray-400 dark:border-gray-600 bg-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)]">
           <tr className="border-b border-gray-600 text-sm">
              <th className="px-3 py-3 text-left">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={toggleSelectAll}
                  className="form-checkbox"
                />
              </th>
              <th className="px-3 py-3 text-left">Code</th>
              <th className="px-3 py-3 text-left">Name</th>
              <th className="px-3 py-3 text-left">Balance</th>
            </tr>
        </thead>
        <tbody>
          {initialData.map((row, index) => (
            <tr
              key={index}
              className="border-b border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-white/10 transition"
            >
               <td className="px-3 py-2">
                  <input
                    type="checkbox"
                    checked={selectedRows.includes(index)}
                    onChange={() => toggleSelectRow(index)}
                    className="form-checkbox"
                  />
                </td>
                <td className="px-3 py-2">{row.code}</td>
                <td className="px-3 py-2">{row.name}</td>
                <td
                  className={`px-3 py-2 ${
                    row.balance.includes("Dr") ? "text-red-500" : "dark:text-white text-black"
                  }`}
                >
                  {row.balance}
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

export default ReportFilter;
