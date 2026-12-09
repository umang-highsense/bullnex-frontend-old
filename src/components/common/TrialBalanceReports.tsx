import { CalendarIcon, Search } from "lucide-react";
import React, { useState, useRef } from "react";
// import { FiSearch } from "react-icons/fi";
interface FormState {
  master: string;
  client: string;
  userType: string;
  userStatus: string;
  startDate: string;
  endDate: string;
  clientCode: string;
}

type Row = {
  code: string;
  name: string;
  balance: string;
};

const data: Row[] = [
  { code: "JIOFIN27march2025", name: "N", balance: "0.00 Dr" },
  { code: "JIOFIN27march2025", name: "RUH", balance: "0.00 Dr" },
  { code: "JIOFIN27march2025", name: "PAULO JOSÉ MOUTINHO TAVARES", balance: "0.00 Dr" },
  { code: "JIOFIN27march2025", name: "PRATHMESH PATIL", balance: "0.00 Dr" },
  { code: "JIOFIN27march2025", name: "PRATHMESH PATIL", balance: "0.00 Dr" },
];




const ReportFilter: React.FC = () => {
  // const [reportType, setReportType] = useState("Cash");
  // const [searchText, setSearchText] = useState("");
  const [form, setForm] = useState<FormState>({
    master: "",
    client: "",
    userType: "",
    userStatus: "",
    startDate: "",
    endDate: "",
    clientCode: "",
  });


  const handleSearch = () => {
    console.log("Search data:", form);
  };

  const handleClear = () => {
     if (inputRef.current) inputRef.current.value = "";
  if (endDateRef.current) endDateRef.current.value = "";    
    setForm({
      master: "",
      client: "",
      userType: "",
      userStatus: "",
      startDate: "",
      endDate: "",
      clientCode: "",
    });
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
  const [selected, setSelected] = useState<boolean[]>(Array(data.length).fill(false));
  const [selectAll, setSelectAll] = useState(false);

  const toggleAll = () => {
    const value = !selectAll;
    setSelectAll(value);
    setSelected(Array(data.length).fill(value));
  };

  const toggleRow = (index: number) => {
    const updated = [...selected];
    updated[index] = !updated[index];
    setSelected(updated);
    setSelectAll(updated.every((v) => v));
  };
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };
 


  return (
    <>
      <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6">
        <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] p-6 rounded-xl text-black dark:text-white shadow-lg">
          <div className="flex flex-wrap gap-4 items-end justify-between">
            <div className="flex flex-wrap gap-4 flex-grow">


              {/* Start Date */}
              <div>
                <label className="block text-sm mb-1">Start Date</label>
                <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
                  <div className="relative">
                    <input
                      type="date"
                      ref={inputRef}
                      placeholder="dd-mm-yyyy"
                       onClick={openDatePicker}
                      className="custom-date-input block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2 pl-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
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
              <div>
                <label className="block text-sm mb-1">End Date</label>
                <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
                  <div className="relative">
                    <input
                      type="date"
                      ref={endDateRef}
                      placeholder="dd-mm-yyyy"
                      onClick={openEndDatePicker}
                      className="custom-date-input block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2 pl-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                 
                  <div
                    onClick={openEndDatePicker}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer text-gray-400"
                  >
                    <CalendarIcon className="h-5 w-5" />
                  </div>
                   </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 mt-5">
                <button
                  onClick={handleSearch}
                  className="bg-indigo-600 hover:bg-indigo-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] px-6 py-1 rounded text-white font-semibold"
                >
                  Search
                </button>
                <button
                  onClick={handleClear}
                  className="bg-indigo-600 hover:bg-indigo-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] px-6 py-1 rounded text-white font-semibold"
                >
                  Clear
                </button>

              </div>
            </div>

            {/* Client Code */}
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-5 w-5 text-gray-400" />
              <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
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
      <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6">
        <div className="w-full overflow-x-auto rounded-xl shadow-md bg-white text-black dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))]  dark:text-white  ">
          <table className="min-w-[600px] w-full text-sm text-left bg-white text-black dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))]  dark:text-white ">
            <thead className="border-b border-gray-400 dark:border-gray-600 bg-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)]">
              <tr className="text-left border-b border-gray-600 text-sm md:text-base">
                <th className="px-2 md:px-3 py-2">
                  <input type="checkbox" checked={selectAll} onChange={toggleAll} />
                </th>
                <th className="px-2 md:px-3 py-2">Code</th>
                <th className="px-2 md:px-3 py-2">Name</th>
                <th className="px-2 md:px-3 py-2 text-right">Balance</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, idx) => (
                <tr
                  key={idx}
                  className="border-b border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-white/10 transition"
                ><td className="px-2 md:px-3 py-2">
                    <input
                      type="checkbox"
                      checked={selected[idx]}
                      onChange={() => toggleRow(idx)}
                    />
                  </td>
                  <td className="px-2 md:px-3 py-2 whitespace-nowrap">{row.code}</td>
                  <td className="px-2 md:px-3 py-2 whitespace-nowrap">{row.name}</td>
                  <td className="px-2 md:px-3 py-2 text-right text-red-500">{row.balance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default ReportFilter;
