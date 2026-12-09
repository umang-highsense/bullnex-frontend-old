import React, { useState, useRef } from "react";
import { CalendarIcon, Search } from "lucide-react";
import {
    FaSearch, FaGreaterThan, FaLessThan, FaTimes,
} from "react-icons/fa";
import { IoPlaySkipBackSharp, IoPlaySkipForward } from "react-icons/io5";
import { useNavigate } from "react-router";
// import { useParams } from "react-router-dom";

interface FormState {
    master: string;
    broker: string;
    userType: string;
    userStatus: string;
    startDate: string;
    endDate: string;
    clientCode: string;
}

const User: React.FC = () => {
    const [form, setForm] = useState<FormState>({
        master: "",
        broker: "",
        userType: "",
        userStatus: "",
        startDate: "",
        endDate: "",
        clientCode: "",
    });
    type User = {
        name: string;
        loginId: number;
        broker: string;
        master: string;
        accType: string;
        joinDate: string;
        isActive: boolean;
        hasLedgerAccess: boolean;
    };

    const initialUser: User = {
        name: "8474435- AKH08",
        loginId: 200,
        broker: "8474435- AKH08()",
        master: "8474435- AKH08",
        accType: "Client",
        joinDate: "08-03-2025 12:15 PM",
        isActive: true,
        hasLedgerAccess: false,
    };
    const navigate = useNavigate();
    // const { id } = useParams();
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
        navigate("/createaccount"); 
    };
    const [user, setUser] = useState<User>(initialUser);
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

    const handleToggleStatus = () =>
        setUser((prev) => ({ ...prev, isActive: !prev.isActive }));
    const toggleLedgerAccess = () =>
        setUser((prev) => ({ ...prev, hasLedgerAccess: !prev.hasLedgerAccess }));
    // const handleEdit = () => console.log("Edit clicked");
    const handleResetPassword = () => console.log("Reset password clicked");
    const handleClearInfo = () => console.log("Clear info clicked");
    const handleRemove = () => console.log("Remove clicked");
    const handleLedgerView = () => console.log("Ledger view clicked");
   

    const handleRedirect = () => {
      navigate(`/createaccountEdit`); //${user.loginId}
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
                                        className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 rounded px-3 py-2 w-full lg:w-40"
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

                            {/* User Type */}
                            <div>
                                <label className="block text-sm mb-1">User</label>
                                <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                    <input
                                        type="text"
                                        name="userType"
                                        value={form.userType}
                                        onChange={handleChange}
                                        placeholder="User Type"
                                        className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 rounded px-3 py-2 w-40"
                                    />
                                </div>
                            </div>

                            {/* User Status */}
                            <div>
                                <label className="block text-sm mb-1">User Status</label>
                                <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                    <select
                                        name="userStatus"
                                        value={form.userStatus}
                                        onChange={handleChange}
                                        className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 rounded px-3 py-2 w-40"
                                    >
                                        <option value="">Select</option>
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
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
                                                onClick={openDatePicker}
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
                            <div>
                                <label className="block text-sm mb-1">End Date</label>
                                <div className="relative">
                                    <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                        <input
                                            type="date"
                                            ref={endDateRef}
                                             onClick={openEndDatePicker}
                                            placeholder="dd-mm-yyyy"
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

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-4 mt-4">
                        <button
                            onClick={handleSearch}
                            className="bg-indigo-600 hover:bg-indigo-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] px-6 py-2 rounded text-white font-semibold"
                        >
                            Search
                        </button>
                        <button
                            onClick={handleClear}
                            className="bg-indigo-600 hover:bg-indigo-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] px-6 py-2 rounded text-white font-semibold"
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
            </div>
            <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-5">
                <div className="flex items-center justify-between bg-white text-black dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] dark:text-white px-4 py-2 rounded-t-xl">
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
                <hr />
                <div className="bg-white dark:bg-gradient-to-br dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] dark:text-white:from-indigo-900 dark:to-indigo-950 p-1 rounded-b-xl shadow overflow-x-auto">


                    {/* Table */}
                    <div className="overflow-x-auto w-full">
                        <table className="min-w-[1000px] w-full text-sm text-left">
                            <thead>
                                <tr className="border-b border-gray-800 dark:border-indigo-100 dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white">
                                    <th className="p-2">Name</th>
                                    <th className="p-2">Login ID</th>
                                    <th className="p-2">Broker</th>
                                    <th className="p-2">Master</th>
                                    <th className="p-2">Acc Type</th>
                                    <th className="p-2">Join Date</th>
                                    <th className="p-2">Status</th>
                                    <th className="p-2">Action</th>
                                    <th className="p-2">Ledger View</th>
                                    <th className="p-2">Remove</th>
                                </tr>
                            </thead>

                            <tbody>
                                <tr className="bg-gray-100 dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white hover:bg-gray-200">
                                    <td className="px-2 py-5 font-bold">{user.name}</td>
                                    <td className="px-2 py-5 text-gray-500">{user.loginId}</td>
                                    <td className="px-2 py-5">{user.broker}</td>
                                    <td className="px-2 py-5">{user.master}</td>
                                    <td className="px-2 py-5">{user.accType}</td>
                                    <td className="px-2 py-5">{user.joinDate}</td>

                                    <td className="px-2 py-5">
                                        <button
                                            onClick={handleToggleStatus}
                                            className={`text-xs px-3 py-2 rounded-full text-white ${user.isActive ? 'bg-green-500' : 'bg-gray-500'
                                                }`}
                                        >
                                            ✓ {user.isActive ? 'Active' : 'Inactive'}
                                        </button>
                                    </td>

                                    <td className="px-2 py-5 flex flex-wrap gap-2">
                                        <button
                                        onClick={handleRedirect}
                                            className="bg-blue-500 text-white px-3 py-2 rounded-full text-xs"
                                        >
                                            ✏️ Edit
                                        </button>
                                        <button
                                            onClick={handleResetPassword}
                                            className="bg-cyan-500 text-white px-3 py-2 rounded-full text-xs"
                                        >
                                            🔁 Reset P
                                        </button>
                                        <button
                                            onClick={handleClearInfo}
                                            className="bg-orange-500 text-white px-3 py-2 rounded-full text-xs"
                                        >
                                            ❌ Clear I
                                        </button>
                                        <button
                                            onClick={handleLedgerView}
                                            className="bg-gray-700 text-white px-3 py-2 rounded-full text-xs"
                                        >
                                            📄 Ledger
                                        </button>
                                    </td>

                                    <td className="px-2 py-5">
                                        <button
                                            onClick={toggleLedgerAccess}
                                            className={`relative flex items-center w-16 h-7 rounded-full transition-colors duration-300 ${user.hasLedgerAccess ? 'bg-green-500' : 'bg-red-300'
                                                }`}
                                        >
                                            <span
                                                className={`absolute left-1 top-1 w-5 h-5 rounded-full transition-transform duration-300 shadow-md ${user.hasLedgerAccess
                                                    ? 'translate-x-8 bg-green-700'
                                                    : 'translate-x-0 bg-red-500'
                                                    }`}
                                            />
                                           
                                        </button>
                                    </td>

                                    <td className="px-2 py-5 space-x-2">
                                        <FaTimes
                                            onClick={handleRemove}
                                            className="text-red-400 border border-red-400 rounded-2xl text-xl cursor-pointer"
                                        />
                                    </td>
                                </tr>

                                <tr>
                                    <td
                                        colSpan={10}
                                        className="h-40 mt-2 dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white"
                                    ></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>


                </div>
            </div>
        </>
    );
};

export default User;
