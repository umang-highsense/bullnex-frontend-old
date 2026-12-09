import React, { useState } from 'react';
// import { CalendarIcon } from "lucide-react";
import {
  FaSearch, FaGreaterThan, FaLessThan,
} from "react-icons/fa";
import { IoPlaySkipBackSharp, IoPlaySkipForward } from "react-icons/io5";



type MarketRow = {
  id: number;
mode:string;
market:string;
  valan: string;
  client: string;
  broker: number;
  master: number;
  addedby: string;
  ipaddress: string;
  datetime: string;
};
const initialData: MarketRow[] = [
  { id: 1,mode:"",market:"Nse", valan: "8474435- AKH08", client: "JIOFIN27march2025", broker: 200, master: 200, ipaddress: "", addedby: "06-03-2025 12:36:58", datetime: "06-03-2025 12:36:58" },
  { id: 2,mode:"",market:"Nse", valan: "8474135- AKH08", client: "JIOFIN27march2025", broker: 200, master: 200, ipaddress: "", addedby: "06-03-2025 12:36:58", datetime: "06-03-2025 12:36:58" },
  { id: 3,mode:"",market:"Mcx", valan: "8474135- AKH08", client: "JIOFIN27march2025", broker: 200, master: 200, ipaddress: "", addedby: "06-03-2025 12:36:58", datetime: "06-03-2025 12:36:58" },
  { id: 4,mode:"",market:"Nse", valan: "8474135- AKH08", client: "JIOFIN27march2025", broker: 200, master: 200, ipaddress: "", addedby: "06-03-2025 12:36:58", datetime: "06-03-2025 12:36:58" },
];
const SearchFilter: React.FC = () => {


  const handleAdd = () => {
    console.log("Add button clicked");
  };
  const [data, setData] = useState<MarketRow[]>(initialData);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValues, setEditValues] = useState<Partial<MarketRow>>({});
  const [market, setMarket] = useState('');
  const [scriptName, setScriptName] = useState('');
  const [client, setClient] = useState('');
  const [valan, setValan] = useState('');
  const [clientCodeSearch, setClientCodeSearch] = useState('');
  const [brokerage, setBrokerage] = useState<'NORMAL' | 'PRO'>('NORMAL');

  const handleChange = (field: keyof MarketRow, value: string) => {
    setEditValues({ ...editValues, [field]: field === "datetime" ? value : value });
  };
  const handleClear = () => {
    setData(initialData);
    setEditingId(null);
    setEditValues({});
  };






  return (
    <>
    <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6">
      <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] text-black dark:text-white p-4 sm:p-6 rounded-xl shadow-md space-y-4 transition-colors">


        <div className="flex flex-col sm:flex-row  lg:flex-wrap gap-2 sm:gap-4 mt-5">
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
       

          <div>
            <label className="block text-sm mb-1">Client</label>
            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
            <input
              type="text"
              value={client}
              onChange={(e) => setClient(e.target.value)}
              placeholder="Search user"
              className="w-full lg:w-auto bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 px-2 py-2 rounded-md"
            />
            </div>
          </div>
          <div>
            <label className="block text-sm mb-1">broker</label>
            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
            <input
              type="text"
              value={scriptName}
              onChange={(e) => setScriptName(e.target.value)}
              placeholder="Script Name"
              className="w-full lg:w-auto bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 px-2 py-2 rounded-md"
            />
            </div>

          </div>
          <div>
            <label className="block text-sm mb-1">Market</label>
            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] w-full">
            <select
              value={market}
              onChange={(e) => setMarket(e.target.value)}
              className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 rounded px-3 py-2 w-full lg:w-40"
            >
              <option className='text-black' value="">Select</option>
              <option className='text-black' value="NSE">NSE</option>
              <option className='text-black' value="MCX">MCX</option>
            </select>
            </div>
          </div>
          <div>
            <label className="block text-sm mb-1">valan</label>
            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
            <input
              type="text"
              value={valan}
              onChange={(e) => setValan(e.target.value)}
              placeholder="valan"
              className="w-full lg:w-auto bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 px-2 py-2 rounded-md"
            />
            </div>
          </div>
          <button
            onClick={handleAdd}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white px-7 mt-6 py-1 rounded-md"
          >
            +ADD
          </button>
          <button
            onClick={handleClear}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white px-7 mt-6 py-1 rounded-md"
          >
            Clear
          </button>
        </div>
        <div className="flex items-center justify-end mt-4">
        <div className="relative ">
          <FaSearch className="absolute left-2 top-2.5 h-5 w-5 text-gray-400" />
          <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
          <input
            type="text"
            name="clientCode"
            value={clientCodeSearch}
            onChange={(e) => setClientCodeSearch(e.target.value)}
            placeholder="Search Client Code"
            className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 rounded pl-9 pr-3 py-2 w-60"
          />
          </div>
        </div>
        </div>
        </div>
      </div>  
    <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6">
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
              <option className="text-black" value="">Select</option>
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="25">25</option>
            </select>
          </div>
        </div>
      </div>
      <div className="w-full overflow-x-auto rounded-b-xl border border-gray-300 dark:border-gray-600 shadow-md">
        <table className="w-full min-w-[900px] text-sm text-left text-black bg-white dark:text-white dark:bg-[#0a0f2c]">
          <thead className="bg-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] text-xs uppercase">
            <tr className="text-left border-b border-gray-600">
            <th className="p-3">Mode</th>
            <th className="p-3">Market</th>
              <th className="p-3">Valan</th>
              <th className="p-3">Client</th>
              <th className="p-3">Broker</th>
              <th className="p-3">Master</th>
              <th className="p-3">IP Address</th>
              <th className="p-3">Added By</th>
              <th className="p-3">Date Time</th>

            </tr>
          </thead>
          <tbody className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] p-6 rounded-xl text-black dark:text-white shadow-lg border border-gray-300 dark:border-gray-600">
            {data.map((row) => (
              <tr key={row.id} className="border-b border-gray-700 hover:bg-blue-800/30">
                 <td className="p-3">
                  {editingId === row.id ? (
                    <input
                      className="bg-blue-900 border border-gray-500 rounded p-1 text-white"
                      value={editValues.mode || ""}
                      onChange={(e) => handleChange("mode", e.target.value)}
                    />
                  ) : (
                    row.mode
                  )}
                </td>
                <td className="p-3">
                  {editingId === row.id ? (
                    <input
                      className="bg-blue-900 border border-gray-500 rounded p-1 text-white"
                      value={editValues.market || ""}
                      onChange={(e) => handleChange("market", e.target.value)}
                    />
                  ) : (
                    row.market
                  )}
                </td>
                <td className="p-3">
                  {editingId === row.id ? (
                    <input
                      className="bg-blue-900 border border-gray-500 rounded p-1 text-white"
                      value={editValues.valan || ""}
                      onChange={(e) => handleChange("valan", e.target.value)}
                    />
                  ) : (
                    row.valan
                  )}
                </td>
                <td className="p-3">
                  {editingId === row.id ? (
                    <input
                      className="bg-blue-900 border border-gray-500 rounded p-1 text-white"
                      value={editValues.client || ""}
                      onChange={(e) => handleChange("client", e.target.value)}
                    />
                  ) : (
                    row.client
                  )}
                </td>
                <td className="p-3">
                  {editingId === row.id ? (
                    <input
                      className="bg-blue-900 border border-gray-500 rounded p-1 text-white"
                      value={editValues.broker || ""}
                      onChange={(e) => handleChange("broker", e.target.value)}
                    />
                  ) : (
                    row.broker
                  )}
                </td>
                <td className="p-3">
                  {editingId === row.id ? (
                    <input
                      className="bg-blue-900 border border-gray-500 rounded p-1 text-white"
                      value={editValues.master || ""}
                      onChange={(e) => handleChange("master", e.target.value)}
                    />
                  ) : (
                    row.master
                  )}
                </td>
                <td className="p-3">
                  {editingId === row.id ? (
                    <input
                      className="bg-blue-900 border border-gray-500 rounded p-1 text-white"
                      value={editValues.ipaddress || ""}
                      onChange={(e) => handleChange("ipaddress", e.target.value)}
                    />
                  ) : (
                    row.ipaddress
                  )}
                </td>

                <td className="p-3">
                  {editingId === row.id ? (
                    <input
                      type="number"
                      className="bg-blue-900 border border-gray-500 rounded p-1 text-white w-16"
                      value={editValues.datetime || ""}
                      onChange={(e) => handleChange("datetime", e.target.value)}
                    />
                  ) : (
                    row.datetime
                  )}
                </td>
                <td className="p-3">
                  {editingId === row.id ? (
                    <input
                      type="text"
                      className="bg-blue-900 border border-gray-500 rounded p-1 text-white w-32"
                      value={editValues.addedby || ""}
                      onChange={(e) => handleChange("addedby", e.target.value)}
                    />
                  ) : (
                    row.addedby
                  )}
                </td>


              </tr>
            ))}

          </tbody>
        </table>
      </div>
      </div>
    </>
  );
};

export default SearchFilter;
