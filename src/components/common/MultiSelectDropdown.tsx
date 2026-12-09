import React, { useState, useRef, useEffect } from "react";

interface MultiSelectDropdownProps {
  label: string;
  options: string[];
  selected: string[];
  setSelected: (items: string[]) => void;
  placeholder?: string;
}

const MultiSelectDropdown: React.FC<MultiSelectDropdownProps> = ({
  label,
  options,
  selected,
  setSelected,
  placeholder = "Select option",
}) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  const filteredOptions = options.filter((opt) =>
    opt.toLowerCase().includes(search.toLowerCase())
  );

  const isAllSelected =
    filteredOptions.length > 0 &&
    filteredOptions.every((opt) => selected.includes(opt));

  const toggleOption = (value: string) => {
    if (selected.includes(value)) {
      setSelected(selected.filter((v) => v !== value));
    } else {
      setSelected([...selected, value]);
    }
  };

  const toggleSelectAll = () => {
    if (isAllSelected) {
      setSelected(selected.filter((v) => !filteredOptions.includes(v)));
    } else {
      setSelected([...new Set([...selected, ...filteredOptions])]);
    }
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className="flex flex-col md:flex-row items-start md:items-center gap-8 w-full"
      ref={ref}
    >
      <label className="md:w-40 text-sm font-medium">{label}</label>
      <div className="relative w-full">
        <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="w-full flex justify-between items-center px-3 py-2 bg-white dark:bg-gradient-to-br from-[#0d0d0d] to-[#1c1c1c] border border-gray-300 dark:border-[#2d2d2d] rounded-md text-sm text-gray-900 dark:text-gray-100"
          >
            {selected.length > 0 ? selected.join(", ") : placeholder}
            <svg
              className="w-4 h-4 text-gray-500 dark:text-gray-300 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>

        {open && (
          <div className="absolute z-50 mt-1 w-full bg-white dark:bg-[#1a1a1a] border border-gray-300 dark:border-gray-700 rounded shadow-md p-2">
            {/* Search */}
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="w-full mb-2 p-1 px-2 rounded border border-gray-300 dark:border-gray-600 text-sm bg-white dark:bg-[#2c2c2c] text-gray-900 dark:text-gray-100"
            />

            {/* Select All */}
            <label className="flex items-center gap-2 px-2 py-1 border-b border-gray-200 dark:border-gray-700 mb-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isAllSelected}
                onChange={toggleSelectAll}
              />
              <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                Select All
              </span>
            </label>

            {/* Options */}
            <div className="max-h-40 overflow-y-auto">
              {filteredOptions.length > 0 ? (
                filteredOptions.map((opt) => (
                  <label
                    key={opt}
                    className="flex items-center gap-2 px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer rounded"
                  >
                    <input
                      type="checkbox"
                      checked={selected.includes(opt)}
                      onChange={() => toggleOption(opt)}
                    />
                    <span className="text-sm text-gray-900 dark:text-gray-100">{opt}</span>
                  </label>
                ))
              ) : (
                <p className="text-xs text-gray-500 text-center py-2">No options</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MultiSelectDropdown;
