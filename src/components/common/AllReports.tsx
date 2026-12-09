
import { CalendarIcon, ChevronDownIcon } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import MultiSelectDropdown from "./MultiSelectDropdown";
const segmentOptions = ["NSE", "BSE", "MCX", "FO", "CDS", "NFO"];


const ReportForm: React.FC = () => {
  const [reportType, setReportType] = useState("Bill Summary");
  const [type, setType] = useState("Customer");
  const [withoutBrokerage, setWithoutBrokerage] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const endDateRef = useRef<HTMLInputElement>(null);
  const expiryDateRef = useRef<HTMLInputElement>(null);
  const [scripts, setScripts] = useState<string[]>([]);
  const [clients, setClients] = useState<string[]>([]);
  const [masters, setMasters] = useState<string[]>([]);
  const [brokers, setBrokers] = useState<string[]>([]);


  const openDatePicker = () => inputRef.current?.showPicker?.() || inputRef.current?.focus();
  const openEndDatePicker = () => endDateRef.current?.showPicker?.() || endDateRef.current?.focus();
  const openExpiryDatePicker = () => expiryDateRef.current?.showPicker?.() || expiryDateRef.current?.focus();

  const [valanDropdownOpen, setValanDropdownOpen] = useState(false);
  const [selectedValans, setSelectedValans] = useState<string[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const valanOptions = ["ALL VALAN", "JUN04 NSE", "JUN04 MCX"];

  const toggleDropdown = () => {
    setValanDropdownOpen(!valanDropdownOpen);
  };

  const handleSelect = (valan: string) => {
    if (valan === "ALL VALAN") {
      if (selectedValans.includes("ALL VALAN")) {
        setSelectedValans([]);
      } else {
        setSelectedValans([...valanOptions]);
      }
    } else {
      const updated = selectedValans.includes(valan)
        ? selectedValans.filter((v) => v !== valan)
        : [...selectedValans.filter(v => v !== "ALL VALAN"), valan];
      setSelectedValans(updated);
    }
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setValanDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

   const reportOptions: { [key: string]: string[] } = {
    "Bill Summary": [
      "Summary Bill (T Format)",
      "Script Wise Bill (T Format)",
      "Script Wise Bill (Position & Ladger - T Format)",
      "Script Wise Bill (T Format Without BF - CF)",
    ],
    "Hodiyu": [
      "Trade Hodiyu",
      "Trade Hodiyu (Summary)",
      "Client Hodiyu (Weekly)",
      "Client Script Wise Hodiyu (Weekly)",
      "Client Hodiyu (Over All)",
      "Client Script Wise Hodiyu (Over All)",
    ],
    "Brokerage": [
      "Client Wise Brockrage",
      "Brocker Wise Brockrage",
      "Sub-Admin Wise Brockrage",
      "Super Master Wise Brockrage",
      "Master Wise Brockrage",
      "Dealer Wise Brockrage",
    ],
    "Position": [
      "All Position",
      "O/S Position",
      "All Position Without BF/CF",
      "All Position Brocker",
    ],
  };
   const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSegments, setSelectedSegments] = useState<string[]>([]);
  // const dropdownRef = useRef(null);

  const toggleDropdowne = () => setOpen(!open);

  const handleSelected = (segment: string) => {
    setSelectedSegments((prev) =>
      prev.includes(segment)
        ? prev.filter((s) => s !== segment)
        : [...prev, segment]
    );
  };

  const filteredSegments = segmentOptions.filter((s) =>
    s.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isAllSelected =
    filteredSegments.length > 0 &&
    filteredSegments.every((seg) => selectedSegments.includes(seg));

  const handleSelectAll = () => {
    if (isAllSelected) {
      // Deselect all filtered
      setSelectedSegments((prev) =>
        prev.filter((seg) => !filteredSegments.includes(seg))
      );
    } else {
      // Select all filtered
      setSelectedSegments((prev) => [
        ...new Set([...prev, ...filteredSegments]),
      ]);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !(dropdownRef.current as any).contains(event.target)
      ) { 
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
 const clearForm = () => {
  setReportType("Bill Summary");
  setType("Customer");
  setWithoutBrokerage(false);
  setSelectedValans([]);
  setSelectedSegments([]);
  setScripts([]);
  setClients([]);
  setMasters([]);
  setBrokers([]);
  if (inputRef.current) inputRef.current.value = "";
  if (endDateRef.current) endDateRef.current.value = "";
  if (expiryDateRef.current) expiryDateRef.current.value = "";
};

  

  return (
    <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] max-w-4xl  mx-auto">
    <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-gradient-to-br dark:from-[#0a0a0a] dark:to-[#0e0e0f] text-black dark:text-white rounded-xl font-sans space-y-6">
       <div className="flex flex-col md:flex-row items-start md:items-center">
        <label className="md:w-40 text-sm font-medium">Report Type</label>
        <div className="flex flex-wrap gap-4 text-sm">
          {Object.keys(reportOptions).map((item) => (
            <label key={item} className="flex items-center gap-2 capitalize">
              <input
                type="radio"
                name="reportType"
                value={item}
                checked={reportType === item}
                onChange={() => setReportType(item)}
                className="form-radio"
              />
              {item}
            </label>
          ))}
        </div>
      </div>

      {/* Report Dropdown */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
        <label className="md:w-40 text-sm font-medium">Report</label>
        <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] w-full">
          <select
            className="w-full p-2 bg-white dark:bg-gradient-to-br from-[#0d0d0d] to-[#1c1c1c] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2 pl-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            {reportOptions[reportType].map((option, idx) => (
              <option key={idx} className="text-black">{option} </option>
            ))}
          </select>
        </div>
      </div>

      {/* Type */}
      <div className="flex flex-col md:flex-row items-start md:items-center ">
        <label className="md:w-40 text-sm font-medium">Type</label>
        <div className="flex gap-6 text-sm">
          {["Customer", "Self"].map((opt) => (
            <label key={opt} className="flex items-center gap-2">
              <input
                type="radio"
                name="type"
                value={opt}
                checked={type === opt}
                onChange={() => setType(opt)}
                className="form-radio capitalize"
              />
              {opt}
            </label>
          ))}
        </div>
      </div>

      {/* Valan & Segment */}
      <div className="flex flex-col md:flex-row">
      <label className="md:w-40 text-sm font-medium">Valan</label>

      <div className="flex-1 flex flex-col md:flex-row gap-4 relative" ref={dropdownRef}>
        {/* Pill and button */}
        <div className="flex items-center gap-2 sm:flex-w w-full">
           {selectedValans.map((valan) => (
            <span
              key={valan}
              className="bg-yellow-500 text-black px-3 py-2 rounded text-xs font-bold"
            >
              {valan}
            </span>
          ))}
          <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
            <button
              type="button"
              onClick={toggleDropdown}
              className="text-sm px-3 py-2 bg-white dark:bg-gradient-to-br from-[#0d0d0d] to-[#1c1c1c] border border-gray-300 dark:border-[#2d2d2d] rounded-md text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500 flex items-center gap-1 "
            >
              Select Valan
               <ChevronDownIcon className="w-4 h-4 text-gray-500 dark:text-gray-300" />
            </button>
          </div>
        </div>

        {/* Dropdown */}
        {valanDropdownOpen && (
          <div className="absolute z-50 top-full mt-1 w-60 bg-white dark:bg-[#1a1a1a] border border-gray-300 dark:border-gray-700 rounded shadow-md p-2">
            {valanOptions.map((valan) => (
              <label key={valan} className="flex items-center gap-2 px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer rounded">
                <input
                  type="checkbox"
                  checked={selectedValans.includes(valan)}
                  onChange={() => handleSelect(valan)}
                />
                <span className="text-sm text-gray-900 dark:text-gray-100">{valan}</span>
              </label>
            ))}
          </div>
        )}

        {/* Segment dropdown */}
           <div
      className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4 w-full"
      ref={dropdownRef}
    >
      <label className="text-sm font-medium md:w-20">Segment</label>
      <div className="relative w-full">
        {/* Button */}
        <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
          <button
            type="button"
            onClick={toggleDropdowne}
            className="flex items-center justify-between w-full px-3 py-2 bg-white dark:bg-gradient-to-br from-[#0d0d0d] to-[#1c1c1c] border border-gray-300 dark:border-[#2d2d2d] rounded-md text-sm text-gray-900 dark:text-gray-100 focus:outline-none"
          >
            {selectedSegments.length > 0
              ? selectedSegments.join(", ")
              : "Select Segment"}
            <svg
              className="w-4 h-4 ml-2 text-gray-500 dark:text-gray-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>

        {/* Dropdown */}
        {open && (
          <div className="absolute z-50 mt-1 w-full bg-white dark:bg-[#1a1a1a] border border-gray-300 dark:border-gray-700 rounded shadow-md p-2">
            {/* Search input */}
            <input
              type="text"
              placeholder="Search segment"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full mb-2 p-1 px-2 rounded border border-gray-300 dark:border-gray-600 text-sm bg-white dark:bg-[#2c2c2c] text-gray-900 dark:text-gray-100"
            />

            {/* Select All */}
            <label className="flex items-center gap-2 px-2 py-1 border-b border-gray-200 dark:border-gray-700 mb-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isAllSelected}
                onChange={handleSelectAll}
              />
              <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                Select All
              </span>
            </label>

            {/* Checkbox list */}
            <div className="max-h-40 overflow-y-auto">
              {filteredSegments.map((segment) => (
                <label
                  key={segment}
                  className="flex items-center gap-2 px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer rounded"
                >
                  <input
                    type="checkbox"
                    checked={selectedSegments.includes(segment)}
                    onChange={() => handleSelected(segment)}
                  />
                  <span className="text-sm text-gray-900 dark:text-gray-100">
                    {segment}
                  </span>
                </label>
              ))}

              {filteredSegments.length === 0 && (
                <p className="text-xs text-gray-500 text-center py-2">
                  No segment found
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
      </div>
    </div>

      {/* Start Date & End Date */}
      <div className="flex flex-col md:flex-row">
        <label className="md:w-40 text-sm font-medium">Start Date</label>
        <div className="flex-1 flex flex-col md:flex-row gap-4 w-full">
          {/* Start Date */}
          <div className="relative w-full">
            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
              <input
                type="date"
                ref={inputRef}
                placeholder="dd-mm-yyyy"
                onClick={openDatePicker}
                className="block w-full bg-white dark:bg-gradient-to-br from-[#0d0d0d] to-[#1c1c1c] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2 pl-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div
              onClick={openDatePicker}
              className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer text-gray-400"
            >
              <CalendarIcon className="h-5 w-5" />
            </div>
          </div>

          {/* End Date */}
          <label className="md:w-40 text-sm font-medium">End Date</label>
          <div className="relative w-full">
            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
              <input
                type="date"
                ref={endDateRef}
                placeholder="dd-mm-yyyy"
                 onClick={openEndDatePicker}
                className="block w-full bg-white dark:bg-gradient-to-br from-[#0d0d0d] to-[#1c1c1c] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2 pl-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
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

      {/* Script */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
       <MultiSelectDropdown
        label="Script"
        options={["RELIANCE", "TCS", "INFY", "HDFCBANK"]}
        selected={scripts}
        setSelected={setScripts}
        placeholder="Select Script"
      />
      </div>

      {/* Client */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
       <MultiSelectDropdown
        label="Client"
        options={["Client A", "Client B", "Client C"]}
        selected={clients}
        setSelected={setClients}
        placeholder="Select Client"
      />
      </div>

      {/* Master & Broker */}
      <div className="flex flex-col md:flex-row  gap-4">
         <MultiSelectDropdown
        label="Master"
        options={["Master 1", "Master 2", "Master 3"]}
        selected={masters}
        setSelected={setMasters}
        placeholder="Select Master"
      />
        <MultiSelectDropdown
        label="Broker"
        
        options={["Broker X", "Broker Y", "Broker Z"]}
        selected={brokers}
        setSelected={setBrokers}
        placeholder="Select Broker"
      />
        
      </div>

      {/* Without Brokerage & Expiry Date */}
      <div className="flex flex-col md:flex-row gap-4">
        <label className="md:w-40 text-sm font-medium">Without Brokerage <input
            type="checkbox"
            checked={withoutBrokerage}
            onChange={() => setWithoutBrokerage(!withoutBrokerage)}
            className="form-checkbox ml-4 accent-blue-500"
          /></label>
        <div className="flex-1 flex flex-col md:flex-row items-center justify-end gap-4">
          
          <label className="text-sm font-medium">Expiry Date</label>
          <div className="relative w-full md:w-auto">
            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
              <input
                type="date"
                ref={expiryDateRef}
                placeholder="dd-mm-yyyy"
                 onClick={openExpiryDatePicker}
                className="block w-full bg-white dark:bg-gradient-to-br from-[#0d0d0d] to-[#1c1c1c] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2 pl-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div
              onClick={openExpiryDatePicker}
              className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer text-gray-400"
            >
              <CalendarIcon className="h-5 w-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
        <button className="bg-gradient-to-r from-[#6659b0] to-[#b4735b] text-white font-semibold px-6 py-2 rounded hover:opacity-90 text-sm w-full sm:w-auto">
          View Report
        </button>
         <button
                type="button"
                onClick={clearForm}
                className="bg-gradient-to-r from-[#6659b0] to-[#b4735b] text-white font-semibold px-6 py-2 rounded-md transition"
              >
                Clear
              </button>
      </div>
    </div>
    </div>
  );
};

export default ReportForm;




// import { CalendarIcon } from "lucide-react";
// import React, { useState, useRef } from "react";

// const ReportForm: React.FC = () => {
//     const [reportType, setReportType] = useState("bill-summary");
//     const [type, setType] = useState("customer");
//     const inputRef = useRef<HTMLInputElement>(null);
//     const endDateRef = useRef<HTMLInputElement>(null);
//       const expiryDateRef = useRef<HTMLInputElement>(null);



//     const openDatePicker = () => {
//         inputRef.current?.showPicker?.(); // modern browsers
//         inputRef.current?.focus();        // fallback
//     };
//     const openEndDatePicker = () => {
//         endDateRef.current?.showPicker?.(); // modern browsers
//         endDateRef.current?.focus();        // fallback
//     };
   
//     const openExpiryDatePicker = () => {
//         expiryDateRef.current?.showPicker?.(); // modern browsers
//         expiryDateRef.current?.focus();        // fallback
//     };

//     return (
        
//         <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6 mx-auto max-w-7xl">
//         <div className="p-6 md:p-10 bg-white dark:bg-gradient-to-br dark:from-[#0a0a0a] dark:to-[#0e0e0f] text-black dark:text-white rounded-xl shadow-lg max-w-7xl mx-auto">
//             {/* Report Type & Type */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
//                 <div>
//                     <label className="block mb-1 font-semibold">Report Type:</label>
//                     <div className="flex flex-wrap gap-4">
//                         {["Bill Summary", "Hodiyu", "Brokerage", "Position"].map((item) => (
//                             <label key={item} className="flex items-center gap-2">
                                
//                                 <input
//                                     type="radio"
//                                     name="reportType"
//                                     value={item.toLowerCase()}
//                                     checked={reportType === item.toLowerCase()}
//                                     onChange={() => setReportType(item.toLowerCase())}
//                                     className="accent-blue-600"
//                                 />
//                                 <span>{item}</span>
//                             </label>
//                         ))}
//                     </div>
//                 </div>
//                 <div>
//                     <label className="block mb-1 font-semibold">Type:</label>
//                     <div className="flex gap-6">
//                         {["Customer", "Self"].map((opt) => (
//                             <label key={opt} className="flex items-center gap-2">
//                                 <input
//                                     type="radio"
//                                     name="type"
//                                     value={opt.toLowerCase()}
//                                     checked={type === opt.toLowerCase()}
//                                     onChange={() => setType(opt.toLowerCase())}
//                                     className="accent-blue-600"
//                                 />
//                                 <span>{opt}</span>
//                             </label>
//                         ))}
//                     </div>
//                 </div>
//             </div>

//             {/* Form Fields */}
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 {[
//                     ["Report", "Summary Bill (T format)"],
//                     ["Script", "Select Script"],
//                     ["Client", "Select Client"],
//                     ["Master", "Select Master"],
//                     ["Broker", "Select Broker"],
//                     ["Valan", "Select Valan"],
//                     ["Segment", "Select Segment"],
//                 ].map(([label, option]) => (
//                     <div key={label}>
//                         <label className="block text-sm mb-1">{label}:</label>
//                         <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
//                         <select className="w-full bg-white  dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border dark:border-gray-700 text-black dark:text-white px-3 py-2 rounded">
//                             <option>{option}</option>
//                         </select>
//                         </div>
//                     </div>
//                 ))}

//                 <div>
//                     <label className="block text-sm mb-1">Start Date:</label>
//                     <div className="relative">
//                         <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
//                         <input
//                             type="date"
//                             ref={inputRef}
//                             placeholder="dd-mm-yyyy"
//                             className="custom-date-input block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2 pl-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
//                         />
//                         </div>
//                         <div
//                             onClick={openDatePicker}
//                             className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer text-gray-400"
//                         >
//                             <CalendarIcon className="h-5 w-5" />
//                         </div>
//                     </div>
//                 </div>
//                 <div>
//                     <label className="block text-sm mb-1">End Date:</label>
//                     <div className="relative">
//                         <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
//                         <input
//                             type="date"
//                             ref={endDateRef}
//                             placeholder="dd-mm-yyyy"
//                             className="custom-date-input block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2 pl-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
//                         />
//                         </div>
//                         <div
//                             onClick={openEndDatePicker}
//                             className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer text-gray-400"
//                         >
//                             <CalendarIcon className="h-5 w-5" />
//                         </div>
//                     </div>
//                 </div>
//                 <div>
//                     <label className="block text-sm mb-1">Expiry Date:</label>
//                    <div className="relative">
//                     <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
//                         <input
//                             type="date"
//                             ref={expiryDateRef}
//                             placeholder="dd-mm-yyyy"
//                             className="custom-date-input block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2 pl-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
//                         />
//                         </div>
//                         <div
//                             onClick={openExpiryDatePicker}
//                             className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer text-gray-400"
//                         >
//                             <CalendarIcon className="h-5 w-5" />
//                         </div>
//                     </div>
//                 </div>

//                 <div className="flex items-center gap-2 mt-6 md:col-span-1">
//                     <input type="checkbox" id="without-brokerage" />
//                     <label htmlFor="without-brokerage">Without Brokerage</label>
//                 </div>
//             </div>

//             {/* Buttons */}
//             <div className="flex justify-center gap-4 mt-8 flex-wrap">
//                 <button className="bg-indigo-600 hover:bg-indigo-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white px-6 py-2 rounded font-semibold">
//                     View Report
//                 </button>
//                 <button className="bg-indigo-600 hover:bg-indigo-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white px-6 py-2 rounded font-semibold">
//                     Clear
//                 </button>
//             </div>
//         </div>
//         </div>
//     );
// };

// export default ReportForm;
