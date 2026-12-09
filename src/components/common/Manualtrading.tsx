import React, { useState, useRef } from 'react';
import { Calendar, Clock } from 'lucide-react';
import {
    FaGreaterThan, FaLessThan,
} from "react-icons/fa";
import { IoPlaySkipBackSharp, IoPlaySkipForward } from "react-icons/io5";
interface Props {
    onClose: () => void;
}
const columns = [
    "Time",
    "Client",
    "Market",
    "Script",
    "B/S",
    "Qty",
    "Lot",
    "Order Price",
    "Net Price",
    "$Rate",
    "User IP",
    "Added By",
    "Cancel",
];

const Manualtrading: React.FC<Props> = () => {
    const [tradeType, setTradeType] = useState<'Buy' | 'Sell'>('Buy');
    const [brokerage, setBrokerage] = useState<'With' | 'Without'>('With');
    const [highLow, setHighLow] = useState(true);
    // const [rateLow, setRateLow] = useState(true);

    const startDateInputRef = useRef<HTMLInputElement>(null);
    const [startDate, setStartDate] = useState('2025-03-05');
    const startTimeInputRef = useRef<HTMLInputElement>(null);
    const [startTime, setStartTime] = useState("");

    const [formData, setFormData] = useState({
        mode: '',
        market: '',
        script: '',
        lot: '',
        qty: '',
        price: '',
        client: '',
        date: '',
        strike: '',
        optionType: '',
        rate: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleClear = () => {
        setFormData({
            mode: '',
            market: '',
            script: '',
            lot: '',
            qty: '',
            price: '',
            client: '',
            date: '',
            optionType: '',
            strike: '',
            rate: '',
        });
        setTradeType('Buy');
        setBrokerage('With');
        setHighLow(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.mode || !formData.market || !formData.script || !formData.qty || !formData.price) {
            alert('Please fill all required fields.');
            return;
        }
        console.log('Form submitted:', { tradeType, brokerage, highLow, ...formData });
    };

    const bgColor = tradeType === 'Buy' && 'BF'? 'bg-[linear-gradient(to_bottom_right,_#1F40FF,_#FCA449)]' : 'bg-[linear-gradient(to_bottom_right,_#ed213a,_#ed213a)]';//5CB6D6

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

    return (
        <>
            <form
                onSubmit={handleSubmit}
                className={`${bgColor} text-white p-6 rounded-xl w-full mx-auto transition-colors duration-500`}
            >
                <div className="flex flex-col md:flex-row gap-6">
                    {/* LEFT FIXED PANEL */}
                    <div className="w-full md:w-[250px] flex-shrink-0 space-y-6">
                        {/* Trade Type */}
                        <div>
                            <label className="text-sm font-semibold mb-2 block">Trade Type</label>
                            <div className="flex gap-3">
                                {['Buy', 'Sell', 'BF', 'CF'].map((type) => (
                                    <label
                                        key={type}
                                        className={`px-1 py-2 rounded-md cursor-pointer text-white  text-sm font-medium ${tradeType === type
                                            ? type === 'Buy'
                                            // ? 'bg-green-600 border-green-500'
                                            // : 'bg-red-600 border-red-500'
                                            : 'bg-transparent text-white '
                                            }`}
                                    >
                                        <input
                                            type="radio"
                                            name="tradeType"
                                            value={type}
                                            checked={tradeType === type}
                                            onChange={() => setTradeType(type as 'Buy' | 'Sell')}
                                        // className="hidden"
                                        />
                                        {type}
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Brokerage */}
                        <div>
                            <label className="text-sm font-semibold block mb-2">Brokerage</label>
                            <div className="flex gap-4">
                                {['With', 'Without'].map((type) => (
                                    <label key={type} className="flex items-center text-white gap-2 text-sm">
                                        <input
                                            type="radio"
                                            name="brokerage"
                                            checked={brokerage === type}
                                            onChange={() => setBrokerage(type as 'With' | 'Without')}
                                        />
                                        {type}
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* High/Low */}
                        <div>
                            <label className="flex items-center gap-2 mb-2">
                                <input
                                    type="checkbox"
                                    checked={highLow}
                                    onChange={() => setHighLow(!highLow)}
                                />
                                High Low
                            </label>
                            <div className="text-sm space-y-1 ml-1 flex">
                                <p>
                                    High: <span className="text-green-500 font-semibold pe-2">245.16</span>
                                </p>
                                <p>
                                    Low: <span className="text-red-800 font-semibold">457.63</span>
                                </p>

                            </div>
                        </div>
                        {/* <div>
                            <label className="flex items-center gap-2 mb-2">
                                <input
                                    type="checkbox"
                                    checked={rateLow}
                                    onChange={() => setRateLow(!rateLow)}
                                />
                                $Rate
                            </label>
                            <div className="text-sm space-y-1 ml-1 gap-1 flex">

                                <p>
                                    $Rate: <span className="text-red-600  font-semibold">$$</span>
                                </p>
                            </div>
                        </div> */}
                    </div>

                    {/* RIGHT FLEX PANEL */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 items-center gap-6">
                        {/* Mode */}
                        <div className="flex flex-col">
                            <label className="text-sm font-semibold mb-1">Mode</label>
                            <select
                                name="mode"
                                value={formData.mode}
                                onChange={handleChange}
                                className="bg-[#1e0e1f87] text-white p-2 rounded-md"
                            >
                                <option value="">Select</option>
                                <option value="mode1">mode1</option>
                                <option value="mode2">mode2</option>
                            </select>
                        </div>

                        {/* Market */}
                        <div className="flex flex-col">
                            <label className="text-sm font-semibold mb-1">Market</label>
                            <select
                                name="market"
                                value={formData.market}
                                onChange={handleChange}
                                className="bg-[#1e0e1f87] text-white p-2 rounded-md"
                            >
                                <option value="">Select</option>
                                <option value="NSE">NSE</option>
                                <option value="BSE">BSE</option>
                                <option value="NOPT">NOPT</option>
                                <option value="REF">REF</option>
                            </select>
                        </div>

                        {/* Script */}
                        <div className="flex flex-col">
                            <label className="text-sm font-semibold mb-1">Script</label>
                            <input
                                name="script"
                                value={formData.script}
                                onChange={handleChange}
                                placeholder="Script"
                                className="bg-[#1e0e1f87] text-white p-2 rounded-md"
                            />
                        </div>

                        {/* Lot */}
                        <div className="flex flex-col">
                            <label className="text-sm font-semibold mb-1">Lot</label>
                            <input
                                name="lot"
                                value={formData.lot}
                                onChange={handleChange}
                                placeholder="Lot"
                                className="bg-[#1e0e1f87] text-white p-2 rounded-md"
                            />
                        </div>

                        {/* Qty */}
                        <div className="flex flex-col">
                            <label className="text-sm font-semibold mb-1">Qty</label>
                            <input
                                name="qty"
                                value={formData.qty}
                                onChange={handleChange}
                                placeholder="Qty"
                                className="bg-[#1e0e1f87] text-white p-2 rounded-md"
                            />
                        </div>

                        {/* Price */}
                        <div className="flex flex-col">
                            <label className="text-sm font-semibold mb-1">Price</label>
                            <input
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="Price"
                                className="bg-[#1e0e1f87] text-white p-2 rounded-md"
                            />
                        </div>
                           {/* Conditionally Rate for REF */}
                        {formData.market === 'REF' && (
                            <div className="flex flex-col">
                                <label className="text-sm font-semibold mb-1">$ Rate</label>
                                <select
                                    name="rate"
                                    value={formData.rate || ''}
                                    onChange={handleChange}
                                    className="bg-[#1e0e1f87] text-white p-2 rounded-md"
                                >
                                    <option value="">Select</option>
                                    <option value="Rate 1">$Rate 1</option>
                                    <option value="Rate 2">$Rate 2</option>
                                    <option value="Rate 3">$Rate 3</option>
                                </select>
                            </div>
                        )}

                        {/* Client */}
                        <div className="flex flex-col">
                            <label className="text-sm font-semibold mb-1">Client</label>
                            <select
                                name="client"
                                value={formData.client}
                                onChange={handleChange}
                                className="bg-[#1e0e1f87] text-white p-2 rounded-md"
                            >
                                <option value="">Select User</option>
                                <option value="Client 1">Client 1</option>
                                <option value="Client 2">Client 2</option>
                            </select>
                        </div>

                        {/* Conditionally Strike & Option Type */}
                        {formData.market === 'NOPT' && (
                            <>
                                <div className="flex flex-col">
                                    <label className="text-sm font-semibold mb-1">Strike</label>
                                    <input
                                        name="strike"
                                        value={formData.strike || ''}
                                        onChange={handleChange}
                                        placeholder="Strike"
                                        className="bg-[#1e0e1f87] text-white p-2 rounded-md"
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label className="text-sm font-semibold mb-1">Option Type</label>
                                    <select
                                        name="optionType"
                                        value={formData.optionType || ''}
                                        onChange={handleChange}
                                        className="bg-[#1e0e1f87] text-white p-2 rounded-md"
                                    >
                                        <option value="">Select</option>
                                        <option value="CE">CE</option>
                                        <option value="PE">PE</option>
                                    </select>
                                </div>
                            </>
                        )}

                     

                        {/* Start Date + Trade Time + Buttons */}
                        <div className="flex flex-col sm:flex-col md:flex-row md:items-end gap-4 col-span-1 sm:col-span-2 md:col-span-3">
                            {/* Date input */}
                            <div className="relative">
                                <label className="block text-gray-300 text-sm font-medium mb-2">
                                    Start Date
                                </label>
                                <div className="relative">
                                    <input
                                        type="date"
                                        ref={startDateInputRef}
                                        value={startDate}
                                        onChange={(e) => setStartDate(e.target.value)}
                                          onClick={() => {
                                            const dateInput = startDateInputRef.current;
                                            if (dateInput) dateInput.showPicker();
                                        }}
                                        className="block w-full bg-[#1e0e1f87]  rounded-md py-2 pl-3 pr-10 text-base text-gray-100 focus:outline-none focus:ring-1 appearance-none [&::-webkit-calendar-picker-indicator]:opacity-0"
                                    />
                                    <div
                                        className="absolute inset-y-0 right-10 flex items-center cursor-pointer"
                                        onClick={() => {
                                            const dateInput = startDateInputRef.current;
                                            if (dateInput) dateInput.showPicker();
                                        }}
                                    >
                                        <Calendar className="w-4 h-4 text-gray-500" />
                                    </div>
                                </div>
                            </div>

                            <div className="relative">
                                <label className="block text-gray-300 text-sm font-medium mb-2">
                                    Trade Time
                                </label>
                                <div className="relative">
                                    <input
                                        type="time"
                                        ref={startTimeInputRef}
                                        value={startTime}
                                        onChange={(e) => setStartTime(e.target.value)}
                                         onClick={() => {
                                            const timeInput = startTimeInputRef.current;
                                            if (timeInput) timeInput.showPicker();
                                        }}
                                        className="block w-full bg-[#1e0e1f87]  rounded-md py-2 pl-3 pr-10 text-base text-gray-100 focus:outline-none focus:ring-1 appearance-none [&::-webkit-calendar-picker-indicator]:opacity-0"
                                    />
                                    <div
                                        className="absolute inset-y-0 right-3 flex items-center cursor-pointer"
                                        onClick={() => {
                                            const timeInput = startTimeInputRef.current;
                                            if (timeInput) timeInput.showPicker();
                                        }}
                                    >
                                        <Clock className="w-4 h-4 text-gray-500" />
                                    </div>
                                </div>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                className="bg-blue-800 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white px-6 py-2 rounded-md font-semibold"
                            >
                                Submit
                            </button>

                            {/* Clear */}
                            <div className="">
                                <button
                                    type="button"
                                    onClick={handleClear}
                                    className="bg-blue-800 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white px-6 py-2 rounded-md font-semibold"
                                >
                                    Clear
                                </button>
                            </div>
                        </div>
                    </div> 

                </div>
            </form>
            <div>
                <div className="rounded-t-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-5">
                    <div className="flex items-center justify-between bg-white text-black dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] dark:text-white px-4 py-2 rounded-t-xl ">
                        <span className="font-semibold"></span>

                        <div className="flex items-center space-x-2 text-sm">
                            {/* Search input */}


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

                            {/* Close Button */}

                        </div>
                    </div>
                    <hr />
                    <div className="overflow-x-auto">
                        <table className="table-auto w-full border-collapse border border-gray-300 dark:border-gray-700">
                            <thead className="bg-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)]  text-sm text-black dark:text-white">
                                <tr>
                                    {columns.map((col) => (
                                        <th key={col} className="border px-4 py-2 border-gray-300 dark:border-gray-700 text-left">
                                            {col}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td colSpan={columns.length} className="h-40 text-center text-gray-400 dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] ">
                                        No Data Available
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                {/* Pagination */}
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

export default Manualtrading;
