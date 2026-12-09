import React, { useRef, useState, useMemo } from "react";

import {
    XMarkIcon,
    ArrowPathIcon,
    CalendarIcon,
    ArrowsUpDownIcon
} from "@heroicons/react/24/solid";
import ExitConfirmationModal from '../../modals/ExitConfirmationModal';
import RolloverConfirmationModal from '../../modals/RolloverConfirmationModal';
import { Calendar, } from "lucide-react";
// import TimePicker from "react-time-picker";
// import DataTable, { TableColumn } from "react-data-table-component";
// import { ThemeProvider } from "../../context/ThemeContext";

interface PositionDataType {
    id: number;
    segment: string;
    client: string;
    symbol: string;
    tbuyQ: string;
    buyAP: string;
    tSellQ: string;
    sellAP: string;
    netQ: string;
    bea: string;
    cr: string;
    price: string;
    mtm: string;
    close: string;
}

// Mock ThemeContext for demo
const mockThemeContext = {
    theme: 'light'
};
type TradeRow = {
    id: number;
    segment: string;
    client: string;
    symbol: string;
    buyQty: number;
    sellQty: number;
    sellavg: number;
    buyAvgPrice: number;
    netQty: number;
    bea: number;
    cr: number;
    convrate: number;
    mtm: number;
};

const initialData: TradeRow[] = [
    { id: 1, segment: "NSE", client: "BS1 - KS1 250", symbol: "NTPC 26JUN2025", buyQty: 1500, sellQty: 1200, sellavg: 0, buyAvgPrice: 332.10, netQty: 1500, bea: 332.10, cr: 334.75, convrate: 0, mtm: 3975.00 },
    { id: 2, segment: "NSE", client: "BS1 - KS1 250", symbol: "PFC 26JUN2025", buyQty: 700, sellQty: 1200, sellavg: 0, buyAvgPrice: 406.55, netQty: 700, bea: 406.55, cr: 407.70, convrate: 0, mtm: 805.00 },
    { id: 3, segment: "NSE", client: "BS1 - KS1 250", symbol: "TATAMOTORS 26JUN2025", buyQty: 1000, sellQty: 1200, sellavg: 0, buyAvgPrice: 712.90, netQty: 1000, bea: 712.90, cr: 686.95, convrate: 0, mtm: -25950.00 },
    { id: 4, segment: "NSE", client: "BS1 - KS1 250", symbol: "TATAPOWER 26JUN2025", buyQty: 500, sellQty: 1200, sellavg: 0, buyAvgPrice: 395.25, netQty: 500, bea: 395.25, cr: 398.40, convrate: 0, mtm: 1575.00 },
    { id: 5, segment: "NSE", client: "DKB3 - BHADRESH 100", symbol: "BAJAJFINSV 26JUN2025", buyQty: 125, sellQty: 1200, sellavg: 0, buyAvgPrice: 2012.10, netQty: 125, bea: 2012.10, cr: 2034.70, convrate: 0, mtm: 2825.00 },
    { id: 6, segment: "NSE", client: "DKB3 - BHADRESH 100", symbol: "CONCOR 26JUN2025", buyQty: 1000, sellQty: 1200, sellavg: 0, buyAvgPrice: 761.50, netQty: 1000, bea: 761.50, cr: 766.00, convrate: 0, mtm: 4500.00 },
    { id: 7, segment: "NSE", client: "DKB3 - BHADRESH 100", symbol: "GODREJPROP 26JUN2025", buyQty: 150, sellQty: 1200, sellavg: 0, buyAvgPrice: 2409.50, netQty: 150, bea: 2409.50, cr: 2444.10, convrate: 0, mtm: 5175.00 },
    { id: 8, segment: "NSE", client: "DKB3 - BHADRESH 100", symbol: "IRCTC 26JUN2025", buyQty: 500, sellQty: 1200, sellavg: 0, buyAvgPrice: 771.10, netQty: 500, bea: 771.10, cr: 772.20, convrate: 0, mtm: 550.00 },
    { id: 9, segment: "NSE", client: "DKB8 - PARASBHAI 100", symbol: "BAJAJ-AUTO 26JUN2025", buyQty: 10, sellQty: 1200, sellavg: 0, buyAvgPrice: 8471.00, netQty: 10, bea: 8471.00, cr: 8555.00, convrate: 0, mtm: 840.00 },
    { id: 10, segment: "NSE", client: "DKB8 - PARASBHAI 100", symbol: "CONCOR 26JUN2025", buyQty: 1000, sellQty: 1200, sellavg: 0, buyAvgPrice: 761.50, netQty: 1000, bea: 761.50, cr: 766.00, convrate: 0, mtm: 4500.00 },
    { id: 11, segment: "NSE", client: "DKB8 - PARASBHAI 100", symbol: "TORNTPHARM 26JUN2025", buyQty: 250, sellQty: 1200, sellavg: 0, buyAvgPrice: 3255.90, netQty: 250, bea: 3255.90, cr: 3281.30, convrate: 0, mtm: 6350.00 },
];

const PositionReport = () => {
    // Use mock theme context for demo
    const { theme } = mockThemeContext;
    const [selectedMarket, setSelectedMarket] = useState<string>("");
    const [selectedScript, setSelectedScript] = useState<string>("");
    const [selectedMaster, setSelectedMaster] = useState<string>("");
    const [selectedClient, setSelectedClient] = useState<string>("");
    const [selectedMode, setSelectedMode] = useState<string>("");
    const [selectedBUySell, setSelectedBuySell] = useState<string>("");
    const [selectedBroker, setSelectedBroker] = useState<string>("");

    const [searchText,] = useState<string>('');
    // New state to track selected rows
    const [selectedRows, setSelectedRows] = useState<number[]>([]);
    const [selectAll, setSelectAll] = useState<boolean>(false);
    const [showModal, setShowModal] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const startDateInputRef = useRef<HTMLInputElement>(null);
    const endDateInputRef = useRef<HTMLInputElement>(null);
    const [startDate, setStartDate] = useState('2025-03-05');
    const [endDate, setEndDate] = useState('2025-03-07');
    // const [showStartTime, setShowStartTime] = useState(false);
    // const [showEndTime, setShowEndTime] = useState(false);
    // const [startTime, setStartTime] = useState('');
    // const [endTime, setEndTime] = useState('');

    // Sample position data with unique IDs
    const [positionData, setPositionData] = useState<PositionDataType[]>([
        { id: 1, segment: "MCX", client: "AKH008-PARTH", symbol: "CRUDEOIL 19MAR2025", tbuyQ: "0", buyAP: "145(56)", tSellQ: "145(56)", sellAP: "219.56", netQ: "0(0)", bea: "145(56)", cr: "145(56)", price: "0", mtm: "219.5650", close: "" },
        { id: 2, segment: "MCX", client: "AKH008-PARTH", symbol: "NATURALGAS 26MAR2025", tbuyQ: "0", buyAP: "145(56)", tSellQ: "100(0)", sellAP: "219.56", netQ: "0(0)", bea: "145(56)", cr: "145(56)", price: "0", mtm: "219.5650", close: "" },
        { id: 3, segment: "NSE", client: "AKH008-PARTH", symbol: "BANKBARODA 27MAR20225", tbuyQ: "0", buyAP: "0", tSellQ: "120", sellAP: "219.56", netQ: "-20", bea: "0", cr: "0", price: "0", mtm: "219.5650", close: "" },
        { id: 4, segment: "NSE", client: "AKH008-PARTH", symbol: "BANKBARODA 27MAR20235", tbuyQ: "0", buyAP: "50", tSellQ: "20", sellAP: "219.56", netQ: "-70", bea: "50", cr: "50", price: "0", mtm: "219.5650", close: "" },
        { id: 5, segment: "NSE", client: "AKH008-PARTH", symbol: "NATURALGAS 26MAR2025", tbuyQ: "0", buyAP: "50", tSellQ: "5", sellAP: "219.56", netQ: "-85", bea: "50", cr: "50", price: "0", mtm: "219.5650", close: "" },
        { id: 6, segment: "NSE", client: "AKH008-PARTH", symbol: "NATURALGAS 26MAR2025", tbuyQ: "0", buyAP: "0", tSellQ: "50", sellAP: "219.56", netQ: "-50", bea: "0", cr: "0", price: "0", mtm: "219.5650", close: "" },
        { id: 7, segment: "NSE", client: "AKH008-PARTH", symbol: "NATURALGAS 26MAR2025", tbuyQ: "0", buyAP: "50", tSellQ: "10", sellAP: "219.56", netQ: "0", bea: "50", cr: "50", price: "0", mtm: "219.5650", close: "" },
        { id: 8, segment: "NSE", client: "AKH008-PARTH", symbol: "CRUDEOIL 19MAR2025", tbuyQ: "0", buyAP: "50", tSellQ: "120", sellAP: "219.56", netQ: "-25", bea: "50", cr: "50", price: "0", mtm: "219.5650", close: "" },
        { id: 9, segment: "NSE", client: "AKH008-PARTH", symbol: "CRUDEOIL 19MAR2025", tbuyQ: "0", buyAP: "0", tSellQ: "20", sellAP: "219.56", netQ: "-25", bea: "0", cr: "0", price: "0", mtm: "219.5650", close: "" },
        { id: 10, segment: "NSE", client: "AKH008-PARTH", symbol: "CRUDEOIL 19MAR2025", tbuyQ: "0", buyAP: "50", tSellQ: "140", sellAP: "219.56", netQ: "-25", bea: "50", cr: "50", price: "0", mtm: "219.5650", close: "" },
        { id: 11, segment: "NSE", client: "AKH008-PARTH", symbol: "CRUDEOIL 19MAR2025", tbuyQ: "0", buyAP: "50", tSellQ: "140", sellAP: "219.56", netQ: "-25", bea: "50", cr: "50", price: "0", mtm: "219.5650", close: "" },
        { id: 12, segment: "NSE", client: "AKH008-PARTH", symbol: "CRUDEOIL 19MAR2025", tbuyQ: "0", buyAP: "50", tSellQ: "140", sellAP: "219.56", netQ: "-25", bea: "50", cr: "50", price: "0", mtm: "219.5650", close: "" },
        { id: 13, segment: "NSE", client: "AKH008-PARTH", symbol: "CRUDEOIL 19MAR2025", tbuyQ: "0", buyAP: "50", tSellQ: "140", sellAP: "219.56", netQ: "-25", bea: "50", cr: "50", price: "0", mtm: "219.5650", close: "" },
        { id: 14, segment: "NSE", client: "AKH008-PARTH", symbol: "CRUDEOIL 19MAR2025", tbuyQ: "0", buyAP: "50", tSellQ: "140", sellAP: "219.56", netQ: "-25", bea: "50", cr: "50", price: "0", mtm: "219.5650", close: "" },
        { id: 15, segment: "NSE", client: "AKH008-PARTH", symbol: "CRUDEOIL 19MAR2025", tbuyQ: "0", buyAP: "50", tSellQ: "140", sellAP: "219.56", netQ: "-25", bea: "50", cr: "50", price: "0", mtm: "219.5650", close: "" },
    ]);

    const parseMainNumber = (val: string) => {
        const match = val.match(/-?\d+(\.\d+)?/);
        return match ? parseFloat(match[0]) : 0;
    };

    const calcTotals = (data: PositionDataType[]) => {
        return data.reduce(
            (acc, item) => ({
                tbuyQ: acc.tbuyQ + parseMainNumber(item.tbuyQ),
                buyAP: acc.buyAP + parseMainNumber(item.buyAP),
                tSellQ: acc.tSellQ + parseMainNumber(item.tSellQ),
                sellAP: acc.sellAP + parseMainNumber(item.sellAP),
                netQ: acc.netQ + parseMainNumber(item.netQ),
                bea: acc.bea + parseMainNumber(item.bea),
                cr: acc.cr + parseMainNumber(item.cr),
                price: acc.price + parseMainNumber(item.price),
                mtm: acc.mtm + parseMainNumber(item.mtm),
            }),
            {
                tbuyQ: 0,
                buyAP: 0,
                tSellQ: 0.0,
                sellAP: 0.00,
                netQ: 0,
                bea: 0,
                cr: 0,
                price: 0,
                mtm: 0,
            }
        );
    };

    const mcxData = positionData.filter((d) => d.segment === "MCX");
    const nseData = positionData.filter((d) => d.segment === "NSE");
    const mcxTotals = useMemo(() => calcTotals(mcxData), [mcxData]);
    const nseTotals = useMemo(() => calcTotals(nseData), [nseData]);
    const handleExit = () => {
        console.log('Exited position!');
        setShowModal(false);
    };
    const handleConfirm = () => {
        console.log('Rollover confirmed!');
        setIsOpen(false);
    }

    // Function to handle "select all" checkbox
    const handleSelectAll = () => {
        const newSelectAll = !selectAll;
          console.log("New selectAll value:", newSelectAll);
        setSelectAll(newSelectAll);

        if (newSelectAll) {
            // If selecting all, add all filtered row IDs to selectedRows
            const allIds = filteredData.map(row => row.id);
            setSelectedRows(allIds);
        } else {
            // If deselecting all, clear the selectedRows array
            setSelectedRows([]);
        }
    };
    

    // Function to handle individual row selection
    const handleSelectRow = (id: number) => {
        setSelectedRows(prevSelectedRows => {
            // Check if the row is already selected
            if (prevSelectedRows.includes(id)) {
                // If selected, remove it
                const newSelectedRows = prevSelectedRows.filter(rowId => rowId !== id);

                // Update selectAll state based on whether all rows are still selected
                if (newSelectedRows.length === 0 || newSelectedRows.length < filteredData.length) {
                    setSelectAll(false);
                }

                return newSelectedRows;
            } else {

                const newSelectedRows = [...prevSelectedRows, id];
                if (newSelectedRows.length === filteredData.length) {
                    setSelectAll(true);
                }

                return newSelectedRows;
            }
        });
    };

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

    // Function to remove a row
    const handleRemoveRow = (id: number) => {
        setPositionData(positionData.filter(row => row.id !== id));
        // Also remove from selectedRows if it was selected
        if (selectedRows.includes(id)) {
            setSelectedRows(selectedRows.filter(rowId => rowId !== id));
        }
    };

    const filteredData = positionData.filter((item) =>
        Object.values(item).some((val) =>
            String(val).toLowerCase().includes(searchText)
        )
    );

    const markets = ["NSE", "MCX", "NOPT"];
    const scripts = ["RELIANCE", "TCS", "INFY", "HDFC", "ICICI"];
    const masters = ["Master 1", "Master 2", "Master 3"];
    const client = ["client 1", "client 2", "client 3"];
    const mode = ["mode 1", "mode 2", "mode 3"];
    const buysell = ["buy", "sell",];

    const broker = ["broker 1", "broker 2", "broker 3"];

    const inputRef = useRef<HTMLInputElement>(null);

    const openDatePicker = () => {
        inputRef.current?.showPicker?.(); // modern browsers
        inputRef.current?.focus();        // fallback
    };
    const [filterType, setFilterType] = useState<"all" | "outstanding">("all");
    const [viewType, setViewType] = useState<"clientWise" | "scriptWise">("clientWise");
    const [rows, setRows] = useState<TradeRow[]>(initialData);//setRows
    const [, setSelected] = useState<number[]>([]);//selected

    // const toggleSelect = (id: number) => {
    //     setSelected(prev =>
    //         prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    //     );
    // };

    const handleClosed = (id: number) => {
        setRows(prev => prev.filter(r => r.id !== id));
        setSelected(prev => prev.filter(i => i !== id));
    };

    const groupByClient = (): Record<string, TradeRow[]> => {
        const grouped: Record<string, TradeRow[]> = {};
        rows.forEach(row => {
            const { client } = row;
            if (!grouped[client]) grouped[client] = [];
            grouped[client].push(row);
        });
        console.log("Grouped Data:", grouped);
        return grouped;
    };

    const renderSubtotal = (group: TradeRow[]) => {
        const totalBuy = group.reduce((sum, r) => sum + r.buyQty, 0);
        const totalNet = group.reduce((sum, r) => sum + r.netQty, 0);
        const totalMtm = group.reduce((sum, r) => sum + r.mtm, 0);
        return (
            <tr className="bg-gray-100 dark:bg-[#2d2d2d] font-bold">
                <td colSpan={4} className="p-2 text-right">Subtotal</td>
                <td className="p-2 text-right">{totalBuy}</td>
                <td className="p-2"></td>
                <td className="p-2"></td>
                <td className="p-2"></td>
                <td className="p-2 text-right">{totalNet}</td>
                <td className="p-2"></td>
                <td className="p-2"></td>
                <td className="p-2"></td>
                <td className="p-2 text-right">{totalMtm.toFixed(2)}</td>
                <td className="p-2"></td>
            </tr>
        );
    };
    // const [checkedRows, setCheckedRows] = useState<number[]>([]);
    // const group1 = rows.slice(0, 4);
    // const group2 = rows.slice(4, 8);
    // const group3 = rows.slice(8, 11);
    const handleCheck = (id: number) => {
        // setCheckedRows(prev =>
        //     prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
        // );
          setSelectedRows(prevSelectedRows => {
      // Check if the row is already selected
      if (prevSelectedRows.includes(id)) {
        // If selected, remove it
        const newSelectedRows = prevSelectedRows.filter(rowId => rowId !== id);

        // Update selectAll state based on whether all rows are still selected
        if (newSelectedRows.length === 0 || newSelectedRows.length < filteredData.length) {
          setSelectAll(false);
        }

        return newSelectedRows;
      } else {

        const newSelectedRows = [...prevSelectedRows, id];
        if (newSelectedRows.length === filteredData.length) {
          setSelectAll(true);
        }

        return newSelectedRows;
      }
    });
    };
    const [selectede, setSelectede] = useState<boolean[]>(Array(initialData.length).fill(false));
    const [selectAlle, setSelectAlle] = useState(false);

    const toggleAll = () => {
        const value = !selectAlle;
        setSelectAlle(value);
        setSelectede(Array(initialData.length).fill(value));
    };


    const handleClose = (id: number) => {
        setPositionData(prev => prev.filter(item => item.id !== id));
    };
    const toggleRow = (index: number) => {
        const updated = [...selectede];
        updated[index] = !updated[index];
        setSelectede(updated);
        setSelectAlle(updated.every((v) => v));
    };

    // Simplified DataTable replacement since we don't have react-data-table-component
    const SimpleDataTable = ({ columns, }: any) => {//data 
        return (
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-[#2d2d2d] rounded-lg border border-gray-200 dark:border-[#2d2d2d] dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] text-black dark:text-white">
                    <thead className="bg-white rounded-lg shadow-md border border-gray-200 dark:border-[#2d2d2d] dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)]">
                        <tr>
                            {columns.map((column: any, index: number) => (
                                <th
                                    key={index}
                                    className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider border-r border-gray-200 dark:border-[#2d2d2d]"
                                >
                                    {typeof column.name === 'string' ? column.name : column.name}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)]  divide-y divide-gray-200 dark:divide-[#2d2d2d]">
                        {mcxData.map((d) => (
                            <tr key={d.id}>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">
                                    <input
                                        type="checkbox"
                                        checked={selectedRows.includes(d.id)}
                                        onChange={() => handleCheck(d.id)}
                                    />
                                </td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.segment}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.client}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.symbol}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.tbuyQ}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.buyAP}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.tSellQ}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.sellAP}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.netQ}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.bea}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.cr}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.price}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.mtm}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">
                                    <button
                                        onClick={() => handleClose(d.id)}
                                        className="text-red-500 font-bold"
                                    >
                                        ✖
                                    </button>
                                    {/* <button
                      className="text-xs bg-red-500 text-white px-1 rounded"
                      onClick={() => handleClose(d.id)}
                    >
                      
                    </button> */}
                                </td>
                            </tr>
                        ))}
                        <tr className="bg-blue-100 dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] font-bold">
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2" colSpan={1}></td>
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2" colSpan={3}>MCX Total</td>
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{mcxTotals.tbuyQ}</td>
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{mcxTotals.buyAP.toFixed(2)}</td>
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{mcxTotals.tSellQ}</td>
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{mcxTotals.sellAP.toFixed(2)}</td>
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{mcxTotals.netQ}</td>
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{mcxTotals.bea}</td>
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{mcxTotals.cr}</td>
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{mcxTotals.price}</td>
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{mcxTotals.mtm.toFixed(2)}</td>
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2"></td>
                        </tr>

                        {nseData.map((d) => (
                            <tr key={d.id}>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">
                                    <input
                                        type="checkbox"
                                        checked={selectedRows.includes(d.id)}
                                        onChange={() => handleCheck(d.id)}
                                    />
                                </td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.segment}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.client}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.symbol}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.tbuyQ}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.buyAP}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.tSellQ}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.sellAP}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.netQ}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.bea}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.cr}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.price}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{d.mtm}</td>
                                <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">
                                    <button
                                        onClick={() => handleClose(d.id)}
                                        className="text-red-500 font-bold"
                                    >
                                        ✖
                                    </button>
                                </td>
                            </tr>
                        ))}
                        <tr className="bg-green-100 dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] font-bold">
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2" colSpan={0}></td>
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2" colSpan={3}>NSE Total</td>
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{nseTotals.tbuyQ}</td>
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{nseTotals.buyAP.toFixed(2)}</td>
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{nseTotals.tSellQ}</td>
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{nseTotals.sellAP.toFixed(2)}</td>
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{nseTotals.netQ}</td>
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{nseTotals.bea}</td>
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{nseTotals.cr}</td>
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{nseTotals.price}</td>
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2">{nseTotals.mtm.toFixed(2)}</td>
                            <td className="border border-gray-200 dark:border-[#2d2d2d] px-2"></td>
                        </tr>
                        {/* {data.map((row: any, _rowIndex: number) => (
                            <tr key={row.id} className="hover:bg-gray-50 dark:hover:bg-[#1c1c1c]">
                                {columns.map((column: any, colIndex: number) => (
                                    <td
                                        key={colIndex}
                                        className="px-4 py-2 whitespace-nowrap text-sm text-center border-r border-gray-200 dark:border-[#2d2d2d]"
                                    >
                                        {column.cell ? column.cell(row) : row[column.selector(row)]}
                                    </td>
                                ))}
                            </tr>
                        ))} */}
                    </tbody>
                </table>
            </div>
        );
    };

    const columns = [
        {
            name: (
                <input
                    type="checkbox"
                    className="h-3 w-3 text-blue-600 rounded border-gray-300 dark:border-[#2d2d2d] bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))]"
                    checked={selectAll}
                    onChange={handleSelectAll}
                />
            ),
            cell: (row: PositionDataType) => (
                <input
                    type="checkbox"
                    className="h-4 w-4 text-blue-600 rounded border-gray-300 dark:border-[#2d2d2d] bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))]"
                    checked={selectedRows.includes(row.id)}
                    onChange={() => handleSelectRow(row.id)}
                />
            ),
            selector: (row: PositionDataType) => row.id,
        },
        {
            name: (
                <div className="flex items-center justify-center">
                    Segment
                    <ArrowsUpDownIcon className="h-4 w-4 ml-1" />
                </div>
            ),
            selector: (row: PositionDataType) => row.segment,
            cell: (row: PositionDataType) => <span className="text-sm text-gray-900 dark:text-gray-100">{row.segment}</span>
        },
        {
            name: (
                <div className="flex items-center justify-center">
                    Client
                    <ArrowsUpDownIcon className="h-4 w-4 ml-1" />
                </div>
            ),
            selector: (row: PositionDataType) => row.client,
            cell: (row: PositionDataType) => <span className="text-sm text-gray-900 dark:text-gray-100">{row.client}</span>
        },
        {
            name: (
                <div className="flex items-center justify-center">
                    Symbol
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                    </svg>
                </div>
            ),
            selector: (row: PositionDataType) => row.symbol,
            cell: (row: PositionDataType) => <span className="text-sm text-gray-900 dark:text-gray-100">{row.symbol}</span>
        },
        {
            name: (
                <div className="flex items-center justify-center">
                    T.BUY.Q
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                    </svg>
                </div>
            ),
            selector: (row: PositionDataType) => row.tbuyQ,
            cell: (row: PositionDataType) => <span className="text-sm text-gray-900 dark:text-gray-100">{row.tbuyQ}</span>
        },
        {
            name: (
                <div className="flex items-center justify-center">
                    Buy A.P.
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                    </svg>
                </div>
            ),
            selector: (row: PositionDataType) => row.buyAP,
            cell: (row: PositionDataType) => <span className="text-sm text-gray-900 dark:text-gray-100">{row.buyAP}</span>
        },
        {
            name: (
                <div className="flex items-center justify-center">
                    T Sell Q.
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                    </svg>
                </div>
            ),
            selector: (row: PositionDataType) => row.tSellQ,
            cell: (row: PositionDataType) => <span className="text-sm text-gray-900 dark:text-gray-100">{row.tSellQ}</span>
        },
        {
            name: (
                <div className="flex items-center justify-center">
                    Sell A.P.
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                    </svg>
                </div>
            ),
            selector: (row: PositionDataType) => row.sellAP,
            cell: (row: PositionDataType) => <span className="text-sm text-gray-900 dark:text-gray-100">{row.sellAP}</span>
        },
        {
            name: (
                <div className="flex items-center justify-center">
                    Net Q.
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                    </svg>
                </div>
            ),
            selector: (row: PositionDataType) => row.netQ,
            cell: (row: PositionDataType) => <span className="text-sm text-gray-900 dark:text-gray-100">{row.netQ}</span>
        },
        {
            name: (
                <div className="flex items-center justify-center">
                    B.E.A.
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                    </svg>
                </div>
            ),
            selector: (row: PositionDataType) => row.bea,
            cell: (row: PositionDataType) => <span className="text-sm text-gray-900 dark:text-gray-100">{row.bea}</span>
        },
        {
            name: (
                <div className="flex items-center justify-center">
                    C.R.
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                    </svg>
                </div>
            ),
            selector: (row: PositionDataType) => row.cr,
            cell: (row: PositionDataType) => <span className="text-sm text-gray-900 dark:text-gray-100">{row.cr}</span>
        },
        {
            name: (
                <div className="flex items-center justify-center">
                    $.price
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                    </svg>
                </div>
            ),
            selector: (row: PositionDataType) => row.price,
            cell: (row: PositionDataType) => <span className="text-sm text-gray-900 dark:text-gray-100">{row.price}</span>
        },
        {
            name: (
                <div className="flex items-center justify-center">
                    MTM
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                    </svg>
                </div>
            ),
            selector: (row: PositionDataType) => row.mtm,
            cell: (row: PositionDataType) => <span className="text-sm text-gray-900 dark:text-gray-100">{row.mtm}</span>
        },
        {
            name: "Close",
            cell: (row: PositionDataType) => (
                <button
                    className="text-red-600 dark:text-red-400 hover:text-red-400 dark:hover:text-red-300 flex justify-center items-center w-full"
                    onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveRow(row.id);
                    }}
                >
                    <XMarkIcon className="h-5 w-5" />
                </button>
            ),
            selector: (row: PositionDataType) => row.id,
        }
    ];

    const customStyles = {
        headRow: {
            style: {
                backgroundColor: `${theme === 'dark' ? 'rgb(0, 0, 0)' : '#fff'}`,
                color: `${theme === 'dark' ? 'white' : '#000'}`,
                fontSize: '0.875rem',
                fontWeight: '600',
                borderBottom: `${theme === 'dark' ? '1px solid #2d2d2d' : '1px solid rgba(177, 180, 185, 0.86)'}`,
            },
        },
        headCells: {
            style: {
                justifyContent: 'center',
                textAlign: 'center' as const,
                padding: '12px 16px',
                color: `${theme === 'dark' ? 'white' : '#000'}`,
                width: '130px',
            },
        },
        rows: {
            style: {
                fontSize: '0.875rem',
                color: `${theme === 'dark' ? 'white' : '#000'}`,
                backgroundColor: `${theme === 'dark' ? 'rgba(2, 5, 10, 0.79)' : '#fff'}`,
                borderBottom: `${theme === 'dark' ? '1px solid #2d2d2d' : '1px solid rgba(177, 180, 185, 0.86)'}`,
                '&:nth-of-type(even)': {
                    backgroundColor: `${theme === 'dark' ? 'rgba(0, 0, 0, 0.64)' : '#fff'}`,
                },
            },
            highlightOnHoverStyle: {
                backgroundColor: `${theme === 'dark' ? 'rgb(1, 15, 40)' : '#ffffff'}`,
                cursor: 'pointer',
                borderBottom: `${theme === 'dark' ? '1px solid #2d2d2d' : '1px solid rgba(177, 180, 185, 0.86)'}`,
            },
        },
        cells: {
            style: {
                justifyContent: 'center',
                padding: '5px 8px',
                color: `${theme === 'dark' ? 'white' : '#000'}`,
                borderRight: `${theme === 'dark' ? '1px solid #2a2a2a' : '1px solid rgba(177, 180, 185, 0.86)'}`,
            },
        },
    };

    return (
        <>
            <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] min-h-screen p-4">
                <div className="container-full w-full">
                    <div className="flex flex-col gap-4">
                        {/* First Card - Filter Section */}
                        <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mb-4">
                            <div className="bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] rounded-lg shadow-md  border border-gray-200 dark:border-[#2d2d2d]">
                                {/* Filter tabs at the top */}
                                <div className="flex flex-wrap gap-2 items-center border-b border-gray-200 dark:border-[#2d2d2d] pb-2 mt-2 ml-2">
                                    <div className="flex space-x-2">
                                        <label className={`rounded-md px-3 py-1 cursor-pointer ${filterType === "all"
                                            ? "bg-blue-500 text-white dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b]"
                                            : "text-black dark:text-gray-300"
                                            }`}>
                                            <input
                                                type="radio"
                                                name="filterType"
                                                value="all"
                                                checked={filterType === "all"}
                                                onChange={() => setFilterType("all")}
                                                className="mr-2"
                                            />
                                            All
                                        </label>
                                        <label className={`rounded-md px-3 py-1 cursor-pointer ${filterType === "outstanding"
                                            ? "bg-blue-500 text-white dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b]"
                                            : "text-black dark:text-gray-300"
                                            }`}>
                                            <input
                                                type="radio"
                                                name="filterType"
                                                value="outstanding"
                                                checked={filterType === "outstanding"}
                                                onChange={() => setFilterType("outstanding")}
                                                className="mr-2"
                                            />
                                            Outstanding (1452)
                                        </label>
                                    </div>

                                    <div className="flex space-x-2 ml-4">
                                        <label className={`rounded-md px-3 py-1 cursor-pointer ${viewType === "clientWise"
                                            ? "bg-blue-500 text-white dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b]"
                                            : "text-black dark:text-gray-300"
                                            }`}>
                                            <input
                                                type="radio"
                                                name="viewType"
                                                value="clientWise"
                                                checked={viewType === "clientWise"}
                                                onChange={() => setViewType("clientWise")}
                                                className="mr-2"
                                            />
                                            Client Wise
                                        </label>
                                        <label className={`rounded-md px-3 py-1 cursor-pointer ${viewType === "scriptWise"
                                            ? "bg-blue-500 text-white dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b]"
                                            : "text-black dark:text-gray-300"
                                            }`}>
                                            <input
                                                type="radio"
                                                name="viewType"
                                                value="scriptWise"
                                                checked={viewType === "scriptWise"}
                                                onChange={() => setViewType("scriptWise")}
                                                className="mr-2"
                                            />
                                            Script Wise
                                        </label>
                                    </div>
                                </div>

                                <div className="p-4 dark:border border-[#2d2d2d]">
                                    <div className="flex flex-wrap gap-2 flex-row space-x-6 sm:items-center sm:justify-center">
                                        {/* Left section: Filters + MTM Cards */}
                                        <div className="flex flex-col space-y-4 flex-1">
                                            {/* Filters row */}
                                            <div className="flex flex-wrap gap-4 items-center justify-center lg:items-start lg:justify-start">
                                                <div className="w-40">
                                                    <label className="block text-sm font-medium text-[#2d2d2d] dark:text-gray-300 mb-1">Mode</label>
                                                    <div className="relative">
                                                        <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                                            <select
                                                                value={selectedMode}
                                                                onChange={(e) => setSelectedMode(e.target.value)}
                                                                className=" block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2.5 px-3 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:shadow-[_3px_3px_2px_1px_gray] shadow-[_4px_4px_3px_2px_#feebc8]"
                                                            >
                                                                <option value="">Mode</option>
                                                                {mode.map((script) => (
                                                                    <option className="text-black" key={script} value={script}>{script}</option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                    </div>
                                                </div>
                                                {/* Filter - Market */}
                                                <div className="w-40">
                                                    <label className="block text-sm font-medium text-[#2d2d2d] dark:text-gray-300 mb-1">Market</label>
                                                    <div className="relative">
                                                        <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                                            <select
                                                                value={selectedMarket}
                                                                onChange={(e) => setSelectedMarket(e.target.value)}
                                                                className="block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2.5 pl-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:shadow-[_3px_3px_2px_1px_gray] shadow-[_4px_4px_3px_2px_#feebc8]"
                                                            >
                                                                <option value="">Select</option>
                                                                {markets.map((market) => (
                                                                    <option className="text-black" key={market} value={market}>{market}</option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Filter - Script Name */}
                                                <div className="w-40">
                                                    <label className="block text-sm font-medium text-[#2d2d2d] dark:text-gray-300 mb-1">Script Name</label>
                                                    <div className="relative">
                                                        <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                                            <select
                                                                value={selectedScript}
                                                                onChange={(e) => setSelectedScript(e.target.value)}
                                                                className="block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2.5 px-3 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:shadow-[_3px_3px_2px_1px_gray] shadow-[_4px_4px_3px_2px_#feebc8]"
                                                            >
                                                                <option value="">Script Name</option>
                                                                {scripts.map((script) => (
                                                                    <option className="text-black" key={script} value={script}>{script}</option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="w-40">
                                                    <label className="block text-sm font-medium text-[#2d2d2d] dark:text-gray-300 mb-1">Buy/Sell</label>
                                                    <div className="relative">
                                                        <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                                            <select
                                                                value={selectedBUySell}
                                                                onChange={(e) => setSelectedBuySell(e.target.value)}
                                                                className="block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2.5 px-3 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:shadow-[_3px_3px_2px_1px_gray] shadow-[_4px_4px_3px_2px_#feebc8]"
                                                            >
                                                                <option value="">Buy/Sell</option>
                                                                {buysell.map((script) => (
                                                                    <option className="text-black" key={script} value={script}>{script}</option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Filter - Client */}
                                                <div className="w-40">
                                                    <label className="block text-sm font-medium text-[#2d2d2d] dark:text-gray-300 mb-1">Client</label>
                                                    <div className="relative">
                                                        <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                                            <select
                                                                value={selectedClient}
                                                                onChange={(e) => setSelectedClient(e.target.value)}
                                                                className="block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2.5 px-3 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:shadow-[_3px_3px_2px_1px_gray] shadow-[_4px_4px_3px_2px_#feebc8]"
                                                            >
                                                                <option value="">Select Client</option>
                                                                {client.map((client) => (
                                                                    <option className="text-black" key={client} value={client}>{client}</option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Filter - Broker */}
                                                <div className="w-40">
                                                    <label className="block text-sm font-medium text-[#2d2d2d] dark:text-gray-300 mb-1">Broker</label>
                                                    <div className="relative">
                                                        <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                                            <select
                                                                value={selectedBroker}
                                                                onChange={(e) => setSelectedBroker(e.target.value)}
                                                                className="block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2.5 px-3 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:shadow-[_3px_3px_2px_1px_gray] shadow-[_4px_4px_3px_2px_#feebc8]"
                                                            >
                                                                <option value="">Select broker</option>
                                                                {broker.map((broker) => (
                                                                    <option className="text-black" key={broker} value={broker}>{broker}</option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Filter - Master */}
                                                <div className="w-40">
                                                    <label className="block text-sm font-medium text-[#2d2d2d] dark:text-gray-300 mb-1">Master</label>
                                                    <div className="relative">
                                                        <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                                            <select
                                                                value={selectedMaster}
                                                                onChange={(e) => setSelectedMaster(e.target.value)}
                                                                className="block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2.5 px-3 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:shadow-[_3px_3px_2px_1px_gray] shadow-[_4px_4px_3px_2px_#feebc8]"
                                                            >
                                                                <option value="">Select master</option>
                                                                {masters.map((master) => (
                                                                    <option className="text-black" key={master} value={master}>{master}</option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Filter - Expiry Date */}
                                                <div className="w-40">
                                                    <label className="block text-sm font-medium text-[#2d2d2d] dark:text-gray-300 mb-1">Expiry Date</label>
                                                    <div className="relative">
                                                        <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                                            <input
                                                                type="date"
                                                                ref={inputRef}
                                                                placeholder="dd-mm-yyyy"
                                                                onClick={openDatePicker}
                                                                className="custom-date-input block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2 pl-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:shadow-[_3px_3px_2px_1px_gray] shadow-[_4px_4px_3px_2px_#feebc8]"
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
                                                <div className="relative w-45">
                                                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-1">Start Date</label>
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
                                                                className="block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2 px-3  text-base  text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1  appearance-none [&::-webkit-calendar-picker-indicator]:opacity-0 dark:shadow-[_3px_3px_2px_1px_gray] shadow-[_4px_4px_3px_2px_#feebc8]"
                                                            />
                                                        </div>
                                                        <div
                                                            className="absolute inset-y-0 right-3 flex items-center cursor-pointer  "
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

                                                <div className="relative w-45">
                                                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-1">End Date</label>
                                                    <div className="relative">
                                                        <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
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
                                                                className="block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2 pl-3 pr-3 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1  appearance-none [&::-webkit-calendar-picker-indicator]:opacity-0 dark:shadow-[_3px_3px_2px_1px_gray] shadow-[_4px_4px_3px_2px_#feebc8]"
                                                            />
                                                        </div>
                                                        <div
                                                            className="absolute inset-y-0 right-3 flex items-center cursor-pointer"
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

                                            </div>

                                            {/* MTM Cards */}
                                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 flex-wrap gap-4 mt-2 ">
                                                <div className="border border-gray-300 dark:border-[#2d2d2d] rounded-full px-2 py-3 shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_1px_2px_9px_1px_#ffff] text-center">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">Total MTM: <span className="text-green-600 dark:text-green-400 font-medium">16,88,2451.00

                                                    </span>
                                                    </p>
                                                </div>
                                                <div className="border border-gray-300 dark:border-[#2d2d2d] rounded-full px-2 py-3 shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_1px_2px_9px_1px_#ffff] text-center">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">Realized MTM: <span className="text-blue-600 dark:text-blue-400 font-medium">8,45,123.50</span></p>
                                                </div>
                                                <div className="border border-gray-300 dark:border-[#2d2d2d] rounded-full px-2 py-3 shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_1px_2px_9px_1px_#ffff] text-center">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">Unrealized MTM: <span className="text-orange-600 dark:text-orange-400 font-medium">8,43,327.50</span></p>
                                                </div>
                                                <div className="border border-gray-300 dark:border-[#2d2d2d] rounded-full px-2 py-3  shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_1px_2px_9px_1px_#ffff] text-center ">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">Net P&L: <span className="text-purple-600 dark:text-purple-400 font-medium">2,15,789.25</span></p>
                                                </div>
                                            </div>
                                            {showModal && (
                                                <ExitConfirmationModal
                                                    onClose={() => setShowModal(false)}
                                                    onConfirm={handleExit}
                                                />
                                            )}

                                            {isOpen && (
                                                <RolloverConfirmationModal
                                                    onClose={() => setIsOpen(false)}
                                                    onConfirm={handleConfirm}
                                                />
                                            )}

                                        </div>

                                        {/* Right section: Action buttons */}
                                        <div className="flex flex-col space-y-2 justify-start">
                                            <button className="bg-blue-800 px-8 py-2 rounded-md hover:bg-blue-800 border border-[white] dark:border-[#444444] focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b] text-[#fff] ">Search</button>
                                            <div className="flex space-x-2">
                                                <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                                    <button className="flex items-center bg-blue-400 text-light px-3 py-1 rounded-md border border-[#2d2d2d] text-sm cursor-pointer dark:bg-[linear-gradient(to_bottom_right,_#8B7BC9,_#BF4B4B,#EDBFAD)]   dark:text-[#fff]"><XMarkIcon className="h-4 w-4 mr-1 text-light"
                                                        onClick={() => {
                                                            // alert("Button clicked!");
                                                            // console.log("sdfghjkl");

                                                            setShowModal(true);
                                                        }}
                                                    /> Exit Position</button>
                                                </div>
                                                <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                                    <button className="flex items-center bg-red-400 text-light px-3 py-1 rounded-md border border-[#2d2d2d] text-sm cursor-pointer dark:bg-[linear-gradient(to_bottom_right,_#8B7BC9,_#BF4B4B,#EDBFAD)]  dark:text-[#fff]"><ArrowPathIcon className="h-4 w-4 mr-1 text-light"
                                                        onClick={() => setIsOpen(true)}
                                                    /> Roll Over</button>
                                                </div>
                                            </div>
                                            <div className="flex space-x-2">
                                                <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                                    <button className="flex items-center bg-blue-400 text-light px-3 py-1 rounded-md border border-[#2d2d2d] dark:border-[#444444] text-sm cursor-pointer dark:bg-[linear-gradient(to_bottom_right,_#8B7BC9,_#BF4B4B,#EDBFAD)]   dark:text-[#fff]"><XMarkIcon className="h-4 w-4 mr-1 text-light" /> Clear</button>
                                                </div>
                                                <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                                    <button className="flex items-center bg-red-400 text-light px-3 py-1 rounded-md border border-[#2d2d2d] dark:border-[#444444] text-sm cursor-pointer dark:bg-[linear-gradient(to_bottom_right,_#8B7BC9,_#BF4B4B,#EDBFAD)] dark:text-[#fff]"><XMarkIcon className="h-4 w-4 mr-1 text-light" /> Exit M2M</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Second Card - Data Table */}
                        {viewType === "scriptWise" && (

                            <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
                                <div className="bg-white rounded-lg shadow-md border border-gray-200 dark:border-[#2d2d2d] dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] grid grid-cols-12 gap-4 md:gap-6">
                                    {/* Table Header with Actions */}
                                    {/* <div className="flex flex-wrap items-center justify-between p-4 border-b border-gray-200  dark: border-#2d2d2d dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)]">
                            <div className="flex items-center space-x-4">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)]">
                                    Position Data ({filteredData.length} records)
                                </h3>
                                {selectedRows.length > 0 && (
                                    <span className="text-sm text-blue-600 dark:text-blue-400">
                                        {selectedRows.length} selected
                                    </span>
                                )}
                            </div>

                            <div className="flex items-center space-x-2 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)]">
                                {selectedRows.length > 0 && (
                                    <button
                                        onClick={() => {
                                            const selectedItems = positionData.filter(item => selectedRows.includes(item.id));
                                            console.log('Selected items:', selectedItems);
                                            alert(`${selectedRows.length} items selected for bulk action`);
                                        }}
                                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200"
                                    >
                                        Bulk Close ({selectedRows.length})
                                    </button>
                                )}
                                <button className="bg-gray-100 dark:bg-[#2d2d2d] hover:bg-gray-200 dark:hover:bg-gray-600 text-[#2d2d2d] dark:text-gray-300 px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200">
                                    Filter
                                </button>
                                <button className="bg-gray-100 dark:bg-[#2d2d2d] hover:bg-gray-200 dark:hover:bg-gray-600 text-[#2d2d2d] dark:text-gray-300 px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200">
                                    Sort
                                </button>
                            </div>
                        </div> */}

                                    {/* Data Table */}
                                    <div className="p-4 col-span-12 space-y-6">
                                        <SimpleDataTable
                                            columns={columns}
                                            data={filteredData}
                                            customStyles={customStyles}
                                        />
                                        {showModal && (
                                            <ExitConfirmationModal
                                                onClose={() => setShowModal(false)}
                                                onConfirm={handleExit}
                                            />
                                        )}

                                        {isOpen && (
                                            <RolloverConfirmationModal
                                                onClose={() => setIsOpen(false)}
                                                onConfirm={handleConfirm}
                                            />
                                        )}
                                    </div>

                                    {/* Table Footer with Pagination Info */}
                                    {/* <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 dark:border-[#2d2d2d] dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)]">
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                                Showing {filteredData.length} of {positionData.length} entries
                            </div>
                            <div className="flex items-center space-x-2">
                                <button className="px-3 py-1 text-sm bg-gray-100 dark:bg-[#2d2d2d] text-[#2d2d2d] dark:text-gray-300 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200">
                                    Previous
                                </button>
                                <span className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md dark:bg-[#000] ">1</span>
                                <button className="px-3 py-1 text-sm bg-gray-100 dark:bg-[#2d2d2d] text-[#2d2d2d] dark:text-gray-300 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200">
                                    Next
                                </button>
                            </div>
                        </div> */}
                                </div>
                            </div>
                        )}
                        {/* {viewType !== "clientWise" && (
                          <div className="p-4">
            <table className="w-full border text-xs">
        <thead className="bg-gray-100">
          <tr>
            <th className="border">Seg</th>
            <th className="border">Symbol</th>
            <th className="border">tBuyQ</th>
            <th className="border">buyAP</th>
            <th className="border">tSellQ</th>
            <th className="border">sellAP</th>
            <th className="border">netQ</th>
            <th className="border">bea</th>
            <th className="border">cr</th>
            <th className="border">price</th>
            <th className="border">mtm</th>
          </tr>
        </thead>
        <tbody>
          {mcxData.map((d) => (
            <tr key={d.id}>
              <td className="border">{d.segment}</td>
              <td className="border">{d.symbol}</td>
              <td className="border">{d.tbuyQ}</td>
              <td className="border">{d.buyAP}</td>
              <td className="border">{d.tSellQ}</td>
              <td className="border">{d.sellAP}</td>
              <td className="border">{d.netQ}</td>
              <td className="border">{d.bea}</td>
              <td className="border">{d.cr}</td>
              <td className="border">{d.price}</td>
              <td className="border">{d.mtm}</td>
            </tr>
          ))}
          <tr className="bg-blue-100 font-bold">
            <td className="border" colSpan={2}>MCX Total</td>
            <td className="border">{mcxTotals.tbuyQ}</td>
            <td className="border">{mcxTotals.buyAP}</td>
            <td className="border">{mcxTotals.tSellQ}</td>
            <td className="border">{mcxTotals.sellAP}</td>
            <td className="border">{mcxTotals.netQ}</td>
            <td className="border">{mcxTotals.bea}</td>
            <td className="border">{mcxTotals.cr}</td>
            <td className="border">{mcxTotals.price}</td>
            <td className="border">{mcxTotals.mtm}</td>
          </tr>
          {nseData.map((d) => (
            <tr key={d.id}>
              <td className="border">{d.segment}</td>
              <td className="border">{d.symbol}</td>
              <td className="border">{d.tbuyQ}</td>
              <td className="border">{d.buyAP}</td>
              <td className="border">{d.tSellQ}</td>
              <td className="border">{d.sellAP}</td>
              <td className="border">{d.netQ}</td>
              <td className="border">{d.bea}</td>
              <td className="border">{d.cr}</td>
              <td className="border">{d.price}</td>
              <td className="border">{d.mtm}</td>
            </tr>
          ))}
          <tr className="bg-green-100 font-bold">
            <td className="border" colSpan={2}>NSE Total</td>
            <td className="border">{nseTotals.tbuyQ}</td>
            <td className="border">{nseTotals.buyAP}</td>
            <td className="border">{nseTotals.tSellQ}</td>
            <td className="border">{nseTotals.sellAP}</td>
            <td className="border">{nseTotals.netQ}</td>
            <td className="border">{nseTotals.bea}</td>
            <td className="border">{nseTotals.cr}</td>
            <td className="border">{nseTotals.price}</td>
            <td className="border">{nseTotals.mtm}</td>
          </tr>
        </tbody>
      </table>
    </div>
                        )} */}
                        {viewType === "clientWise" && (
                            <div className="rounded-lg p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
                                <div className="overflow-x-auto bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))]">
                                    <table className="min-w-full border text-black dark:text-white border-gray-300 dark:border-gray-700 text-sm">
                                        <thead className="bg-white rounded-lg shadow-md border border-gray-200 dark:border-[#2d2d2d] dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)]">
                                            <tr>
                                                <th className="p-2">
                                                    <input type="checkbox" checked={selectAlle} onChange={toggleAll} /></th>
                                                <th className="p-2">Segment</th>
                                                <th className="p-2">Client</th>
                                                <th className="p-2">Symbol</th>
                                                <th className="p-2 text-right">Buy Qty</th>
                                                <th className="p-2 text-right">Sell Qty</th>
                                                <th className="p-2 text-right">Sell Avg</th>

                                                <th className="p-2 text-right">Buy Avg</th>
                                                <th className="p-2 text-right">Net Qty</th>
                                                <th className="p-2 text-right">B.E.A</th>
                                                <th className="p-2 text-right">C.R</th>
                                                <th className="p-2 text-right">Conv.Rate</th>
                                                <th className="p-2 text-right">MTM</th>
                                                <th className="p-2">Close</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {Object.entries(groupByClient()).map(([_, group], gi) => (
                                                <React.Fragment key={gi}>
                                                    {(group as TradeRow[]).map((row: TradeRow) => (
                                                        <tr key={row.id} className="border-b border-gray-200 dark:border-gray-700">
                                                            <td className="p-2 text-center">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={selectede[gi]}
                                                                    onChange={() => toggleRow(gi)}
                                                                />
                                                            </td>
                                                            <td className="p-2">{row.segment}</td>
                                                            <td className="p-2">{row.client}</td>
                                                            <td className="p-2">{row.symbol}</td>
                                                            <td className="p-2 text-right">{row.buyQty}</td>
                                                            <td className="p-2 text-right">{row.sellQty}</td>
                                                            <td className="p-2 text-right">{row.sellavg}</td>
                                                            <td className="p-2 text-right">{row.buyAvgPrice.toFixed(2)}</td>
                                                            <td className="p-2 text-right">{row.netQty}</td>
                                                            <td className="p-2 text-right">{row.bea.toFixed(2)}</td>
                                                            <td className="p-2 text-right">{row.cr.toFixed(2)}</td>
                                                            <td className="p-2 text-right">{row.convrate}</td>
                                                            <td className="p-2 text-right">{row.mtm.toFixed(2)}</td>
                                                            <td className="p-2 text-center">
                                                                <button
                                                                    onClick={() => handleClosed(row.id)}
                                                                    className="text-red-500 font-bold"
                                                                >
                                                                    ✖
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                    {renderSubtotal(group as TradeRow[])}
                                                </React.Fragment>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div >
        </>
    );
};

export default PositionReport;