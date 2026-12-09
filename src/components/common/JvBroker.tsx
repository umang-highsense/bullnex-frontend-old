
import { CalendarIcon } from "lucide-react";
import React, { useState, useRef } from "react";
// import { FiSearch } from "react-icons/fi";
interface FormState {
    master: string;
    client: string;
    userType: string;
    userStatus: string;
    startDate: string;
    endDate: string;
    clientCode: string;
}





const ReportFilter: React.FC = () => {
    // const [reportType, setReportType] = useState("Cash");
    // const [searchText, setSearchText] = useState("");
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
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };
    const inputRef = useRef<HTMLInputElement>(null);
    // const endDateRef = useRef<HTMLInputElement>(null);


    const openDatePicker = () => {
        inputRef.current?.showPicker?.(); // modern browsers
        inputRef.current?.focus();        // fallback
    };
    const data = [
        { code: "UPLINE", name: "UPLINE", balance: "0.00" },
        { code: "TEST01", name: "TEST03 JS", balance: "-20,000.00" },
        { code: "TEST02", name: "DEMO RAMDEV PERMINENT", balance: "-0.00" },
    ];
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
        <>
         <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
            <div className=" bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] p-6 rounded-xl text-black dark:text-white shadow-lg border border-gray-300 dark:border-gray-600 w-full">

                <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                    <div>
                        <label className="block text-sm mb-1">Broker</label>
                        <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] w-full ">
                        <input
                            type="text"
                            name="client"
                            value={form.client}
                            onChange={handleChange}
                            placeholder="Search client"
                            className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 rounded px-3 py-2 w-full lg:w-40"
                        />
                        </div>
                    </div>
                    {/* Date */}
                    <div>
                        <label className="text-sm">Date</label>
                        <div className="relative">
                            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                            <input
                                type="date"
                                ref={inputRef}
                                placeholder="dd-mm-yyyy "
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
                    <div className="flex flex-wrap gap-4 mt-5">
                        <button
                            onClick={handleSearch}
                            className="bg-indigo-600 hover:bg-indigo-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] px-6 py-1 rounded text-white font-semibold"
                        >
                            Process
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
            <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] rounded-xl text-black dark:text-white shadow-lg border border-gray-300 dark:border-gray-600">
                <div className="overflow-x-auto rounded-lg shadow-lg bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] text-black dark:text-white">
                    <table className="min-w-full text-sm text-left dark:text-white text-black">
                        <thead className="border-b border-gray-400 dark:border-gray-600 bg-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] text-xs uppercase">
                            <tr>
                                <th className="px-4 py-3">
                                    <input type="checkbox" checked={selectAll} onChange={toggleAll} />
                                </th>
                                <th className="px-4 py-3">Code</th>
                                <th className="px-4 py-3">Name</th>
                                <th className="px-4 py-3">Balance</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] p-6 rounded-xl text-black dark:text-white shadow-lg border border-gray-300 dark:border-gray-600">
                            {data.map((row, index) => (
                                <tr key={index} className="border-b border-[#2A2750]">
                                    <td className="px-4 py-3">
                                        <input
                                            type="checkbox"
                                            checked={selected[index]}
                                            onChange={() => toggleRow(index)}
                                        />
                                    </td>
                                    <td className="px-4 py-3">{row.code}</td>
                                    <td className="px-4 py-3">{row.name}</td>
                                    <td className="px-4 py-3 text-red-500">{row.balance}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
         <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6">    
            <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] rounded-xl text-black dark:text-white shadow-lg border border-gray-300 dark:border-gray-600">
                <div className="overflow-x-auto rounded-lg shadow-lg bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] text-black dark:text-white">
                    <table className="min-w-full text-sm text-left dark:text-white text-black">
                        <thead className="border-b border-gray-400 dark:border-gray-600 bg-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] text-xs uppercase">
                            <tr>

                                <th scope="col" className="px-4 py-3">Broker</th>
                                <th scope="col" className="px-4 py-3">User</th>
                                <th scope="col" className="px-4 py-3">Remarks</th>
                                <th scope="col" className="px-4 py-3">Date</th>
                                <th scope="col" className="px-4 py-3">Amount </th>
                                <th scope="col" className="px-4 py-3">Action</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] p-6 rounded-xl text-black dark:text-white shadow-lg border border-gray-300 dark:border-gray-600">
                            {/* Empty row example */}
                            <tr>
                                <td colSpan={9} className="text-center py-6 text-gray-400">
                                    No data available
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        </>
    );
};

export default ReportFilter;
