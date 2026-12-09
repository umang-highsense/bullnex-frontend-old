import { useRef, useState } from "react";
import {
  XMarkIcon,
  ArrowPathIcon,
  CalendarIcon,
  ArrowsUpDownIcon
} from "@heroicons/react/24/solid";
import DataTable, { TableColumn } from "react-data-table-component";
import ExitConfirmationModal from './ExitConfirmationModal';
import RolloverConfirmationModal from "./RolloverConfirmationModal";
import { useTheme } from "../context/ThemeContext";


interface PositionDataType {
  id: number;
  segment: string;
  client: string;
  symbol: string;
  buyAP: string;
  tSellQ: string;
  sellAP: string;
  netQ: string;
  bea: string;
  cr: string;
  mtm: string;
  close: string;
}

const PositionReport = () => {
    const { theme } = useTheme();
  const [selectedMarket, setSelectedMarket] = useState<string>("");
  const [selectedScript, setSelectedScript] = useState<string>("");
  const [selectedMaster, setSelectedMaster] = useState<string>("");
  const [filterType, setFilterType] = useState<string>("all");
  const [viewType, setViewType] = useState<string>("clientWise");
  const [searchText,] = useState<string>('');
  // New state to track selected rows
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [selectAll, setSelectAll] = useState<boolean>(false);
  const [showModal, setShowModal] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Sample position data with unique IDs
  const [positionData, setPositionData] = useState<PositionDataType[]>([
    { id: 1, segment: "MCX", client: "AKH008-PARTH", symbol: "CRUDEOIL 19MAR2025", buyAP: "145(56)", tSellQ: "145(56)", sellAP: "219.5650", netQ: "0(0)", bea: "145(56)", cr: "145(56)", mtm: "219.5650", close: "" },
    { id: 2, segment: "MCX", client: "AKH008-PARTH", symbol: "NATURALGAS 26MAR2025", buyAP: "145(56)", tSellQ: "100(0)", sellAP: "219.5650", netQ: "0(0)", bea: "145(56)", cr: "145(56)", mtm: "219.5650", close: "" },
    { id: 3, segment: "NSE", client: "AKH008-PARTH", symbol: "BANKBARODA 27MAR20225", buyAP: "0", tSellQ: "120", sellAP: "219.5650", netQ: "-20", bea: "0", cr: "0", mtm: "219.5650", close: "" },
    { id: 4, segment: "NSE", client: "AKH008-PARTH", symbol: "BANKBARODA 27MAR20235", buyAP: "50", tSellQ: "20", sellAP: "219.5650", netQ: "-70", bea: "50", cr: "50", mtm: "219.5650", close: "" },
    { id: 5, segment: "NSE", client: "AKH008-PARTH", symbol: "NATURALGAS 26MAR2025", buyAP: "50", tSellQ: "5", sellAP: "219.5650", netQ: "-85", bea: "50", cr: "50", mtm: "219.5650", close: "" },
    { id: 6, segment: "NSE", client: "AKH008-PARTH", symbol: "NATURALGAS 26MAR2025", buyAP: "0", tSellQ: "50", sellAP: "219.5650", netQ: "-50", bea: "0", cr: "0", mtm: "219.5650", close: "" },
    { id: 7, segment: "NSE", client: "AKH008-PARTH", symbol: "NATURALGAS 26MAR2025", buyAP: "50", tSellQ: "10", sellAP: "219.5650", netQ: "0", bea: "50", cr: "50", mtm: "219.5650", close: "" },
    { id: 8, segment: "NSE", client: "AKH008-PARTH", symbol: "CRUDEOIL 19MAR2025", buyAP: "50", tSellQ: "120", sellAP: "219.5650", netQ: "-25", bea: "50", cr: "50", mtm: "219.5650", close: "" },
    { id: 9, segment: "NSE", client: "AKH008-PARTH", symbol: "CRUDEOIL 19MAR2025", buyAP: "0", tSellQ: "20", sellAP: "219.5650", netQ: "-25", bea: "0", cr: "0", mtm: "219.5650", close: "" },
    { id: 10, segment: "NSE", client: "AKH008-PARTH", symbol: "CRUDEOIL 19MAR2025", buyAP: "50", tSellQ: "140", sellAP: "219.5650", netQ: "-25", bea: "50", cr: "50", mtm: "219.5650", close: "" },
    { id: 11, segment: "NSE", client: "AKH008-PARTH", symbol: "CRUDEOIL 19MAR2025", buyAP: "50", tSellQ: "140", sellAP: "219.5650", netQ: "-25", bea: "50", cr: "50", mtm: "219.5650", close: "" },
    { id: 12, segment: "NSE", client: "AKH008-PARTH", symbol: "CRUDEOIL 19MAR2025", buyAP: "50", tSellQ: "140", sellAP: "219.5650", netQ: "-25", bea: "50", cr: "50", mtm: "219.5650", close: "" },
    { id: 13, segment: "NSE", client: "AKH008-PARTH", symbol: "CRUDEOIL 19MAR2025", buyAP: "50", tSellQ: "140", sellAP: "219.5650", netQ: "-25", bea: "50", cr: "50", mtm: "219.5650", close: "" },
    { id: 14, segment: "NSE", client: "AKH008-PARTH", symbol: "CRUDEOIL 19MAR2025", buyAP: "50", tSellQ: "140", sellAP: "219.5650", netQ: "-25", bea: "50", cr: "50", mtm: "219.5650", close: "" },
    { id: 15, segment: "NSE", client: "AKH008-PARTH", symbol: "CRUDEOIL 19MAR2025", buyAP: "50", tSellQ: "140", sellAP: "219.5650", netQ: "-25", bea: "50", cr: "50", mtm: "219.5650", close: "" },
  ]);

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
  const inputRef = useRef<HTMLInputElement>(null);

  const openDatePicker = () => {
    inputRef.current?.showPicker?.(); // modern browsers
    inputRef.current?.focus();        // fallback
  };

  const columns: TableColumn<PositionDataType>[] = [
    {
      name: (
        <input
          type="checkbox"
          className="h-4 w-4 text-blue-600 rounded border-gray-700 bg-gray-800"
          checked={selectAll}
          onChange={handleSelectAll}
        />
      ),
      cell: (row) => (
        <input
          type="checkbox"
          className="h-4 w-4 text-blue-600 rounded border-gray-700 bg-gray-800"
          checked={selectedRows.includes(row.id)}
          onChange={() => handleSelectRow(row.id)}
        />
      ),
      width: '60px',
      center: true,
      ignoreRowClick: true,
      selector: row => row.id,
    },
    {
      name: (
        <div className="flex items-center justify-center">
          Segment
          <ArrowsUpDownIcon className="h-4 w-4 ml-1" />
        </div>
      ),
      selector: row => row.segment,
      sortable: true,
      cell: (row) => <span className="text-sm text-light">{row.segment}</span>
    },
    {
      name: (
        <div className="flex items-center justify-center">
          Client
          <ArrowsUpDownIcon className="h-4 w-4 ml-1" />
        </div>
      ),
      selector: row => row.client,
      sortable: true,
      cell: (row) => <span className="text-sm text-light">{row.client}</span>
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
      selector: row => row.symbol,
      sortable: true,
      cell: (row) => <span className="text-sm text-light">{row.symbol}</span>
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
      selector: row => row.buyAP,
      sortable: true,
      cell: (row) => <span className="text-sm text-light">{row.buyAP}</span>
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
      selector: row => row.tSellQ,
      sortable: true,
      cell: (row) => <span className="text-sm text-light">{row.tSellQ}</span>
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
      selector: row => row.sellAP,
      sortable: true,
      cell: (row) => <span className="text-sm text-light">{row.sellAP}</span>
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
      selector: row => row.netQ,
      sortable: true,
      cell: (row) => <span className="text-sm text-light">{row.netQ}</span>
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
      selector: row => row.bea,
      sortable: true,
      cell: (row) => <span className="text-sm text-light">{row.bea}</span>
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
      selector: row => row.cr,
      sortable: true,
      cell: (row) => <span className="text-sm text-light">{row.cr}</span>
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
      selector: row => row.mtm,
      sortable: true,
      cell: (row) => <span className="text-sm text-light">{row.mtm}</span>
    },
    {
      name: "Close",
      button: true,
      ignoreRowClick: true,
      allowOverflow: true,
      sortable: false,
      cell: (row) => (
        <button
          className="text-[#dc2626] hover:text-red-400 flex justify-center items-center w-full"
          onClick={(e) => {
            e.stopPropagation();
            handleRemoveRow(row.id);
          }}
        >
          <XMarkIcon className="h-5 w-5" />
        </button>
      ),
    }
  ];

  // Fix the customStyles object to match the expected TableStyles type
  const customStyles = {
    headRow: {
      style: {
        backgroundColor: `${theme === 'dark' ? 'rgb(0, 0, 0)' : '#fff'}`,
        color: `${theme === 'dark' ? 'white' : '#000'}`,
        fontSize: '0.875rem',
        fontWeight: '600',
        borderBottom: `${theme === 'dark' ? '1px solid #1e293b' : '1px solid rgba(177, 180, 185, 0.86)'}`,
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
        borderBottom: `${theme === 'dark' ? '1px solid #1e293b' : '1px solid rgba(177, 180, 185, 0.86)'}`,
        '&:nth-of-type(even)': {
          backgroundColor: `${theme === 'dark' ? 'rgba(0, 0, 0, 0.64)' : '#fff'}`,
        },
      },
      highlightOnHoverStyle: {
        backgroundColor: `${theme === 'dark' ? 'rgb(1, 15, 40)' : '#ffffff'}`,
        cursor: 'pointer',
        borderBottom: `${theme === 'dark' ? '1px solid #1e293b' : '1px solid rgba(177, 180, 185, 0.86)'}`,
      },
    },
    cells: {
      style: {
        justifyContent: 'center',
        padding: '5px 8px',
        color: `${theme === 'dark' ? 'white' : '#000'}`,
        borderRight: `${theme === 'dark' ? '1px solid #1e293b' : '1px solid rgba(177, 180, 185, 0.86)'}`,
      },
    },
  };

  return (
    <div className="bg-gradient-main min-h-screen p-4">
      <div className="container-full w-full">
        <div className="flex flex-col gap-4">
          {/* First Card - Filter Section */}
          <div className="bg-gradient-component rounded-lg shadow-md mb-4 border-light">
            {/* Filter tabs at the top */}
            <div className="flex flex-wrap gap-2 space-x-4 items-center p-4 border-b border-gray-800">
              {/* Filter Type Radio Group */}
              <div className="flex space-x-4">
                <label className={`rounded-md px-4 py-1 cursor-pointer ${filterType === 'all' ? 'bg-blue bg-white' : 'text-light'}`}>
                  <input
                    type="radio"
                    name="filterType"
                    value="all"
                    checked={filterType === 'all'}
                    onChange={() => setFilterType('all')}
                    className="mr-2"
                  />
                  All
                </label>

                <label className={`rounded-md px-4 py-1 cursor-pointer ${filterType === 'outstanding' ? 'bg-blue bg-white' : 'text-light'}`}>
                  <input
                    type="radio"
                    name="filterType"
                    value="outstanding"
                    checked={filterType === 'outstanding'}
                    onChange={() => setFilterType('outstanding')}
                    className="mr-2"
                  />
                  Outstanding (1452)
                </label>
              </div>

              {/* View Type Radio Group */}
              <div className="flex space-x-4 ml-lg-4">
                <label className={`rounded-md px-4 py-1 cursor-pointer ${viewType === 'clientWise' ? 'bg-blue bg-white' : 'text-light'}`}>
                  <input
                    type="radio"
                    name="viewType"
                    value="clientWise"
                    checked={viewType === 'clientWise'}
                    onChange={() => setViewType('clientWise')}
                    className="mr-2"
                  />
                  Client Wise
                </label>

                <label className={`rounded-md px-4 py-1 cursor-pointer ${viewType === 'scriptWise' ? 'bg-blue bg-white' : 'text-light'}`}>
                  <input
                    type="radio"
                    name="viewType"
                    value="scriptWise"
                    checked={viewType === 'scriptWise'}
                    onChange={() => setViewType('scriptWise')}
                    className="mr-2"
                  />
                  Script Wise
                </label>
              </div>
            </div>
            <div className="p-4">
              <div className="flex flex-wrap gap-2 flex-row space-x-6 sm:items-center sm:justify-center">
                {/* Left section: Filters + MTM Cards */}
                <div className="flex flex-col space-y-4 flex-1">
                  {/* Filters row */}
                  <div className="flex flex-wrap gap-4 items-center justify-center lg:items-start lg:justify-start" >

                    {/* Filter - Market */}
                    <div className="w-40">
                      <label className="block text-sm font-medium text-light mb-1 ">Market</label>
                      <div className="relative">
                        <select
                          value={selectedMarket}
                          onChange={(e) => setSelectedMarket(e.target.value)}
                          className="block w-full bg-box border border-gray-700 rounded-md py-2.5 pl-3 pr-10 text-base text-light focus:outline-none focus:ring-1 focus:ring-blue-500"
                        >
                          <option value="">Select</option>
                          {markets.map((market) => (
                            <option key={market} value={market}>{market}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Filter - Script Name */}
                    <div className="w-40">
                      <label className="block text-sm font-medium text-light mb-1">Script Name</label>
                      <div className="relative">
                        <select
                          value={selectedScript}
                          onChange={(e) => setSelectedScript(e.target.value)}
                          className="block w-full bg-box border border-gray-700 rounded-md py-2.5 px-3 text-base text-light focus:outline-none focus:ring-1 focus:ring-blue-500"
                        >
                          <option value="">Script Name</option>
                          {scripts.map((script) => (
                            <option key={script} value={script}>{script}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Filter - Client */}
                    <div className="w-40">
                      <label className="block text-sm font-medium text-light mb-1">Client</label>
                      <input
                        type="text"
                        placeholder="Search user"
                        className="block w-full bg-box border border-gray-700 rounded-md py-2 px-3 text-base text-light focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>

                    {/* Filter - Broker */}
                    <div className="w-40">
                      <label className="block text-sm font-medium text-light mb-1">Broker</label>
                      <input
                        type="text"
                        placeholder="Search broker"
                        className="block w-full bg-box border border-gray-700 rounded-md py-2 px-3 text-base text-light focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>

                    {/* Filter - Master */}
                    <div className="w-40">
                      <label className="block text-sm font-medium text-light mb-1">Master</label>
                      <div className="relative">
                        <select
                          value={selectedMaster}
                          onChange={(e) => setSelectedMaster(e.target.value)}
                          className="block w-full bg-box border border-gray-700 rounded-md py-2.5 px-3 text-base text-light focus:outline-none focus:ring-1 focus:ring-blue-500"
                        >
                          <option value="">Select master</option>
                          {masters.map((master) => (
                            <option key={master} value={master}>{master}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Filter - Expiry Date */}
                    <div className="w-40">
                      <label className="block text-sm font-medium text-light mb-1">Expiry Date</label>
                      <div className="relative">
                        <input
                          type="date"
                          ref={inputRef}
                          placeholder="dd-mm-yyyy"
                          className="custom-date-input block w-full bg-box border border-gray-700 rounded-md py-2 pl-3 pr-10 text-base text-light focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                        <div
                          onClick={openDatePicker}
                          className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer text-gray-400"
                        >
                          <CalendarIcon className="h-5 w-5" />
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* MTM Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                    <div className="border border-gray-700 rounded-md px-4 py-3 shadow-sm">
                      <p className="text-sm text-gray-500">Total MTM: <span className="text-green-400 font-medium">16,88,2451.00</span></p>
                    </div>
                    <div className=" border border-gray-700 rounded-md px-4 py-3 shadow-sm">
                      <p className="text-sm text-gray-500">Downline MTM: <span className="text-red-400 font-medium">-16,88,2451.00</span></p>
                    </div>
                    <div className=" border border-gray-700 rounded-md px-4 py-3 shadow-sm">
                      <p className="text-sm text-gray-500">Self MTM: <span className="text-red-400 font-medium">-08,88,2451.00</span></p>
                    </div>
                    <div className=" border border-gray-700 rounded-md px-4 py-3 shadow-sm">
                      <p className="text-sm text-gray-500">Upline MTM: <span className="text-red-400 font-medium">-08,88,2451.00</span></p>
                    </div>
                  </div>
                </div>

                {/* Right section: Buttons */}
                <div className="flex flex-col space-y-2 justify-start">
                  <button className="bg-blue bg-white px-8 py-2 rounded-md hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer">
                    Search
                  </button>
                  <div className="flex space-x-2">
                    <button className="btn-dark-bg flex items-center bg-blue-400 text-light px-3 py-1 rounded-md border border-gray-700 text-sm cursor-pointer"
                      onClick={() => setShowModal(true)}
                    >
                      <XMarkIcon className="h-4 w-4 mr-1 text-light" />
                      Exit Position
                    </button>
                    <button className="btn-dark-bg flex items-center bg-red-400 text-light px-3 py-1 rounded-md border border-gray-700 text-sm cursor-pointer"
                      onClick={() => setIsOpen(true)}
                    >
                      <ArrowPathIcon className="h-4 w-4 mr-1 text-light" />
                      Roll Over
                    </button>
                  </div>


                  <div className="flex space-x-2">
                    <button className="btn-dark-bg flex items-center bg-blue-400 text-light px-3 py-1 rounded-md border border-gray-700 text-sm cursor-pointer">
                      <XMarkIcon className="h-4 w-4 mr-1 text-light" />
                      Clear
                    </button>
                    <button className="btn-dark-bg flex items-center bg-red-400 text-light px-3 py-1 rounded-md border border-gray-700 text-sm cursor-pointer">
                      <XMarkIcon className="h-4 w-4 mr-1 text-light" />
                      Exit M2M
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Second Card - Data Table (without header section and pagination) */}
          <div className="bg-gradient-component rounded-lg shadow-md border-light">
            {/* Data Table - Directly showing all records without pagination */}
            <div className="overflow-x-auto">
              <DataTable
                columns={columns}
                data={filteredData}
                customStyles={customStyles}
                className={`dark-theme-table ${theme === 'dark' ? 'custom-dark-table' : ''}`}
                highlightOnHover
                striped
                pagination={false}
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default PositionReport;