import React, { useRef, useState } from "react";
import { CalendarIcon, Search } from "lucide-react";
import { FaSearch, FaGreaterThan, FaLessThan } from "react-icons/fa";
import { IoPlaySkipBackSharp, IoPlaySkipForward } from "react-icons/io5";


interface FormState {
    master: string;
    broker: string;
    userType: string;
    userStatus: string;
    startDate: string;
    endDate: string;
    clientCode: string;
}

const Sub_Admin: React.FC = () => {
    const [form, setForm] = useState<FormState>({
        master: "",
        broker: "",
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
            broker: "",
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
    const accountData = Array.from({ length: 3 }, (_, i) => ({
        name: "JDB1 - PRAKSHBHAI STOCK JDB 300",
        loginId: 12589 + i,
        broker: "JDB(10)",
        master: "CAPITAL-Sub Admin (capital)",
        acoType: "Client",
        perdentage : "100",
        joinDate: "08-03-2025 12:15 PM",
        client:20,
        Broker:15,
        dealer:2,
        Master:35,
        suparmaster:18,
        
    }));
      const accountData1 = Array.from({ length: 3 }, (_, i) => ({
        name: "JDB1 - PRAKSHBHAI STOCK JDB 300",
        loginId: 12589 + i,
        broker: "JDB(10)",
        master: "CAPITAL-Sub Admin (capital)",
        acoType: "Client",
        perdentage : "100",
        joinDate: "08-03-2025 12:15 PM",
        client:20,
        Broker:15,
        dealer:2,
        Master:35,
        suparmaster:18,
        
    }));

    
    type accountData = {
        name: string;
        loginId: number;
        broker: string;
        master: string;
        accType: string;
        joinDate: string;
        isActive: boolean;
        hasLedgerAccess: boolean;
        client:number;
        Broker:number;
        dealer:number;
        Master:number;
        suparmaster:number;
    };
     type accountData1 = {
        name: string;
        loginId: number;
        broker: string;
        master: string;
        accType: string;
        joinDate: string;
        isActive: boolean;
        hasLedgerAccess: boolean;
        client:number;
        Broker:number;
        dealer:number;
        Master:number;
        suparmaster:number;
    };
    const [user, setUser] = useState<accountData>({
        name: "",
        loginId: 0,
        broker: "",
        master: "",
        accType: "",
        joinDate: "",
        isActive: false,
        hasLedgerAccess: false,
        client:0,
        Broker:0,
        dealer:0,
        Master:0,
        suparmaster:0,

    });
    const [user1, setUser1] = useState<accountData1>({
        name: "",
        loginId: 0,
        broker: "",
        master: "",
        accType: "",
        joinDate: "",
        isActive: false,
        hasLedgerAccess: false,
        client:0,
        Broker:0,
        dealer:0,
        Master:0,
        suparmaster:0,

    });

    const handleActive = () => {
        setUser((prev) => ({ ...prev, isActive: !prev.isActive }));
        
    };
     const handleactive = () => {
        setUser1((prev) => ({ ...prev, isActive: !prev.isActive }));
        
    };

    const handleResetP = (index: number) => {
        console.log(`Reset P for account at index ${index}`);
        
    };

    const handleClearL = (index: number) => {
        console.log(`Clear L for account at index ${index}`);
      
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


    return (
        <>
         <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-5">
            <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] p-6 rounded-xl text-black dark:text-white shadow-lg">
                <div className="flex flex-wrap gap-4 items-end justify-between">
                    <div className="flex flex-wrap gap-4 flex-grow">
                        <div>
                            <label className="block text-sm mb-1">Master</label>
                             <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
                            <select
                                name="master"
                                value={form.master}
                                onChange={handleChange}
                                className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border  border-gray-300 dark:border-gray-600 rounded px-3 py-2 w-40"
                            >
                                <option className="dark:bg-black" value="">Select</option>
                                <option className="dark:bg-black" value="master1">Master 1</option>
                                <option className="dark:bg-black" value="master2">Master 2</option>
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

                            {/* End Date */}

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
                        <div className="flex flex-wrap gap-4 mt-4">
                            <button
                                onClick={handleSearch}
                                className="bg-indigo-600 hover:bg-indigo-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] px-6 py-1 rounded text-white font-semibold"
                            >
                                Search
                            </button>
                            <button
                                onClick={handleClear}
                                className="bg-transparent border dark:border-white px-6 py-2 rounded  dark:text-white font-semibold"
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
                     <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
                    <div className="relative">
                        <Search className="absolute left-2 top-2.5 h-5 w-5 text-gray-400" />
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

             <div className="rounded-t-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-5">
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
                            <option className="text-black" value="">
                                Select
                            </option>
                            <option className="dark:bg-black" value="5">5</option>
                            <option className="dark:bg-black" value="10">10</option>
                            <option className="dark:bg-black" value="25">25</option>
                        </select>
                    </div>
                </div>
            </div>
            <hr />
            <div className="min-h-screen bg-white  dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] p-4">
                <div className="min-h-screen bg-white  dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)]  text-black dark:text-white p-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-5">
                        {accountData.map((account, index) => (
                             <div className="rounded-md p-[1px] bg-white dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
                            <div
                                key={index}
                                className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] shadow-lg rounded-xl p-4 text-sm border dark:border-gray-700"
                            >
                                <div className="space-y-1">
                                    <div>
                                        <strong>Name:</strong>{" "}
                                        <span className="text-blue-600 dark:text-blue-200">
                                            {account.name}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <div>
                                            <strong>Login ID:</strong>{" "}
                                            <span className="text-yellow-600 font-semibold">
                                                {account.loginId}
                                            </span>
                                        </div>
                                        
                                    </div>
                                    <div className="flex justify-between">
                                        <div>
                                            <strong>Master:</strong>{" "}
                                            <span className="text-blue-600 dark:text-blue-200">
                                                {account.master}
                                            </span>
                                        </div>
                                    </div>
                                    
                                        <div>
                                            <strong>Perdentage % :</strong>{" "}
                                            <span className="text-blue-600 dark:text-blue-200">
                                                {account.perdentage}
                                            </span>
                                        </div>
                                        <div>
                                            <strong>Join Date:</strong>{" "}
                                            <span className="text-blue-600 dark:text-blue-200">
                                                {account.joinDate}
                                            </span>
                                        </div>
                                        
                                    
                                </div>
                                <div className="flex flex-wrap gap-2 pt-4">
                                        <div>
                                            <strong>Client:</strong>{" "}
                                            <span className="text-yellow-600 ">
                                                {account.client}
                                            </span>
                                        </div>
                                       
                                      

                                </div>
                                <div className="flex flex-wrap gap-2 pt-4">
                                    <button
                                        onClick={handleActive}
                                        className={`text-xs px-3 py-2 rounded-full text-white ${user.isActive ? "bg-green-500" : "bg-gray-500"
                                            }`}
                                    >
                                        ✓ {user.isActive ? "Active" : "Inactive"}
                                    </button>
                                    <button
                                        onClick={() => handleResetP(index)}
                                        className="bg-cyan-600 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1"
                                    >
                                        ↻ Reset P
                                    </button>
                                    <button
                                        onClick={() => handleClearL(index)}
                                        className="bg-orange-600 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1"
                                    >
                                        ✖ Clear L
                                    </button>
                                </div>
                            </div>
                            </div>
                        ))}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {accountData1.map((account, index) => (
                             <div className="rounded-md p-[1px] bg-white dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
                            <div
                                key={index}
                                className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] shadow-lg rounded-xl p-4 text-sm border dark:border-gray-700"
                            >
                                <div className="space-y-1">
                                    <div>
                                        <strong>Name:</strong>{" "}
                                        <span className="text-blue-600 dark:text-blue-200">
                                            {account.name}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <div>
                                            <strong> Login ID:</strong>{" "}
                                            <span className="text-yellow-600 font-semibold">
                                                {account.loginId}
                                            </span>
                                        </div>
                                        
                                    </div>
                                    
                                    <div className="flex justify-between">
                                        <div>
                                            <strong>Master:</strong>{" "}
                                            <span className="text-blue-600 dark:text-blue-200">
                                                {account.master}
                                            </span>
                                        </div>
                                        
                                    </div>
                                    
                                        <div>
                                            <strong>Perdentage % :</strong>{" "}
                                            <span className="text-blue-600 dark:text-blue-200">
                                                {account.perdentage}
                                            </span>
                                        </div>
                                        <div>
                                            <strong>Join Date:</strong>{" "}
                                            <span className="text-blue-600 dark:text-blue-200">
                                                {account.joinDate}
                                            </span>
                                        </div>
                                        
                                    
                                </div>
                                <div className="flex flex-wrap gap-2 pt-4">
                                        <div>
                                            <strong>Client:</strong>{" "}
                                            <span className="text-yellow-600 ">
                                                {account.client}
                                            </span>
                                        </div>

                                </div>
                                <div className="flex flex-wrap gap-1 pt-4">
                                    <button
                                        onClick={handleactive}
                                        className={`text-xs px-3 py-2 rounded-full text-white ${user1.isActive ? "bg-green-500" : "bg-gray-500"
                                            }`}
                                    >
                                        ✓ {user1.isActive ? "Active" : "Inactive"}
                                    </button>
                                    
                                    <button
                                        onClick={() => handleResetP(index)}
                                        className="bg-cyan-600 text-white text-xs px-1 py-1 rounded-full flex items-center gap-1"
                                    >
                                        ↻ Reset P
                                    </button>
                                    <button
                                        onClick={() => handleClearL(index)}
                                        className="bg-orange-600 text-white text-xs px-1 py-1 rounded-full flex items-center gap-1"
                                    >
                                        ✖ Clear L
                                    </button>
                                    
                                </div>
                            </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            </div>
           
        </>
    );
};
export default Sub_Admin;
