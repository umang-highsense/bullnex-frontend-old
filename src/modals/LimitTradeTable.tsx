import React, { useState } from "react";
import DataTable, { TableColumn } from "react-data-table-component";
import { FaSearch } from "react-icons/fa";
import { X } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

interface Props {
  onClose: () => void;
}

type Trade = {
  id: string;
  name: string;
  symbol: string;
  lot: number;
  qty: number;
  orderPrice: number;
  type: string;
  orderTime: string;
  addedBy: string;
  ip: string;
};

const trades: Trade[] = [
  {
    id: "8474435-AKH08",
    name: "8474435-AKH08",
    symbol: "JIOFIN27march2025",
    lot: 0.12,
    qty: 200,
    orderPrice: 219.5,
    type: "Sell Limit",
    orderTime: "06-03-2025 12:36:58",
    addedBy: "Client",
    ip: "160.250.29.94",
  },
  ...Array(3).fill({
    id: "8474435-AKH08",
    name: "8474435-AKH08",
    symbol: "JIOFIN27march2025",
    lot: 0.12,
    qty: 200,
    orderPrice: 219.5,
    type: "Sell Limit",
    orderTime: "06-03-2025 12:36:58",
    addedBy: "Client",
    ip: "160.250.29.94",
  }),
];

const columns: TableColumn<Trade>[] = [
  {
    name: "D",
    cell: () => <span>🖥</span>,
    width: "60px",
  },
  {
    name: "Name",
    selector: (row) => row.name,
    sortable: true,
  },
  {
    name: "Symbol",
    selector: (row) => row.symbol,
    sortable: true,
  },
  {
    name: "Lot",
    selector: (row) => row.lot,
    sortable: true,
  },
  {
    name: "Qty",
    selector: (row) => row.qty,
    sortable: true,
  },
  {
    name: "Order Price",
    selector: (row) => row.orderPrice,
    sortable: true,
  },
  {
    name: "Type",
    selector: (row) => row.type,
  },
  {
    name: "O. Time",
    selector: (row) => row.orderTime,
  },
  {
    name: "Added By",
    selector: (row) => row.addedBy,
  },
  {
    name: "IP",
    selector: (row) => row.ip,
  },
];



const LimitTradeTable: React.FC<Props> = ({ onClose }) => {
  const { theme } = useTheme();

    const isDarkMode: boolean = theme === "dark";
  const [filterText, setFilterText] = useState("");

  const filteredTrades = trades.filter((trade) =>
    trade.name.toLowerCase().includes(filterText.toLowerCase())
  );
   
    const customStyles = {
        table: {
            style: {
                background: isDarkMode
                    ? "#730000"
                    : "#fff",
                border: isDarkMode ? "1px solid #2d2d2d" : "1px solid #e5e7eb",
            },
        },
        rows: {
            style: {
                background: isDarkMode
                    ? "#730000"
                    : "#fff",
                borderBottom: isDarkMode ? "1px solid #2d2d2d" : "1px solid #e5e7eb",
            },
            highlightOnHoverStyle: {
                backgroundColor: isDarkMode ? "#730000" : "rgba(0, 0, 0, 0.08)",
                borderBottomColor: "transparent",
                outline: "none",
            },
        },
        headCells: {
            style: {
                background: isDarkMode ? "#0a0a0a" : "#fff",
                color: isDarkMode ? "#fff" : "#fff",
                borderBottom: isDarkMode
                    ? "1px solid #2d2d2d !important"
                    : "1px solid #e5e7eb",
            },
        },
        cells: {
            style: {
                background: isDarkMode
                    ? "#730000"
                    : "#730000",
                color: isDarkMode ? "#fff" : "#fff ",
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
            pageButtonsStyle: {
        color: isDarkMode ? "#fff" : "#fff",
        fill: isDarkMode ? "" : "#fff",
        "&:hover": {
          backgroundColor: isDarkMode ? "#f3f4f6" : "#f3f4f6",
           color: isDarkMode ? "#fff" : "#fff",
        },
        "&:focus": {
          outline: "none",
          boxShadow: `0 0 0 2px ${isDarkMode ? "#fff" : "#000"}44`,
        },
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

  return (
    <div className="rounded-lg p-[1px] bg-white dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
      <div className="bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] rounded-md shadow-lg text-white">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-2 rounded-t-md bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] text-black dark:text-white">
          <span className="font-semibold">Limit Trade</span>

          <div className="flex items-center space-x-2 text-sm">
            {/* Search */}
            <div className="flex border dark:border-none items-center text-black bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] px-3 py-2 rounded">
              <FaSearch className="text-black dark:text-white mr-2 text-xs" />
              <input
                type="text"
                placeholder="Search here..."
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                className="bg-transparent outline-none text-black dark:text-white dark:placeholder-white text-sm"
              />
            </div>

            {/* Close Button */}
            <button
              className="text-red-500 dark:text-white hover:text-red-300"
              onClick={onClose}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="p-4">
          <DataTable
            columns={columns}
            data={filteredTrades}
            pagination
            customStyles={customStyles}
            // theme="dark"
            highlightOnHover
            striped
            responsive
          />
        </div>
      </div>
    </div>
  );
};

export default LimitTradeTable;
