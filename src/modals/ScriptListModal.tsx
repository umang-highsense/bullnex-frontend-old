import React, { useState, useEffect } from "react";
import { Plus } from "lucide-react"; // if using lucide-react icons

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSelectScript: (script: string) => void;
}

const ScriptListModal: React.FC<Props> = ({ isOpen, onClose, onSelectScript }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredScripts, setFilteredScripts] = useState<string[]>([]);

  const scriptList = ["ABB", "TCS", "INFY", "RELIANCE", "HDFC", "ICICIBANK", "ITC", "SBIN", "AXISBANK", "BAJAJ-AUTO"];

  useEffect(() => {
    const result = scriptList.filter((script) =>
      script.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredScripts(result);
  }, [searchTerm]);

  useEffect(() => {
    setSearchTerm("");
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
      <div className="bg-white dark:bg-[#1a1a1a] p-6 rounded-lg w-full max-w-sm">
        <h2 className="text-lg font-semibold mb-4 dark:text-white">Select Script</h2>

        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search script..."
          className="w-full mb-4 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4c3aff] dark:bg-[#121212] dark:border-[#333] dark:text-white"
        />

        {filteredScripts.length > 0 ? (
          <ul className="space-y-2 max-h-60 overflow-y-auto">
            {filteredScripts.map((script) => (
              <li
                key={script}
                className="flex items-center justify-between px-4 py-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 dark:text-gray-100 cursor-pointer"
              >
                <span onClick={() => { onSelectScript(script); onClose(); }}>
                  {script}
                </span>
                <button
                  onClick={() => {
                    onSelectScript(script);
                    onClose();
                  }}
                  className="text-green-600 hover:text-green-800 dark:text-green-400"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-gray-500 dark:text-gray-400 text-sm">No scripts found.</div>
        )}

        <button
          onClick={onClose}
          className="mt-4 text-sm text-red-500 hover:underline"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default ScriptListModal;
