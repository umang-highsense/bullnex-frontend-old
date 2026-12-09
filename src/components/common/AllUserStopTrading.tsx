import React, { useState } from "react";

const segments = ["MCX", "NSE", "NOPT", "NCDS", "MOPT", "SGX"];

const SegmentSelector: React.FC = () => {
  const [selectedSegments, setSelectedSegments] = useState<string[]>([]);

  const handleCheckboxChange = (segment: string) => {
    setSelectedSegments((prev) =>
      prev.includes(segment)
        ? prev.filter((s) => s !== segment)
        : [...prev, segment]
    );
  };

  const handleSearch = () => {
    alert("Selected Segments: " + selectedSegments.join(", "));
  };

  const handleClear = () => {
    setSelectedSegments([]);
  };

  return (
    <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6">
    <div className="p-6 bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white text-black rounded-xl w-full mx-auto">
      <label className="block text-sm mb-3 font-medium">Segment</label>

      {/* Checkbox Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 mb-4">
        {segments.map((segment) => (
          <label key={segment} className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={selectedSegments.includes(segment)}
              onChange={() => handleCheckboxChange(segment)}
              className="accent-purple-500"
            />
            <span>{segment}</span>
          </label>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={handleSearch}
          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white rounded font-semibold w-full sm:w-auto"
        >
          Search
        </button>
        <button
          onClick={handleClear}
          className="px-6 py-2 bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-black dark:text-white rounded font-semibold w-full sm:w-auto"
        >
          Clear
        </button>
      </div>
    </div>
    </div>
  );
};

export default SegmentSelector;
