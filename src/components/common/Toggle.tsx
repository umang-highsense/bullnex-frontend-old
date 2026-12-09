// File: components/Toggle.tsx
import React from "react";

interface ToggleProps {
  label: string;
  value: boolean;
  onToggle: () => void;
}

const Toggle: React.FC<ToggleProps> = ({ label, value, onToggle }) => {
  return (
    <div className="text-white ">
      <p className="mb-1 text-black dark:text-white pt-2">{label}</p>
      <div
        className={`w-[32px] h-[15px] flex items-center rounded-full px-1 cursor-pointer ${
          value ? "bg-green-500" : "bg-red-500"
        }`}
        onClick={onToggle}
      >
        <div
          className={`flex items-center justify-center w-3 h-3 rounded-full transition-all duration-300 ease-in-out ${
            value ? "ml-auto bg-green-100" : "mr-auto bg-red-100"
          }`}
        >
          {/* <span
            className={`text-xs font-bold ${
              value ? "text-green-700" : "text-red-700"
            }`}
          >
            {value ? "ON" : "OFF"}
          </span> */}
        </div>
      </div>
    </div>
  );
};

export default Toggle;
