import { CalendarIcon } from "lucide-react";
import React, { useState, useRef } from "react";
import { FaTrash,FaChevronDown, FaChevronUp } from "react-icons/fa";
import {
  FaSearch, FaGreaterThan, FaLessThan,
} from "react-icons/fa";
import { IoPlaySkipBackSharp, IoPlaySkipForward } from "react-icons/io5";
import { FaRegTrashAlt } from "react-icons/fa";

interface DataItem {
  type: string;
  title: string;
  message: string;
  dateRange: string;
  ip: string;
  addedBy: string;
  addedDateTime: string;
}

const data: DataItem[] = [
  {
    type: "Headline",
    title: "Headline",
    message:
      "सूचना- 02/03/2024 शनिवार को केवल एक दिन के लिए NSE FO मार्केट खुलेगा। || Session-1 :: सुबह 09:15 AM से 10:00 AM तक चलेगा || Session-2 :: सुबह 11:30 AM से 12:30 PM तक चलेगा || ......Date:- 02/03/2024 NSE FO market will start for one day only on Saturday. Session-1 will start at 09:15 AM to 10:00 AM || Session-2 will start from 11:30 AM to 12:30 PM.",
    dateRange: "01-03-2024 - 02-03-2024",
    ip: "185.192.70.53",
    addedBy: "ADMIN",
    addedDateTime: "Fri, 01-03-2024 | 10:41 AM",
  },
  {
    type: "Headline",
    title: "Headline",
    message:
      "सूचना- 02/03/2024 शनिवार को केवल एक दिन के लिए NSE FO मार्केट खुलेगा। || Session-1 :: सुबह 09:15 AM से 10:00 AM तक चलेगा || Session-2 :: सुबह 11:30 AM से 12:30 PM तक चलेगा || ......Date:- 02/03/2024 NSE FO market will start for one day only on Saturday. Session-1 will start at 09:15 AM to 10:00 AM || Session-2 will start from 11:30 AM to 12:30 PM.",
    dateRange: "01-03-2024 - 02-03-2024",
    ip: "185.192.70.53",
    addedBy: "ADMIN",
    addedDateTime: "Fri, 01-03-2024 | 10:41 AM",
  },
  {
    type: "Headline",
    title: "Headline",
    message:
      "सूचना- 02/03/2024 शनिवार को केवल एक दिन के लिए NSE FO मार्केट खुलेगा। || Session-1 :: सुबह 09:15 AM से 10:00 AM तक चलेगा || Session-2 :: सुबह 11:30 AM से 12:30 PM तक चलेगा || ......Date:- 02/03/2024 NSE FO market will start for one day only on Saturday. Session-1 will start at 09:15 AM to 10:00 AM || Session-2 will start from 11:30 AM to 12:30 PM.",
    dateRange: "01-03-2024 - 02-03-2024",
    ip: "185.192.70.53",
    addedBy: "ADMIN",
    addedDateTime: "Fri, 01-03-2024 | 10:41 AM",
  },
];
const modesList = [
  "CUSTOMER",
  "SUBADMIN",
  "SUPERMASTER",
  "MASTER",
  "BROKER",
];

const AnnouncementForm: React.FC = () => {
  const [type, setType] = useState("Notification");
  const [mode, setMode] = useState("Normal");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const endDateRef = useRef<HTMLInputElement>(null);
  const [selectedModes, setSelectedModes] = useState<string[]>([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleMode = (mode: string) => {
    if (selectedModes.includes(mode)) {
      setSelectedModes(selectedModes.filter((m) => m !== mode));
    } else {
      setSelectedModes([...selectedModes, mode]);
    }.0
  };

  const toggleAll = () => {
    if (selectedModes.length === modesList.length) {
      setSelectedModes([]);
    } else {
      setSelectedModes([...modesList]);
    }
  };




  const openDatePicker = () => {
    inputRef.current?.showPicker?.(); // modern browsers
    inputRef.current?.focus();        // fallback
  };
  const openEndDatePicker = () => {
    endDateRef.current?.showPicker?.(); // modern browsers
    endDateRef.current?.focus();        // fallback
  };

  const handleClear = () => {
    setType("Notification");
    setTitle("");
    setMessage("");

  };
  const [tableData, setTableData] = useState<DataItem[]>(data);

  const handleDelete = (idx: number) => {
    const newData = tableData.filter((_, i) => i !== idx);
    setTableData(newData);
  };
  return (
    <>
      <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] max-w-3xl mx-auto">
        <div className="max-w-3xl mx-auto bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] dark:text-white text-black rounded-xl p-6 shadow-md space-y-4">
          {/* Type Selection */}
          <div className="flex justify-between flex-col gap-1 md:flex-row">
            <div className="flex gap-4">
              <label className="block text-sm mb-1">Type:</label>
              <label className="flex items-center gap-1">

                <input
                  type="radio"
                  value="Notification"
                  checked={type === "Notification"}
                  onChange={(e) => setType(e.target.value)}
                />
                Notification
              </label>
              <label className="flex items-center gap-1">
                <input
                  type="radio"
                  value="Marquee"
                  checked={type === "Marquee"}
                  onChange={(e) => setType(e.target.value)}
                />
                Marquee
              </label>
            </div>
            <div className="flex gap-4">
              <label className="block text-sm mb-1">Mode:</label>
              <label className="flex items-center gap-1">

                <input
                  type="radio"
                  value="Normal"
                  checked={mode === "Normal"}
                  onChange={(e) => setMode(e.target.value)}
                />
                Normal
              </label>
              <label className="flex items-center gap-1">
                <input
                  type="radio"
                  value="Pro"
                  checked={mode === "Pro"}
                  onChange={(e) => setMode(e.target.value)}
                />
                Pro
              </label>
            </div>
          </div>

          {/* Title & Dates */}
          <div className="grid grid-cols-1 md:grid-cols-4  gap-4">
            <div className="relative w-full">
      <label className="block text-sm mb-1">Select Mode</label>
      <div
        className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] w-full cursor-pointer"
        onClick={() => setDropdownOpen(!dropdownOpen)}
      >
        <div className="bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] dark:text-white border border-gray-300 dark:border-gray-600 px-4 py-2 rounded-md flex gap-2 justify-around items-center">
          {selectedModes.length === 0
            ? "Select Mode"
            : selectedModes.join(", ")}
               {dropdownOpen ? (
            <FaChevronUp className="ml-2 text-sm" />
          ) : (
            <FaChevronDown className="ml-2 text-sm" />
          )}
        </div>
      </div>

      {dropdownOpen && (
        <div className="absolute z-10 mt-1 w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-gray-600 rounded-md max-h-60 overflow-auto shadow-lg">
          <div className="p-2 border-b dark:border-gray-700">
            <label className="inline-flex items-center">
              <input
                type="checkbox"
                className="form-checkbox text-indigo-600 mr-2"
                checked={selectedModes.length === modesList.length}
                onChange={toggleAll}
              />
              Select All
            </label>
          </div>
          {modesList.map((mode) => (
            <div key={mode} className="p-2">
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox text-indigo-600 mr-2"
                  checked={selectedModes.includes(mode)}
                  onChange={() => toggleMode(mode)}
                />
                {mode}
              </label>
            </div>
          ))}
        </div>
      )}
    </div>
            <div>
              <label className="block text-sm mb-1">Title</label>
              <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
                <input
                  type="text"
                  placeholder="Enter Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm mb-1">Start Date</label>
              <div className="relative">
                <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
                  <input
                    type="date"
                    ref={inputRef}
                    placeholder="dd-mm-yyyy"
                      onClick={openDatePicker}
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
                <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
                  <input
                    type="date"
                    ref={endDateRef}
                    placeholder="dd-mm-yyyy"
                    onClick={openEndDatePicker}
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

          {/* Message */}
          <div>
            <label className="block text-sm mb-1">Message</label>
            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] h-23">
              <textarea
                placeholder="Enter Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3  rounded bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] focus:outline-none resize-none h-22"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center  gap-4 pt-2">
            <button className="bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white font-semibold px-6 py-2 rounded shadow">
              Save
            </button>
            <button
              onClick={handleClear}
              className="bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white font-semibold px-6 py-2 rounded shadow"
            >
              <FaTrash />
              Clear
            </button>
          </div>
        </div>
      </div>
      <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6">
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
        <div className="w-full overflow-x-auto rounded-b-lg border border-gray-300 dark:border-gray-600 shadow-md">
          <table className="w-full min-w-[900px] text-sm text-left text-black bg-white dark:text-white dark:bg-[#0a0f2c]">
            <thead className="bg-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] text-xs uppercase">
              <tr>
                <th className="p-2">Type</th>
                <th className="p-2">Title</th>
                <th className="p-2">Message</th>
                <th className="p-2">Start Date To End Date</th>
                <th className="p-2">IP Address</th>
                <th className="p-2">Added By</th>
                <th className="p-2">Added Date/Time</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] p-6 rounded-xl text-black dark:text-white shadow-lg border border-gray-300 dark:border-gray-600">
              {/* Empty row example */}
              {tableData.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-4 text-gray-500">
                    No records found.
                  </td>
                </tr>
              ) : (
                tableData.map((row, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-gray-300 dark:border-gray-700"
                  >
                    <td className="p-2">{row.type}</td>
                    <td className="p-2">{row.title}</td>
                    <td className="p-2 max-w-md whitespace-pre-wrap">{row.message}</td>
                    <td className="p-2">{row.dateRange}</td>
                    <td className="p-2">{row.ip}</td>
                    <td className="p-2">{row.addedBy}</td>
                    <td className="p-2">{row.addedDateTime}</td>
                    <td className="p-2 text-red-500 hover:text-red-700">
                      <button onClick={() => handleDelete(idx)}>
                        <FaRegTrashAlt />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default AnnouncementForm;
