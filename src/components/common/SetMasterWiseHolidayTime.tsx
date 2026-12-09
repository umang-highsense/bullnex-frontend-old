import React, { useState } from "react";

const McxTimeSelector: React.FC = () => {
  const [selectedTime, setSelectedTime] = useState<string>("");

  const handleTimeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedTime(event.target.value);
  };

  const handleSave = () => {
    alert(`Saved Time: ${selectedTime}`);
  };

  return (
    <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] max-w-md mx-auto">
    <div className="w-full max-w-md mx-auto bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] p-6 rounded-md shadow-md text-black dark:text-white transition-colors duration-300">
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <span className="text-sm font-medium">MCX Time:</span>

        <label className="flex items-center gap-1 cursor-pointer">
          <input
            type="radio"
            name="mcxTime"
            value="11:30"
            checked={selectedTime === "11:30"}
            onChange={handleTimeChange}
            className="form-radio text-purple-600 focus:ring-purple-500"
          />
          <span>11:30</span>
        </label>

        <label className="flex items-center gap-1 cursor-pointer">
          <input
            type="radio"
            name="mcxTime"
            value="11:50"
            checked={selectedTime === "11:50"}
            onChange={handleTimeChange}
            className="form-radio text-purple-600 focus:ring-purple-500"
          />
          <span>11:50</span>
        </label>
      </div>

      <div className="flex justify-center">
        <button
          onClick={handleSave}
          className="bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white font-semibold py-2 px-6 rounded-md w-full sm:w-auto transition"
        >
          Save
        </button>
      </div>
    </div>
    </div>
  );
};

export default McxTimeSelector;
