import React, { useState,useRef } from "react";
import { CalendarIcon, Search } from "lucide-react";
import { FaSearch, FaGreaterThan, FaLessThan } from "react-icons/fa";
import { IoPlaySkipBackSharp, IoPlaySkipForward } from "react-icons/io5";
import AccountCardWrapper from "../../pages/Users/AccountCardWrapper";

interface FormState {
    master: string;
    broker: string;
    userType: string;
    userStatus: string;
    startDate: string;
    endDate: string;
    clientCode: string;
}
export type Account = {
  name: string;
  loginId: number;
  broker: string;
  master: string;
  acoType: string;
  joinDate: string;
  endDate: string;
  isActive: boolean;
  hasLedgerAccess: boolean;
};
const accountDataRaw = Array.from({ length: 6 }, (_, i) => ({
  name: "JDB1 - PRAKSHBHAI STOCK JDB 300",
  loginId: 12589 + i,
  broker: "JDB(10)",
  master: "CAPITAL-Sub Admin (capital)",
  acoType: "Client",
  joinDate: "08-03-2025 12:15 PM",
  endDate: "08-03-2025",
  isActive: false,
  hasLedgerAccess: false,
}));
const Customer: React.FC = () => {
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
    

 const [accounts, setAccounts] = useState<Account[]>(accountDataRaw);
  const [ledgerToggles, setLedgerToggles] = useState<boolean[]>(
    accountDataRaw.map(() => false)
  );

  const toggleLedger = (index: number) => {
    setLedgerToggles((prev) =>
      prev.map((val, i) => (i === index ? !val : val))
    );
  };

  const toggleActive = (index: number) => {
    setAccounts((prev) =>
      prev.map((acc, i) =>
        i === index ? { ...acc, isActive: !acc.isActive } : acc
      )
    );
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
            <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
            <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] p-6 rounded-xl text-black dark:text-white shadow-lg">
                
                <div className="flex flex-wrap gap-4 items-end justify-between">
                    <div className="flex flex-wrap gap-4 flex-grow">
                        {/* Master */}
                        <div>
                            <label className="block text-sm mb-1">Master</label>
                            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                            <select
                                name="master"
                                value={form.master}
                                onChange={handleChange}
                                className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 rounded px-3 py-2 w-40"
                            >
                                <option value="">Select</option>
                                <option value="master1">Master 1</option>
                                <option value="master2">Master 2</option>
                            </select>
                            </div>
                        </div>

                        {/* Broker */}
                        <div>
                            <label className="block text-sm mb-1">Broker</label>
                            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                            <input
                                type="text"
                                name="broker"
                                value={form.broker}
                                onChange={handleChange}
                                placeholder="Search broker"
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
                            <option value="5">5</option>
                            <option value="10">10</option>
                            <option value="25">25</option>
                        </select>
                    </div>
                </div>
            </div>
            <hr />
            <div className="min-h-screen bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {accounts.map((account, index) => (
          <AccountCardWrapper
            key={index}
            account={account}
            index={index}
            isOn={ledgerToggles[index]}
            onToggleLedger={toggleLedger}
            onToggleActive={toggleActive}
            onEdit={(i) => console.log(`Edit ${i}`)}
            onResetP={(i) => console.log(`Reset P ${i}`)}
            onClearL={(i) => console.log(`Clear L ${i}`)}
            onLedger={(i) => console.log(`Ledger ${i}`)}
          />
        ))}
      </div>
    </div>
            </div>
        </>
    );
};
export default Customer;
