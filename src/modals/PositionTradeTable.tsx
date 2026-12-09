import React from "react";
import {
  FaSearch,
  FaAngleLeft,
  FaAngleRight,
  FaAngleDoubleLeft,
  FaAngleDoubleRight,
} from "react-icons/fa";
import { X } from "lucide-react";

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

const PositionTable: React.FC<Props> = ({ onClose }) => {
  return (
    <div className="rounded-lg p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
    <div className=" bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] rounded-md shadow-lg text-white">
      {/* Header Bar */}
      <div className="flex items-center justify-between bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] text-white px-4 py-2 rounded-t-md">
        <span className="font-semibold">Position</span>

        <div className="flex items-center space-x-2 text-sm">
          {/* Search input */}
          <div className="flex items-center bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] px-3 py-2 rounded">
            <FaSearch className="text-white mr-2 text-xs" />
            <input
              type="text"
              placeholder="Search here..."
              className="bg-transparent outline-none text-white placeholder-white text-sm"
            />
          </div>

          {/* Pagination buttons */}
          <div className="flex items-center space-x-1">
            <button className="p-1 hover:bg-[#7b74d9] rounded">
              <FaAngleDoubleLeft size={12} />
            </button>
            <button className="p-1 hover:bg-[#7b74d9] rounded">
              <FaAngleLeft size={12} />
            </button>
            <button className="p-1 hover:bg-[#7b74d9] rounded">
              <FaAngleRight size={12} />
            </button>
            <button className="p-1 hover:bg-[#7b74d9] rounded">
              <FaAngleDoubleRight size={12} />
            </button>
          </div>

          {/* Show Entries */}
          <div className="flex items-center space-x-1">
            <span>Show Entries</span>
            <select className="bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] text-white text-sm px-1 py-[2px] rounded outline-none">
              <option value="">Select</option>
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="25">25</option>
            </select>
          </div>

          {/* Close Button */}
          <button className="text-white hover:text-red-300" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
      </div>
      <hr />

      {/* Table */}
      <div className="overflow-auto max-w-full p-4">
        <table className="min-w-[700px] w-full text-sm">
          <thead>
            <tr className="bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] text-left text-white">
              <th className="p-2">D</th>
              <th className="p-2">Name</th>
              <th className="p-2">Symbol</th>
              <th className="p-2">Lot</th>
              <th className="p-2">Qty</th>
              <th className="p-2">Order price</th>
              <th className="p-2">Type</th>
              <th className="p-2">O. Time</th>
              <th className="p-2">Added By</th>
              <th className="p-2">IP</th>
            </tr>
          </thead>
          <tbody>
            {trades.map((trade, index) => (
              <tr key={index} className="bg-[#2B3A67] hover:bg-[#2B3A67]">
                <td className="p-2">🖥</td>
                <td className="p-2">{trade.name}</td>
                <td className="p-2">{trade.symbol}</td>
                <td className="p-2">{trade.lot}</td>
                <td className="p-2">{trade.qty}</td>
                <td className="p-2">{trade.orderPrice}</td>
                <td className="p-2">{trade.type}</td>
                <td className="p-2">{trade.orderTime}</td>
                <td className="p-2">{trade.addedBy}</td>
                <td className="p-2">{trade.ip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </div>
  );
};

export default PositionTable;
