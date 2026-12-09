import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

const NoptStrikeForm: React.FC = () => {
  const [strike, setStrike] = useState('');
   const [isOpen, setIsOpen] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Submitted NOPT Strike %:', strike);
  };

  return (
  <>
  <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6">
    <div className="w-full bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 p-6 rounded-xl shadow-md transition-colors duration-300">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col md:flex-row md:items-end gap-4"
      >
        <div className="">
          <label className="block text-sm font-medium text-gray-800 dark:text-white mb-1">
            NOPT Strike %
          </label>
          <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
          <input
            type="text"
            value={strike}
            onChange={(e) => setStrike(e.target.value)}
            placeholder="Enter NOPT Strike %"
            className="w-full px-4 py-2 rounded-md bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500"
          />
          </div>
        </div>
        <button
          type="submit"
          className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-whitefont-semibold px-6 py-2 rounded-md transition"
        >
          Save
        </button>
      </form>
    </div>
    </div>
    <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-10">
     <div className="w-full mx-auto  bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 p-6 rounded-xl shadow-md transition-colors duration-300">
      <div
        className="flex items-center justify-between text-sm text-gray-800 dark:text-white cursor-pointer mb-4"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>Restart Rate</span>
        {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
      </div>

      {isOpen && (  
        <>
          <hr className="border-gray-300 dark:border-gray-600 mb-6" />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white font-semibold py-2 px-4 rounded-md transition">
              MCX/NCDS
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white font-semibold py-2 px-4 rounded-md transition">
              NES/NOPT
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white font-semibold py-2 px-4 rounded-md transition">
              Fetch New Script
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white font-semibold py-2 px-4 rounded-md transition">
              Get New Script
            </button>
          </div>
        </>
      )}
    </div>
    </div>
  </>  
  );
};

export default NoptStrikeForm;
