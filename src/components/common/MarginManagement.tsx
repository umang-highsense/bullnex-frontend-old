import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { RefreshCcw, Search, X } from 'lucide-react';
import LimitTradeTable from "../../modals/LimitTradeTable";
import TradesTable from "../../modals/TradesTable";
import PositionTable from "../../modals/PositionTradeTable";


interface Margin {
  MCX: number;
  NSE: number;
  NOPT: number;
  NCDS: number;
  NORMAL: number;
  PRO: number;
}


interface UserData {
  id: string;
  name: string;
  margin: Margin[];
  m2m: {
    MCX: number;
    NSE: number;
    NOPT: number;
  };
  ledgerBalance: number;
  tm2m: number;
  netPL: number;
}

const userData: UserData[] = [
  {
    id: '8474435',
    name: 'AKH08',
    margin: [{ MCX: 0, NSE: 258014, NOPT: 0, NCDS: 0, NORMAL: 0, PRO: 0 }, { MCX: 0, NSE: 258014, NOPT: 0, NCDS: 0, NORMAL: 0, PRO: 0 }, { MCX: 0, NSE: 258014, NOPT: 0, NCDS: 0, NORMAL: 0, PRO: 0 }],
    m2m: { MCX: 0, NSE: 0, NOPT: 0 },
    ledgerBalance: -40143.2,
    tm2m: 0.0,
    netPL: -40143.2,
  },
  {
    id: '8474435',
    name: 'AKH08',
    margin: [{ MCX: 0, NSE: 258014, NOPT: 0, NCDS: 0, NORMAL: 0, PRO: 0 }, { MCX: 0, NSE: 258014, NOPT: 0, NCDS: 0, NORMAL: 0, PRO: 0 }, { MCX: 0, NSE: 258014, NOPT: 0, NCDS: 0, NORMAL: 0, PRO: 0 }],
    m2m: { MCX: 0, NSE: 0, NOPT: 0 },
    ledgerBalance: -40143.2,
    tm2m: 0.0,
    netPL: -40143.2,
  },
  {
    id: '8474435',
    name: 'AKH08',
    margin: [{ MCX: 0, NSE: 258014, NOPT: 0, NCDS: 0, NORMAL: 0, PRO: 0 }, { MCX: 0, NSE: 258014, NOPT: 0, NCDS: 0, NORMAL: 0, PRO: 0 }, { MCX: 0, NSE: 258014, NOPT: 0, NCDS: 0, NORMAL: 0, PRO: 0 }],
    m2m: { MCX: 0, NSE: 0, NOPT: 0 },
    ledgerBalance: -40143.2,
    tm2m: 0.0,
    netPL: -40143.2,
  },
];
interface FilterState {
  client: string;
  broker: string;
  market: string;
  clientCode: string;
}
interface ModalData {
  userId: string;
  viewType: string;
}


const MarginManagement: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>({
    client: "",
    broker: "",
    market: "",
    clientCode: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearch = () => {
    console.log("Searching with filters:", filters);
  };

  const handleClear = () => {
    setFilters({
      client: "",
      broker: "",
      market: "",
      clientCode: "",
    });
  };
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalData, setModalData] = useState<ModalData | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [tradesModal, setTradesModal] = useState(false);
  const [positionModal, setPositionModal] = useState(false);



  const closeModal = () => {
    setIsModalOpen(false);
    setModalData(null);
  };

  const getUserName = (id: string) => {
    const user = userData.find((u) => u.id === id);
    return user?.name || 'Unknown';
  };


  return (
    <>
      <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
        <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] p-4 rounded-xl flex items-center gap-3 text-black dark:text-white flex-wrap">
          {/* Client */}
          <div className="flex flex-col">
            <label className="text-xs mb-1">Client</label>
            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
              <input
                type="text"
                name="client"
                placeholder="Search user"
                value={filters.client}
                onChange={handleChange}
                className="bg-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 px-3 py-2 rounded-md border border-gray-600 text-sm outline-none"
              />
            </div>
          </div>

          {/* Broker */}
          <div className="flex flex-col">
            <label className="text-xs mb-1">Broker</label>
            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
              <input
                type="text"
                name="broker"
                placeholder="Search broker"
                value={filters.broker}
                onChange={handleChange}
                className="bg-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 px-3 py-2 rounded-md border border-gray-600  text-sm outline-none"
              />
            </div>
          </div>

          {/* Market */}
          <div className="flex flex-col">
            <label className="text-xs mb-1">Market</label>
            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
              <select
                name="market"
                value={filters.market}
                onChange={handleChange}
                className="bg-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] text-black border border-gray-600  dark:text-white px-3 py-2 rounded-md  text-sm outline-none lg:w-40 w-full"
              >
                <option className="text-black" value="">Select</option>
                <option className="text-black" value="NSE">NSE</option>
                <option className="text-black" value="BSE">BSE</option>
              </select>
            </div>
          </div>
          

          {/* Search Button */}
          <button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white px-6 py-2 rounded-md mt-5 text-sm"
          >
            Search
          </button>

          {/* Clear Button */}
          <button
            onClick={handleClear}
            className="bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white px-6 py-2 rounded-md mt-5 text-sm"
          >
            Clear
          </button>

          {/* Search by Client Code */}

          <div className="relative items-center ml-auto mt-5" >
            <Search className="absolute left-2 top-2.5 h-5 w-5 text-gray-400" />
            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
              <input
                type="text"
                name="clientCode"
                value={filters.clientCode}
                onChange={handleChange}
                placeholder="Search Client Code"
                className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 rounded pl-9 pr-3 py-2 w-60"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-4">
        <div className="overflow-x-auto  bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] rounded-xl shadow-lg">
          <table className="min-w-full text-black dark:text-white text-sm md:text-base">
            <thead className="bg-gray-50 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] ">
              <tr className="text-left border-b border-black/20 dark:border-white/20">
                <th className="py-2 px-4">User</th>
                <th className="py-2 px-4">Margin Amount/Lot</th>
                <th className="py-2 px-4">M2M</th>
                <th className="py-2 px-4">Limit</th>
                <th className="py-2 px-4">Trade</th>
                <th className="py-2 px-4">Position</th>
                <th className="py-2 px-4">Ledger Balance</th>
                <th className="py-2 px-4">TM2M</th>
                <th className="py-2 px-4">Net P&L</th>
                <th className="py-2 px-4">Refresh</th>
              </tr>
            </thead>
            <tbody>
              {userData.map((user) => (
                <tr key={user.id} className="border-t border-black/10 dark:border-white/10">
                  <td className="py-4 px-4 whitespace-nowrap">{user.id} - {user.name}</td>
                  <td className="py-4 px-4 whitespace-nowrap total flex gap-3">
                    {Array.isArray(user.margin) ? (
                      user.margin.map((m: Margin, idx: number) => (
                        <div key={idx} className="mb-2">
                          <div>Total</div>
                          <div className="text-xs">MCX: {m.MCX}</div>
                          <div className="text-xs">NSE: {m.NSE}</div>
                          <div className="text-xs">NOPT: {m.NOPT}</div>
                          <div className="text-xs">NCDS: {m.NCDS}</div>
                          <div className="text-xs">NORMAL: {m.NORMAL}</div>
                          <div className="text-xs">PRO: {m.PRO}</div>

                        </div>
                      ))
                    ) : (
                      <div>
                        <div>Total</div>
                        <div className="text-xs">MCX: {(user.margin as any).MCX}</div>
                        <div className="text-xs">NSE: {(user.margin as any).NSE}</div>
                        <div className="text-xs">NOPT: {(user.margin as any).NOPT}</div>
                        <div className="text-xs">NCDS: {(user.margin as any).NCDS}</div>
                        <div className="text-xs">NORMAL: {(user.margin as any).NORMAL}</div>
                        <div className="text-xs">PRO: {(user.margin as any).PRO}</div>
                      </div>
                    )}
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <div>Total</div>
                    <div className="text-xs">MCX: {user.m2m.MCX}</div>
                    <div className="text-xs">NSE: {user.m2m.NSE}</div>
                    <div className="text-xs">NOPT: {user.m2m.NOPT}</div>
                  </td>
                  <td className="py-4 px-4 text-blue-400 underline cursor-pointer" onClick={() => setShowModal(true)}>View</td>
                  <td className="py-4 px-4 text-blue-400 underline cursor-pointer" onClick={() => setTradesModal(true)}>View</td>
                  <td className="py-4 px-4 text-blue-400 underline cursor-pointer" onClick={() => setPositionModal(true)}>View</td>
                  <td className="py-4 px-4 ">{user.ledgerBalance.toLocaleString()}</td>
                  <td className="py-4 px-4">{user.tm2m.toFixed(2)}</td>
                  <td className={`py-4 px-4 `}>
                    {user.netPL.toLocaleString()}
                  </td>
                  <td className="py-4 px-4">
                    <button className="hover:rotate-180 transition-transform duration-300">
                      <RefreshCcw className="w-5 h-5 text-black dark:text-white" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Modal */}
          {showModal && (
            <div className="fixed inset-0 bg-black-500/50 bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] w-11/12 md:w-3/4 lg:w-2/3 max-h-[90vh] overflow-y-auto rounded-lg p-4 shadow-xl relative">
                <button
                  onClick={() => setShowModal(false)}

                >

                </button>
                <LimitTradeTable onClose={() => setShowModal(false)} />
              </div>
            </div>
          )}
          {tradesModal && (
            <div className="fixed inset-0 bg-black-500/50 bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] w-11/12 md:w-3/4 lg:w-2/3 max-h-[90vh] overflow-y-auto rounded-lg p-4 shadow-xl relative">
                <button
                  onClick={() => setTradesModal(false)}

                >

                </button>
                <TradesTable onClose={() => setTradesModal(false)} />
              </div>
            </div>
          )}
          {positionModal && (
            <div className="fixed inset-0 bg-black-500/50 bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] w-11/12 md:w-3/4 lg:w-2/3 max-h-[90vh] overflow-y-auto rounded-lg p-4 shadow-xl relative">
                <button
                  onClick={() => setPositionModal(false)}

                >

                </button>
                <PositionTable onClose={() => setPositionModal(false)} />
              </div>
            </div>
          )}
          {isModalOpen && modalData && (
            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50">
              <div className="bg-white dark:bg-gray-800 text-black dark:text-white p-6 rounded-lg w-[90%] max-w-md shadow-xl relative">
                <button onClick={closeModal} className="absolute top-2 right-2 text-gray-500 dark:text-gray-300 hover:text-red-500">
                  <X className="w-5 h-5" />
                </button>
                <h2 className="text-xl font-semibold mb-4">
                  {modalData.viewType} Details - {getUserName(modalData.userId)}
                </h2>
                <p>This is a placeholder for {modalData.viewType} details of user <strong>{modalData.userId}</strong>.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MarginManagement;
