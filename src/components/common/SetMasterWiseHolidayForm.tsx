import React from "react";
import { IoExit } from "react-icons/io5";

const FormComponent: React.FC = () => {
  const fields = [
    { label: "Market", placeholder: "Select Market" },
    { label: "Script", placeholder: "Select Script" },
    { label: "Client", placeholder: "Select Client" },
    { label: "Master", placeholder: "Select Master" },
    { label: "L/Q/V", placeholder: "Select Type" },
    { label: "Max Order", placeholder: "Enter Max Order" },
    { label: "Position Limit", placeholder: "Enter Position Limit" },
  ];

  return (
     <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] max-w-xl mx-auto ">
    <div className="flex justify-center">
      <div className="w-full max-w-xl bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] text-black dark:text-white p-6 rounded-md shadow-xl">
        <form className="space-y-4">
          {fields.map((field) => (
            <div key={field.label}>
              <label className="block text-sm font-medium mb-1">
                {field.label}
              </label>
               <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
              <input
                type="text"
                required
                placeholder={field.placeholder}
                className="w-full px-4 py-2 rounded-md bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-gray-600 text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              </div>
            </div>
          ))}

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 py-2 rounded-md bg-indigo-600 hover:bg-indigo-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] px-6 text-white font-semibold"
            >
              Save
            </button>
            
            <button
              type="reset"
              className="flex-1 py-2 rounded-md  bg-indigo-600 hover:bg-indigo-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b]  text-black dark:text-white  dark:hover:bg-gray-700 transition-all"
            >
              <IoExit className="inline-block mr-2" />
              Clear
            </button>
          </div>
        </form>
      </div>
    </div>
    </div>
  );
};

export default FormComponent;
