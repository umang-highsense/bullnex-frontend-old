import { useState, useRef } from "react";
import { Search, XCircle, Download, Calendar } from 'lucide-react';
import DeleteTradeModal from "../modals/DeleteTradeModal";
import { useTheme } from "../context/ThemeContext";

// Define the type for the trade data
interface TradeData {
    id?: string | number;
    d: string;
    name: string;
    symbol: string;
    lot: number;
    qty: number;
    orderPrice: number;
    netPrice: number;
    ltp: number;
    rate: string;
    type: string;
    orderTime: string;
    execute: string;
    tidn: string;
    addedBy: string;
    ip: string;
    action: 'buy' | 'sell';
    mode: string;
}

// Mock DataTable component since react-data-table-component isn't available
const DataTable = ({ columns, data, onSort }: any) => {
    return (
        <div className="overflow-x-auto ">
            <table className="min-w-full">
                <thead className="bg-gray-50 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#000000)]">
                    <tr>
                        {columns.map((column: any, index: number) => (
                            <th
                                key={index}
                                className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-[#2d2d2d]"
                                onClick={() => onSort && onSort(column, 'asc')}
                            >
                                {column.name}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] divide-y divide-gray-200 dark:divide-[#2d2d2d]">
                    {data.map((row: TradeData, rowIndex: number) => {
                        // const _rowStyle = conditionalRowStyles.find((style: any) => style.when(row));
                        return (
                            <tr
                                key={rowIndex}
                                className={`  ${row.action === 'buy' ? ' bg-blue-300 dark:bg-[#0E0E40]' :
                                    row.action === 'sell' ? 'bg-red-300 dark:bg-[#0F1257]' : ''
                                    }`}
                            >
                                {columns.map((column: any, colIndex: number) => (
                                    <td key={colIndex} className="px-4 py-1 text-center text-xs">
                                        {column.cell ? column.cell(row) : column.selector(row)}
                                    </td>
                                ))}
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

const Trades = () => {
    // const [showStartTime, setShowStartTime] = useState(false);
    // const [showEndTime, setShowEndTime] = useState(false);
    // const [startTime, setStartTime] = useState('');
    // const [endTime, setEndTime] = useState('');
    const startDateInputRef = useRef<HTMLInputElement>(null);
    const endDateInputRef = useRef<HTMLInputElement>(null);
    const [selectedMarket, setSelectedMarket] = useState("");
    const [selectedScript, setSelectedScript] = useState("");
    const [selectedStrike, setSelectedStrike] = useState("");

    const [selectedClient, setSelectedClient] = useState("");
    const [selectedBroker, setSelectedBroker] = useState("");
    const [selectedMaster, setSelectedMaster] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [searchText, setSearchText] = useState('');
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [selectedOrderType, setSelectedOrderType] = useState('');

    const [selectedBuySellType, setSelectedBuySellType] = useState('');
    const [startDate, setStartDate] = useState('2025-03-05');
    const [endDate, setEndDate] = useState('2025-03-07');
    const [sortColumn, setSortColumn] = useState<string>('');
    const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
    const [showModal, setShowModal] = useState(false);

    const [data,] = useState<TradeData[]>([
        {
            id: '1',
            d: '',
            name: 'JI(FIN)27march2025',
            symbol: '8474435-AKH08',
            lot: 0.12,
            qty: 200,
            orderPrice: 200,
            netPrice: 219.5650,
            ltp: 219.50,
            rate: '0%',
            type: 'Market',
            orderTime: '06-03-2025 12:36:58',
            execute: '06-03-2025 12:36:58',
            tidn: '0',
            addedBy: 'Client',
            ip: '160.250.29.94',
            action: 'buy',
            mode: ""
        },
        {
            id: '2',
            d: '',
            name: 'JI(FIN)27march2025',
            symbol: '8474435-AKH08',
            lot: 0.12,
            qty: 200,
            orderPrice: 200,
            netPrice: 219.5650,
            ltp: 219.50,
            rate: '0%',
            type: 'Market',
            orderTime: '06-03-2025 12:36:58',
            execute: '06-03-2025 12:36:58',
            tidn: '0',
            addedBy: 'Client',
            ip: '160.250.29.94',
            action: 'sell',
            mode: ""
        },
        {
            id: '3',
            d: '',
            name: 'JI(FIN)27march2025',
            symbol: '8474435-AKH08',
            lot: 0.12,
            qty: 200,
            orderPrice: 200,
            netPrice: 219.5650,
            ltp: 219.50,
            rate: '0%',
            type: 'Market',
            orderTime: '06-03-2025 12:36:58',
            execute: '06-03-2025 12:36:58',
            tidn: '0',
            addedBy: 'Client',
            ip: '160.250.29.94',
            action: 'buy',
            mode: ""
        },
        {
            id: '4',
            d: '',
            name: 'JI(FIN)27march2025',
            symbol: '8474435-AKH08',
            lot: 0.12,
            qty: 200,
            orderPrice: 200,
            netPrice: 219.5650,
            ltp: 219.50,
            rate: '0%',
            type: 'Market',
            orderTime: '06-03-2025 12:36:58',
            execute: '06-03-2025 12:36:58',
            tidn: '0',
            addedBy: 'Client',
            ip: '160.250.29.94',
            action: 'sell',
            mode: ""
        },
        {
            id: '5',
            d: '',
            name: 'JI(FIN)27march2025',
            symbol: '8474435-AKH08',
            lot: 0.12,
            qty: 200,
            orderPrice: 200,
            netPrice: 219.5650,
            ltp: 219.50,
            rate: '0%',
            type: 'Market',
            orderTime: '06-03-2025 12:36:58',
            execute: '06-03-2025 12:36:58',
            tidn: '0',
            addedBy: 'Client',
            ip: '160.250.29.94',
            action: 'buy',
            mode: ""
        },
        {
            id: '6',
            d: '',
            name: 'JI(FIN)27march2025',
            symbol: '8474435-AKH08',
            lot: 0.12,
            qty: 200,
            orderPrice: 200,
            netPrice: 219.5650,
            ltp: 219.50,
            rate: '0%',
            type: 'Market',
            orderTime: '06-03-2025 12:36:58',
            execute: '06-03-2025 12:36:58',
            tidn: '0',
            addedBy: 'Client',
            ip: '160.250.29.94',
            action: 'sell',
            mode: ""
        },
        {
            id: '7',
            d: '',
            name: 'JI(FIN)27march2025',
            symbol: '8474435-AKH08',
            lot: 0.12,
            qty: 200,
            orderPrice: 200,
            netPrice: 219.5650,
            ltp: 219.50,
            rate: '0%',
            type: 'Market',
            orderTime: '06-03-2025 12:36:58',
            execute: '06-03-2025 12:36:58',
            tidn: '0',
            addedBy: 'Client',
            ip: '160.250.29.94',
            action: 'sell',
            mode: ""
        },
        {
            id: '8',
            d: '',
            name: 'JI(FIN)27march2025',
            symbol: '8474435-AKH08',
            lot: 0.12,
            qty: 200,
            orderPrice: 200,
            netPrice: 219.5650,
            ltp: 219.50,
            rate: '0%',
            type: 'Market',
            orderTime: '06-03-2025 12:36:58',
            execute: '06-03-2025 12:36:58',
            tidn: '0',
            addedBy: 'Client',
            ip: '160.250.29.94',
            action: 'buy',
            mode: ""
        },
        {
            id: '9',
            d: '',
            name: 'JI(FIN)27march2025',
            symbol: '8474435-AKH08',
            lot: 0.12,
            qty: 200,
            orderPrice: 200,
            netPrice: 219.5650,
            ltp: 219.50,
            rate: '0%',
            type: 'Market',
            orderTime: '06-03-2025 12:36:58',
            execute: '06-03-2025 12:36:58',
            tidn: '0',
            addedBy: 'Client',
            ip: '160.250.29.94',
            action: 'buy',
            mode: ""
        },
        {
            id: '10',
            d: '',
            name: 'JI(FIN)27march2025',
            symbol: '8474435-AKH08',
            lot: 0.12,
            qty: 200,
            orderPrice: 200,
            netPrice: 219.5650,
            ltp: 219.50,
            rate: '0%',
            type: 'Market',
            orderTime: '06-03-2025 12:36:58',
            execute: '06-03-2025 12:36:58',
            tidn: '0',
            addedBy: 'Client',
            ip: '160.250.29.94',
            action: 'sell',
            mode: ""
        },
        {
            id: '11',
            d: '',
            name: 'JI(FIN)27march2025',
            symbol: '8474435-AKH08',
            lot: 0.12,
            qty: 200,
            orderPrice: 200,
            netPrice: 219.5650,
            ltp: 219.50,
            rate: '0%',
            type: 'Market',
            orderTime: '06-03-2025 12:36:58',
            execute: '06-03-2025 12:36:58',
            tidn: '0',
            addedBy: 'Client',
            ip: '160.250.29.94',
            action: 'sell',
            mode: ""
        },
        {
            id: '12',
            d: '',
            name: 'JI(FIN)27march2025',
            symbol: '8474435-AKH08',
            lot: 0.12,
            qty: 200,
            orderPrice: 200,
            netPrice: 219.5650,
            ltp: 219.50,
            rate: '0%',
            type: 'Market',
            orderTime: '06-03-2025 12:36:58',
            execute: '06-03-2025 12:36:58',
            tidn: '0',
            addedBy: 'Client',
            ip: '160.250.29.94',
            action: 'buy',
            mode: ""
        }
    ]);

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchText(e.target.value.toLowerCase());
        setCurrentPage(1);
    };
    const [brokerage, setBrokerage] = useState<'NORMAL' | 'PRO'>('NORMAL');

    const filteredData = data.filter((item: TradeData) =>
        Object.values(item).some((val) =>
            String(val).toLowerCase().includes(searchText)
        )
    );

    const handleSort = (column: any, sortDirection: 'asc' | 'desc') => {
        if (column.selector && typeof column.selector === 'function') {
            setSortColumn(column.name as string);
        } else if (typeof column.selector === 'string') {
            setSortColumn(column.selector);
        }
        setSortDirection(sortDirection);
    };

    const sortedData = [...filteredData].sort((a: TradeData, b: TradeData) => {
        if (!sortColumn) return 0;

        const columnKey = sortColumn as keyof TradeData;
        const aValue = a[columnKey];
        const bValue = b[columnKey];
        if (aValue === undefined || bValue === undefined) return 0;

        if (aValue < bValue) {
            return sortDirection === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
            return sortDirection === 'asc' ? 1 : -1;
        }
        return 0;
    });

    const getConditionalRowStyles = () => [
        {
            when: (row: TradeData) => row.action === 'buy',
        },
        {
            when: (row: TradeData) => row.action === 'sell',
        },
    ];

    // interface TimePickerProps {
    //     value: string;
    //     onChange: (time: string) => void;
    //     onClose: () => void;
    // }

    // const TimePicker = ({ value, onChange, onClose }: TimePickerProps) => {
    //     const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
    //     const minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'));

    //     const [selectedHour, setSelectedHour] = useState(value.split(':')[0] || '00');
    //     const [selectedMinute, setSelectedMinute] = useState(value.split(':')[1] || '00');

    //     const handleSelectTime = (hour: string, minute: string) => {
    //         const newTime = `${hour}:${minute}`;
    //         onChange(newTime);
    //         setSelectedHour(hour);
    //         setSelectedMinute(minute);
    //     };

    //     const timePickerRef = useRef<HTMLDivElement>(null);

    //     useEffect(() => {
    //         function handleClickOutside(event: MouseEvent) {
    //             if (timePickerRef.current && !timePickerRef.current.contains(event.target as Node)) {
    //                 onClose();
    //             }
    //         }

    //         document.addEventListener("mousedown", handleClickOutside);
    //         return () => {
    //             document.removeEventListener("mousedown", handleClickOutside);
    //         };
    //     }, [onClose]);

    //     return (
    //         <div
    //             ref={timePickerRef}
    //             className="absolute mt-2 w-64 bg-white dark:bg-[#1c1c1c] border border-gray-300 dark:border-[#2d2d2d] rounded-md shadow-lg z-50 p-2"
    //         >
    //             <div className="flex justify-between p-2 border-b border-gray-300 dark:border-[#2d2d2d]">
    //                 <div className="font-medium text-gray-900 dark:text-gray-100">Select Time</div>
    //                 <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
    //                     <XCircle className="w-4 h-4" />
    //                 </button>
    //             </div>
    //             <div className="flex">
    //                 <div className="w-1/2 h-52 overflow-y-auto pr-1 border-r border-gray-300 dark:border-[#2d2d2d] text-gray-900 dark:text-gray-100">
    //                     {hours.map(hour => (
    //                         <div
    //                             key={hour}
    //                             className={`p-2 cursor-pointer ${selectedHour === hour
    //                                 ? 'bg-blue-500 text-white dark:bg-[#0d0d0d]'
    //                                 : 'hover:bg-gray-200 dark:hover:bg-[#2d2d2d]'
    //                                 } rounded`}
    //                             onClick={() => handleSelectTime(hour, selectedMinute)}
    //                         >
    //                             {hour}
    //                         </div>
    //                     ))}
    //                 </div>
    //                 <div className="w-1/2 h-52 overflow-y-auto pl-1 text-gray-900 dark:text-gray-100">
    //                     {minutes.map(minute => (
    //                         <div
    //                             key={minute}
    //                             className={`p-2 cursor-pointer ${selectedMinute === minute
    //                                 ? 'bg-blue-500 text-white dark:bg-[#0d0d0d]'
    //                                 : 'hover:bg-gray-200 dark:hover:bg-gray-700'
    //                                 } rounded`}
    //                             onClick={() => handleSelectTime(selectedHour, minute)}
    //                         >
    //                             {minute}
    //                         </div>
    //                     ))}
    //                 </div>
    //             </div>
    //             <div className="mt-2 text-center text-gray-900 dark:text-gray-100">
    //                 Selected: {selectedHour}:{selectedMinute}
    //             </div>
    //         </div>
    //     );
    // };

    const totalPages = Math.ceil(sortedData.length / rowsPerPage);
    const paginatedData = sortedData.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    );
    const { theme } = useTheme();

    const isDarkMode: boolean = theme === "dark";
    const customStyles = {
        table: {
            style: {
                background: isDarkMode
                    ? "linear-gradient(to right, rgb(10,10,10), rgb(14,14,15), rgba(5,5,5,0.86))"
                    : "#fff",
                border: isDarkMode ? "1px solid #2d2d2d" : "1px solid #e5e7eb",
            },
        },
        rows: {
            style: {
                background: isDarkMode
                    ? "linear-gradient(to right, rgb(10,10,10), rgb(14,14,15), rgba(5,5,5,0.86))"
                    : "#fff",
                borderBottom: isDarkMode ? "1px solid #2d2d2d" : "1px solid #e5e7eb",
            },
            highlightOnHoverStyle: {
                backgroundColor: isDarkMode ? "#101828" : "rgba(0, 0, 0, 0.08)",
                borderBottomColor: "transparent",
                outline: "none",
            },
        },
        headCells: {
            style: {
                background: isDarkMode ? "#0a0a0a" : "#fff",
                color: isDarkMode ? "#fff" : "#000",
                borderBottom: isDarkMode
                    ? "1px solid #2d2d2d !important"
                    : "1px solid #e5e7eb",
            },
        },
        cells: {
            style: {
                background: isDarkMode
                    ? "linear-gradient(to right, rgb(10,10,10), rgb(14,14,15), rgba(5,5,5,0.86))"
                    : "#fff",
                color: isDarkMode ? "#fff" : "#000",
                borderBottom: isDarkMode ? "1px solid #2d2d2d" : "1px solid #e5e7eb",
            },
        },
        pagination: {
            style: {
                background: isDarkMode
                    ? "linear-gradient(to right, rgb(10,10,10), rgb(14,14,15), rgba(5,5,5,0.86))"
                    : "#fff",
                color: isDarkMode ? "#fff" : "#000",
                borderBottom: isDarkMode ? "1px solid #2d2d2d " : "1px solid #e5e7eb",
            },
        },
        highlightOnHover: {
            style: {
                background: isDarkMode
                    ? "linear-gradient(to right, rgb(10,10,10), rgb(14,14,15), rgba(5,5,5,0.86))"
                    : "#fff",
                color: isDarkMode ? "#fff" : "#000",
                borderBottom: isDarkMode ? "1px solid #2d2d2d " : "1px solid #e5e7eb",
            },
        },
    };

    const columns = [
        {
            name: "D",
            selector: (row: TradeData) => row.d,
            sortable: true,
            cell: (row: TradeData) => <span className="text-xs text-gray-900 dark:text-gray-100">{row.d}</span>,
            width: "80px",
        },
        {
            name: "Name",
            selector: (row: TradeData) => row.name,
            sortable: true,
            cell: (row: TradeData) => <span className="text-xs text-gray-900 dark:text-gray-100">{row.name}</span>,
        },
        {
            name: "Symbol",
            selector: (row: TradeData) => row.symbol,
            sortable: true,
            cell: (row: TradeData) => <span className="text-xs text-gray-900 dark:text-gray-100">{row.symbol}</span>,
        },
        {
            name: '',
            selector: (row: TradeData) => row.action,
            sortable: true,
            cell: (row: TradeData) => (
                <span className={`text-xs font-medium ${row.action === 'buy' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {row.action === 'buy' ? 'Buy' : 'Sell'}
                </span>
            ),
        },
        {
            name: "Lot",
            selector: (row: TradeData) => row.lot,
            sortable: true,
            cell: (row: TradeData) => <span className="text-xs text-gray-900 dark:text-gray-100">{row.lot}</span>,
        },
        {
            name: "Qty",
            selector: (row: TradeData) => row.qty,
            sortable: true,
            cell: (row: TradeData) => <span className="text-xs text-gray-900 dark:text-gray-100">{row.qty}</span>,
        },
        {
            name: "Order Price",
            selector: (row: TradeData) => row.orderPrice,
            sortable: true,
            cell: (row: TradeData) => <span className="text-xs text-gray-900 dark:text-gray-100">{row.orderPrice}</span>,
        },
        {
            name: "Net Price",
            selector: (row: TradeData) => row.netPrice,
            sortable: true,
            cell: (row: TradeData) => <span className="text-xs text-gray-900 dark:text-gray-100">{row.netPrice}</span>,
        },
        {
            name: "LTP",
            selector: (row: TradeData) => row.ltp,
            sortable: true,
            cell: (row: TradeData) => <span className="text-xs text-gray-900 dark:text-gray-100">{row.ltp}</span>,
        },
        {
            name: "$RATE",
            selector: (row: TradeData) => row.rate,
            sortable: true,
            cell: (row: TradeData) => <span className="text-xs text-gray-900 dark:text-gray-100">{row.rate}</span>,
        },
        {
            name: "Type",
            selector: (row: TradeData) => row.type,
            sortable: true,
            cell: (row: TradeData) => <span className="text-xs text-gray-900 dark:text-gray-100">{row.type}</span>,
        },
        {
            name: "O.Time",
            selector: (row: TradeData) => row.orderTime,
            sortable: true,
            cell: (row: TradeData) => <span className="text-xs text-gray-900 dark:text-gray-100">{row.orderTime}</span>,
        },
        {
            name: "Execute",
            selector: (row: TradeData) => row.execute,
            sortable: true,
            cell: (row: TradeData) => <span className="text-xs text-gray-900 dark:text-gray-100">{row.execute}</span>,
        },
        {
            name: "TID.N",
            selector: (row: TradeData) => row.tidn,
            sortable: true,
            cell: (row: TradeData) => <span className="text-xs text-gray-900 dark:text-gray-100">{row.tidn}</span>,
        },
        {
            name: "Added By",
            selector: (row: TradeData) => row.addedBy,
            sortable: true,
            cell: (row: TradeData) => <span className="text-xs text-gray-900 dark:text-gray-100">{row.addedBy}</span>,
        },
        {
            name: "IP",
            selector: (row: TradeData) => row.ip,
            sortable: true,
            cell: (row: TradeData) => <span className="text-xs text-gray-900 dark:text-gray-100">{row.ip}</span>,
        },
        {
            name: "MODE",
            selector: (row: TradeData) => row.mode,
            sortable: true,
            cell: (row: TradeData) => <span className="text-xs text-gray-900 dark:text-gray-100">{row.mode}</span>,
        },
    ];

    return (
     <>   
        <div className="bg-gray-50 dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] min-h-screen p-4">
            <div className=" w-full">
                <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mb-4">
                    <div className="flex flex-col gap-4">

                        {/* First Card - Filter Section */}
                        <div className="bg-white  dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] rounded-lg p-4 shadow-lg border border-gray-200 dark:border-[#2d2d2d] ">
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                                <div className="lg:ml-4">
                                    <label className="text-sm font-semibold block text-gray-700 dark:text-gray-300 mb-2">Mode</label>
                                    <div className="flex gap-4">
                                        {['NORMAL', 'PRO'].map((type) => (
                                            <label key={type} className="flex flex-col items-center gap-2 text-sm dark:text-white text-black">
                                                <div className="flex gap-2 ">
                                                    <div >

                                                        <input
                                                            type="radio"
                                                            name="brokerage"
                                                            checked={brokerage === type}
                                                            onChange={() => setBrokerage(type as 'NORMAL' | 'PRO')}
                                                        />

                                                    </div>

                                                    <div>
                                                        {type}
                                                    </div>
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                  <div className="relative w-full">
                                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">Start Date</label>
                                    <div className="relative">
                                        <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                            <input
                                                type="datetime-local"
                                                ref={startDateInputRef}
                                                value={startDate}
                                                onChange={(e) => setStartDate(e.target.value)}
                                                 onClick={() => {
                                                const dateInput = startDateInputRef.current;
                                                if (dateInput) {
                                                    dateInput.showPicker();
                                                }
                                            }}
                                                className="block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-3 pl-3 pr-1 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1  appearance-none [&::-webkit-calendar-picker-indicator]:opacity-0  shadow-[_3px_3px_2px_1px_gray]"
                                            />
                                        </div>
                                        <div
                                            className="absolute inset-y-0 right-1 flex items-center cursor-pointer  "
                                            onClick={() => {
                                                const dateInput = startDateInputRef.current;
                                                if (dateInput) {
                                                    dateInput.showPicker();
                                                }
                                            }}
                                        >
                                            <Calendar className="w-4 h-4 text-gray-500 " />
                                        </div>
                                        {/* <div
                                            className="absolute inset-y-0 right-3 flex items-center cursor-pointer"
                                            onClick={() => setShowStartTime((prev) => !prev)}
                                        >
                                            <Clock className="w-4 h-4 text-gray-400" />
                                        </div> */}
                                    </div>
                                    {/* {showStartTime && (
                                        <TimePicker
                                            value={startTime}
                                            onChange={setStartTime}
                                            onClose={() => setShowStartTime(false)}
                                        />
                                    )} */}
                                </div>

                                <div className="relative w-full">
                                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">End Date</label>
                                    <div className="relative">
                                        <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]  shadow-[_3px_3px_2px_1px_gray]">
                                            <input
                                                type="datetime-local"
                                                ref={endDateInputRef}
                                                value={endDate}
                                                onChange={(e) => setEndDate(e.target.value)}
                                                 onClick={() => {
                                                const dateInput = endDateInputRef.current;
                                                if (dateInput) {
                                                    dateInput.showPicker();
                                                }
                                            }}
                                                className="block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-3 pl-3 pr-1 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1  appearance-none [&::-webkit-calendar-picker-indicator]:opacity-0"
                                            />
                                        </div>
                                        <div
                                            className="absolute inset-y-0 right-1 flex items-center cursor-pointer"
                                            onClick={() => {
                                                const dateInput = endDateInputRef.current;
                                                if (dateInput) {
                                                    dateInput.showPicker();
                                                }
                                            }}
                                        >
                                            <Calendar className="w-4 h-4 text-gray-500" />
                                        </div>
                                        {/* <div
                                            className="absolute inset-y-0 right-3 flex items-center cursor-pointer"
                                            onClick={() => setShowEndTime(prev => !prev)}
                                        >
                                            <Clock className="w-4 h-4 text-gray-400" />
                                        </div> */}
                                    </div>
                                    {/* {showEndTime && (
                                        <TimePicker
                                            value={endTime}
                                            onChange={setEndTime}
                                            onClose={() => setShowEndTime(false)}
                                        />
                                    )} */}
                                </div>
                                <div>
                                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">Market</label>
                                    <div className="relative">
                                        <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                            <select
                                                value={selectedMarket}
                                                onChange={(e) => setSelectedMarket(e.target.value)}
                                                className="block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-3 pl-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1  shadow-[_3px_3px_2px_1px_gray] "
                                            >
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="">Select</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="NSE">NSE</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="MCX">MCX</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="NOPT">NOPT</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Ncds">NCDS</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">Script</label>
                                    <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                        <input
                                            type="text"
                                            placeholder="Select Script"
                                            value={selectedScript}
                                            onChange={(e) => setSelectedScript(e.target.value)}
                                            className="block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-3 pl-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1  shadow-[_3px_3px_2px_1px_gray]"
                                        />
                                    </div>
                                </div>
                                    <div>
                                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">Strike</label>
                                    <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                        <input
                                            type="text"
                                            placeholder="Select Strike"
                                            value={selectedStrike}
                                            onChange={(e) => setSelectedStrike(e.target.value)}
                                            className="block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-3 pl-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1  shadow-[_3px_3px_2px_1px_gray]"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">Client</label>
                                    <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                        <input
                                            type="text"
                                            placeholder="Select client"
                                            value={selectedClient}
                                            onChange={(e) => setSelectedClient(e.target.value)}
                                            className="block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-3 pl-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1  shadow-[_3px_3px_2px_1px_gray] "
                                        />
                                    </div>
                                </div>
                                 <div>
                                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2"> BUY/SELL</label>
                                    <div className="relative">
                                        <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                            <select
                                                value={selectedBuySellType}
                                                onChange={(e) => setSelectedBuySellType(e.target.value)}
                                                className="block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-3 px-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1  shadow-[_3px_3px_2px_1px_gray]"
                                            >
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="">BYU</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Market">SELL</option>
                                                {/* <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Market">M</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Market">L</option> */}

                                            </select>
                                        </div>
                                    </div>
                                </div>
                                      <div>
                                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">Order Type</label>
                                    <div className="relative">
                                        <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                            <select
                                                value={selectedOrderType}
                                                onChange={(e) => setSelectedOrderType(e.target.value)}
                                                className="block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-3 px-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1  shadow-[_3px_3px_2px_1px_gray]"
                                            >
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="">Select Type</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Market">MARKET</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Limit">ALL LIMIT</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Limit">CLOSE POSITION M</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Limit">CLOSE POSITION L</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Limit">LIMIT</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Limit">STOPLOSS</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Limit">EXIT M2M</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Limit">EXIT ALL</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Limit">INTRADAY AUTO SQ</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Limit">FUTURE AUTO CLOSE</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Limit">BF</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Limit">CF</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Limit">BF & CF</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Limit">ROLLOVER</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Limit">ROLLOVER ALL</option>

                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">Brocker</label>
                                    <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                        <input
                                            type="text"
                                            placeholder="Select Broker"
                                            value={selectedBroker}
                                            onChange={(e) => setSelectedBroker(e.target.value)}
                                            className="block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-3 pl-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1  shadow-[_3px_3px_2px_1px_gray]"
                                        />
                                    </div>
                                </div>
                                
                                    <div>
                                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">Master Type</label>
                                    <div className="relative">
                                        <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                            <select
                                                value={selectedMaster}
                                                onChange={(e) => setSelectedMaster(e.target.value)}
                                                className="block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-3 px-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1  shadow-[_3px_3px_2px_1px_gray]"
                                            >
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="">Select </option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Market">Subadmin</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Limit">SuperMaster</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Limit">Master</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Limit">Dealer</option>
                                                <option className="bg-white dark:bg-[#2d2d2d] text-black dark:text-white" value="Limit">Operator</option>
                                               

                                            </select>
                                        </div>
                                    </div>
                                </div>                    
                                                    

                              
                               

                              
                            </div>
                            <div className="flex flex-wrap justify-end gap-2 mt-6">
                                <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b]">
                                    <Search className="w-4 h-4" />
                                    Search
                                </button>

                                <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b]">
                                    <XCircle className="w-4 h-4" />
                                    Clear
                                </button>

                                <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium border rounded-md bg-white dark:bg-transparent hover:bg-blue-600 hover:text-white focus:outline-none focus:ring-2 border-blue-600 dark:border-white">

                                    <Download className="w-4 h-4 text-black dark:text-white" />
                                    <span className="dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b]">
                                        Export
                                    </span>
                                </button>


                            </div>
                        </div>
                    </div>
                </div>
                {/* Second Card - Data Table (Execute Trades) */}
                <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] lg:mb-4">
                    <div className="grid grid-cols-12 gap-4 md:gap-6 ">
                        <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] rounded-lg shadow-md border border-gray-200 dark:border-[#2d2d2d] col-span-12 space-y-6 ">
                            {/* Header Section */}
                            <div>
                                <div className="flex gap-2 flex-wrap justify-between items-center p-4 border-b border-gray-200 dark:border-[#2d2d2d]">
                                    <div className="flex items-center justify-between gap-8">
                                        <h3 className="font-medium text-gray-900 dark:text-gray-100 lg:text-xl">Execute Trades</h3>
                                        <div className="flex flex-wrap gap-3 lg:gap-4 text-xs text-gray-500 dark:text-[#aabbbf] lg:text-lg ">
                                            
                                               <div className="border border-gray-300 dark:border-[#2d2d2d] rounded-full px-3 py-2 shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_1px_2px_9px_1px_#ffff] text-center">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">Total trade: 876 
                                                    </p>
                                                </div>
                                                   <div className="border border-gray-300 dark:border-[#2d2d2d] rounded-full px-3 py-2 shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_1px_2px_9px_1px_#ffff] text-center">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">Trade Place: 876 
                                                    </p>
                                                </div>
                                               
                                                   <div className="border border-gray-300 dark:border-[#2d2d2d] rounded-full px-3 py-2 shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_1px_2px_9px_1px_#ffff] text-center">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">Execute Trade: 150
                                                    </p>
                                                </div>
                                                 <div  onClick={() => setShowModal(true)} className="border border-gray-300 dark:border-[#2d2d2d] rounded-full px-3 py-2 shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_1px_2px_9px_1px_#ffff] text-center">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400"> Delete Trade: 0
                                                    </p>
                                                </div>
                                                  <div  onClick={() => setShowModal(true)} className="border border-gray-300 dark:border-[#2d2d2d] rounded-full px-3 py-2 shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_1px_2px_9px_1px_#ffff] text-center">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400"> Limit: 0
                                                    </p>
                                                </div>
                                                  <div  onClick={() => setShowModal(true)} className="border border-gray-300 dark:border-[#2d2d2d] rounded-full px-3 py-2 shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_1px_2px_9px_1px_#ffff] text-center">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400"> Exicute Limit: 0
                                                    </p>
                                                </div>
                                                  <div  onClick={() => setShowModal(true)} className="border border-gray-300 dark:border-[#2d2d2d] rounded-full px-3 py-2 shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_1px_2px_9px_1px_#ffff] text-center">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400"> Delete Limit: 0
                                                    </p>
                                                </div>

                                           
                                            
                                            {showModal && <DeleteTradeModal onClose={() => setShowModal(false)} />}
                                        </div>
                                    </div>

                                    {/* Search */}
                                    <div className="relative w-full max-w-sm sm:max-w-xs lg:w-50">
                                        <input
                                            type="text"
                                            placeholder="Search here..."
                                            value={searchText}
                                            onChange={handleSearch}
                                            className="w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md pl-10 pr-4 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 "
                                        />
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Search className="h-5 w-5 text-gray-400" />
                                        </div>
                                    </div>
                                </div>

                                {/* DataTable with colored rows based on action type */}
                                <div className="w-full overflow-x-auto">
                                    <div className="min-w-[1000px]">
                                        <DataTable
                                            columns={columns}
                                            data={paginatedData}
                                            customStyles={customStyles}
                                            conditionalRowStyles={getConditionalRowStyles()}
                                            className="dark:text-gray-100"
                                            highlightOnHover
                                            striped
                                            responsive={false}
                                            pagination={false}
                                            onSort={handleSort}
                                            sortServer={false}
                                        />
                                    </div>
                                </div>

                                {/* Footer Section with Pagination */}
                                <div className="p-4 border-t border-gray-200 dark:border-[#2d2d2d]">
                                    <div className="flex flex-wrap gap-4 items-center justify-between">
                                        {/* Show Entries Dropdown */}
                                        <div className="flex items-center">
                                            <span className="text-sm text-gray-600 dark:text-gray-400 mr-2">Show Entries</span>
                                            <div className="relative">
                                                <select
                                                    className="bg-white dark:bg-[#1c1c1c] border border-gray-300 dark:border-[#2d2d2d] rounded-md pl-3 pr-8 py-1 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1  appearance-none"
                                                    value={rowsPerPage}
                                                    onChange={(e) => {
                                                        setRowsPerPage(Number(e.target.value));
                                                        setCurrentPage(1);
                                                    }}
                                                >
                                                    <option className="text-black dark:text-white" value={10}>10</option>
                                                    <option className="text-black dark:text-white" value={25}>25</option>
                                                    <option className="text-black dark:text-white" value={50}>50</option>
                                                </select>
                                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                                                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Number Pagination Buttons */}
                                        <div className="flex space-x-1 justify-center">
                                            {[...Array(totalPages)].map((_, i) => {
                                                const page = i + 1;
                                                return (
                                                    <button
                                                        key={page}
                                                        className={`px-3 py-1 border ${currentPage === page
                                                            ? 'bg-blue-500 text-white border-blue-500 dark:bg-[#000] dark:border-[#ababab]'
                                                            : 'border-gray-300 dark:border-[#2d2d2d] bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] text-gray-700 dark:text-gray-300'
                                                            } rounded`}
                                                        onClick={() => setCurrentPage(page)}
                                                    >
                                                        {page}
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        {/* Arrow Pagination Controls */}
                                        <div className="flex items-center gap-4">
                                            <div className="flex space-x-1">
                                                <button
                                                    className="p-1 border border-gray-300 dark:border-[#2d2d2d] bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] rounded-md text-gray-400"
                                                    onClick={() => setCurrentPage(1)}
                                                    disabled={currentPage === 1}
                                                >
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className="h-5 w-5"
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        stroke="currentColor"
                                                    >
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                                                    </svg>
                                                </button>
                                                <button
                                                    className="p-1 border border-gray-300 dark:border-[#2d2d2d] bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] rounded-md text-gray-400"
                                                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                                    disabled={currentPage === 1}
                                                >
                                                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                                    </svg>
                                                </button>
                                                <button
                                                    className="p-1 border border-gray-300 dark:border-[#2d2d2d] bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] rounded-md text-gray-400"
                                                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                                    disabled={currentPage === totalPages}
                                                >
                                                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                    </svg>
                                                </button>
                                                <button
                                                    className="p-1 border border-gray-300 dark:border-[#2d2d2d] bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] rounded-md text-gray-400"
                                                    onClick={() => setCurrentPage(totalPages)}
                                                    disabled={currentPage === totalPages}
                                                >
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className="h-5 w-5"
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        stroke="currentColor"
                                                    >
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
                    <div className="grid grid-cols-12 gap-4 md:gap-6 ">
                        <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] rounded-lg shadow-md border border-gray-200 dark:border-[#2d2d2d]  col-span-12 space-y-6">
                            {/* Header Section */}
                            <div className="flex gap-2 flex-wrap justify-between items-center p-4 border-b border-gray-200 dark:border-[#2d2d2d]">
                                <div className="flex items-center justify-between gap-8">
                                    <h3 className="font-medium text-gray-900 dark:text-gray-100 lg:text-xl">Pending Trades</h3>
                                     <div className="flex flex-wrap gap-3 lg:gap-4 text-xs text-gray-500 dark:text-[#aabbbf] lg:text-lg ">
                                            
                                               <div className="border border-gray-300 dark:border-[#2d2d2d] rounded-full px-3 py-2 shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_1px_2px_9px_1px_#ffff] text-center">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">Total trade: 876 
                                                    </p>
                                                </div>
                                                   <div className="border border-gray-300 dark:border-[#2d2d2d] rounded-full px-3 py-2 shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_1px_2px_9px_1px_#ffff] text-center">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">Trade Place: 876 
                                                    </p>
                                                </div>
                                               
                                                   <div className="border border-gray-300 dark:border-[#2d2d2d] rounded-full px-3 py-2 shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_1px_2px_9px_1px_#ffff] text-center">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">Execute Trade: 150
                                                    </p>
                                                </div>
                                                 <div  onClick={() => setShowModal(true)} className="border border-gray-300 dark:border-[#2d2d2d] rounded-full px-3 py-2 shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_1px_2px_9px_1px_#ffff] text-center">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400"> Delete Trade: 0
                                                    </p>
                                                </div>
                                                  <div  onClick={() => setShowModal(true)} className="border border-gray-300 dark:border-[#2d2d2d] rounded-full px-3 py-2 shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_1px_2px_9px_1px_#ffff] text-center">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400"> Limit: 0
                                                    </p>
                                                </div>
                                                  <div  onClick={() => setShowModal(true)} className="border border-gray-300 dark:border-[#2d2d2d] rounded-full px-3 py-2 shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_1px_2px_9px_1px_#ffff] text-center">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400"> Exicute Limit: 0
                                                    </p>
                                                </div>
                                                  <div  onClick={() => setShowModal(true)} className="border border-gray-300 dark:border-[#2d2d2d] rounded-full px-3 py-2 shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_1px_2px_9px_1px_#ffff] text-center">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400"> Delete Limit: 0
                                                    </p>
                                                </div>

                                           
                                            
                                            {showModal && <DeleteTradeModal onClose={() => setShowModal(false)} />}
                                        </div>
                                </div>

                                {/* Search */}
                                <div className="relative w-full max-w-sm sm:max-w-xs lg:w-50">
                                    <input
                                        type="text"
                                        placeholder="Search here..."
                                        value={searchText}
                                        onChange={handleSearch}
                                        className="w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md pl-10 pr-4 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 "
                                    />
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Search className="h-5 w-5 text-gray-400" />
                                    </div>
                                </div>
                            </div>

                            {/* DataTable with colored rows based on action type */}
                            <div className="w-full overflow-x-auto">
                                <div className="min-w-[1000px]">
                                    <DataTable
                                        columns={columns}
                                        data={paginatedData}
                                        customStyles={customStyles}
                                        conditionalRowStyles={getConditionalRowStyles()}
                                        className="dark:text-gray-100"
                                        highlightOnHover
                                        striped
                                        responsive={false}
                                        pagination={false}
                                        onSort={handleSort}
                                        sortServer={false}
                                    />
                                </div>
                            </div>

                            {/* Footer Section with Pagination */}
                            <div className="p-4 border-t border-gray-200 dark:border-[#2d2d2d]">
                                <div className="flex flex-wrap gap-4 items-center justify-between">
                                    {/* Show Entries Dropdown */}
                                    <div className="flex items-center">
                                        <span className="text-sm text-gray-600 dark:text-gray-400 mr-2">Show Entries</span>
                                        <div className="relative">
                                            <select
                                                className="bg-white dark:bg-[#1c1c1c] border border-gray-300 dark:border-[#2d2d2d] rounded-md pl-3 pr-8 py-1 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1  appearance-none"
                                                value={rowsPerPage}
                                                onChange={(e) => {
                                                    setRowsPerPage(Number(e.target.value));
                                                    setCurrentPage(1);
                                                }}
                                            >
                                                <option className="text-black dark:text-white" value={10}>10</option>
                                                <option className="text-black dark:text-white" value={25}>25</option>
                                                <option className="text-black dark:text-white" value={50}>50</option>
                                            </select>
                                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Number Pagination Buttons */}
                                    <div className="flex space-x-1 justify-center">
                                        {[...Array(totalPages)].map((_, i) => {
                                            const page = i + 1;
                                            return (
                                                <button
                                                    key={page}
                                                    className={`px-3 py-1 border ${currentPage === page
                                                        ? 'bg-blue-500 text-white border-blue-500 dark:bg-[#000] dark:border-[#ababab]'
                                                        : 'border-gray-300 dark:border-[#2d2d2d] bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] text-gray-700 dark:text-gray-300'
                                                        } rounded`}
                                                    onClick={() => setCurrentPage(page)}
                                                >
                                                    {page}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    {/* Arrow Pagination Controls */}
                                    <div className="flex items-center gap-4">
                                        <div className="flex space-x-1">
                                            <button
                                                className="p-1 border border-gray-300 dark:border-[#2d2d2d] bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] rounded-md text-gray-400"
                                                onClick={() => setCurrentPage(1)}
                                                disabled={currentPage === 1}
                                            >
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="h-5 w-5"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                                                </svg>
                                            </button>
                                            <button
                                                className="p-1 border border-gray-300 dark:border-[#2d2d2d] bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] rounded-md text-gray-400"
                                                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                                disabled={currentPage === 1}
                                            >
                                                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                                </svg>
                                            </button>
                                            <button
                                                className="p-1 border border-gray-300 dark:border-[#2d2d2d] bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] rounded-md text-gray-400"
                                                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                                disabled={currentPage === totalPages}
                                            >
                                                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                </svg>
                                            </button>
                                            <button
                                                className="p-1 border border-gray-300 dark:border-[#2d2d2d] bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] rounded-md text-gray-400"
                                                onClick={() => setCurrentPage(totalPages)}
                                                disabled={currentPage === totalPages}
                                            >
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="h-5 w-5"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>    
    );
};

export default Trades;