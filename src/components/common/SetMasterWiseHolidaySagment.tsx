import React, { useState } from 'react';
import { IoClose } from 'react-icons/io5';
import TimePicker from "react-time-picker";
import "react-time-picker/dist/TimePicker.css";
import "react-clock/dist/Clock.css";



interface Entry {
  segment: string;
  startTime: string;
  endTime: string;
  dateTime: string;
}
const initialData: Entry[] = [
  {
    segment: "8474435- AKH08",
    startTime: "8474435- AKH08",
    endTime: "JIOFIN27march2025",
    dateTime: "06-03-2025 12:36:58",
  },
  {
    segment: "8474435- AKH08",
    startTime: "8474435- AKH08",
    endTime: "JIOFIN27march2025",
    dateTime: "06-03-2025 12:36:58",
  },
  {
    segment: "8474435- AKH08",
    startTime: "8474435- AKH08",
    endTime: "JIOFIN27march2025",
    dateTime: "06-03-2025 12:36:58",
  },
  {
    segment: "8474435- AKH08",
    startTime: "8474435- AKH08",
    endTime: "JIOFIN27march2025",
    dateTime: "06-03-2025 12:36:58",
  },
];


const SegmentTimeUI: React.FC = () => {
  const [segment, setSegment] = useState('');
  const [startTime, setStartTime] = useState('6:00');
  const [endTime, setEndTime] = useState('6:30');
  const [entries, setEntries] = useState<Entry[]>(initialData);


  const handleSave = () => {
    if (!segment || !startTime || !endTime) return;

    const newEntry: Entry = {
      segment,
      startTime,
      endTime,
      dateTime: new Date().toLocaleString('en-GB'),
    };

    const updatedEntries = [...entries, newEntry];
    const lastFourEntries = updatedEntries.slice();
    setEntries(lastFourEntries);

    setSegment('');
    setStartTime('');
    setEndTime('');
  };

  const handleClear = () => {
    setSegment('');
    setStartTime('');
    setEndTime('');
  };

  const handleDelete = (index: number) => {
    setEntries(entries.filter((_, i) => i !== index));
  };

  return (
  <>

      <div className=" dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] text-white dark:text-gray-200  p-4">
        <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] max-w-xl mx-auto">
          <div className="max-w-xl mx-auto bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] text-black dark:text-white dark:bg-gray-600 rounded-lg p-6  border border-gray-300 dark:border-gray-600 shadow-lg">
            <div className="mb-4">
              <label className="block text-sm mb-1">Segment</label>
              <select
                className="w-full px-4 py-2 bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))]  border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white text-black rounded-lg"
                value={segment}
                onChange={(e) => setSegment(e.target.value)}
              >
                <option className='text-black' value="">Select Segment</option>
                <option value="8474435- AKH08">8474435- AKH08</option>
                <option value="JIOFIN27march2025">JIOFIN27march2025</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-1 text-gray-800 dark:text-white">
                Start Time
              </label>
              <div className="w-full bg-white dark:bg-gradient-to-r dark:from-[#0a0a0a] dark:to-[#0e0e0f] border border-gray-300 dark:border-gray-600 rounded text-black dark:text-white flex items-center">
                <TimePicker
                  onChange={(value) => setStartTime(value ?? '')}
                  value={startTime}
                  disableClock
                  className="w-full bg-transparent dark:text-white border-none"
                  clearIcon={null}
                />
              </div>
            </div>

            {/* End Time */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1 text-gray-800 dark:text-white">
                End Time
              </label>
              <div className="w-full bg-white dark:bg-gradient-to-r dark:from-[#0a0a0a] dark:to-[#0e0e0f] border border-gray-300 dark:border-gray-600 rounded text-black dark:text-white">
                <TimePicker
                  onChange={(value) => setEndTime(value ?? '')}
                  value={endTime}
                  disableClock
                  className="w-full bg-transparent dark:text-white"
                  clearIcon={null}
                />
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleSave}
                className="flex-1 bg-[#6d6aff] dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white py-2 rounded hover:bg-[#5a58d9] dark:hover:bg-indigo-500"
              >
                Save
              </button>
              <button
                onClick={handleClear}
                className="flex-1 bg-[#6d6aff] dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] border border-gray-400 text-white py-2 rounded hover:bg-[#2d2c53] dark:hover:bg-gray-600"
              >
                Clear
              </button>
            </div>
          </div>
          </div>


        </div>
<div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-10">
        <div className=" overflow-x-auto">
          <table className="min-w-full bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white text-black rounded-lg  border border-gray-300 dark:border-gray-600">
            <thead className="bg-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)]">
              <tr className="text-left text-sm dark:text-white text-black">
                <th className="py-3 px-4">Segment</th>
                <th className="py-3 px-4">Start Time</th>
                <th className="py-3 px-4">End Time</th>
                <th className="py-3 px-4">Date Time</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry, index) => (
                <tr key={index} className="border-t border-[#2a2952] dark:border-gray-700 text-sm">
                  <td className="py-2 px-4">{entry.segment}</td>
                  <td className="py-2 px-4">{entry.startTime}</td>
                  <td className="py-2 px-4">{entry.endTime}</td>
                  <td className="py-2 px-4">{entry.dateTime}</td>
                  <td className="py-2 px-4 text-center">
                    <button
                      onClick={() => handleDelete(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <IoClose size={20} />
                    </button>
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

      export default SegmentTimeUI;
