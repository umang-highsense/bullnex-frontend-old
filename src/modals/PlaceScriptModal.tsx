import { X, Plus, Search, Loader2 } from "lucide-react";
import React, { useState } from "react";
import { addScriptToWatchlist } from "../store/apiThunks";
import { useAppDispatch } from "../store/hooks";

interface PlaceScriptModalProps {
  onClose: () => void;
  onAddScript?: (script: any) => void; // Add this prop
  exchange: string;
}

interface WatchListItem {
  instrument_token: number;
  exchange_token: number;
  tradingsymbol: string;
  name: string;
  last_price: number;
  expiry: string;
  strike: number;
  tick_size: number;
  lot_size: number;
  instrument_type: string;
  segment: string;
  exchange: string;
}
// const scripts = [
//   { name: "ALUMIUM", expiry: "28MAR2025", date: "28-03-2025" },
//   { name: "COPPER", expiry: "15APR2025", date: "15-04-2025" },
//   { name: "ZINC", expiry: "10MAY2025", date: "10-05-2025" },
//   { name: "ALUMIUM", expiry: "28MAR2025", date: "28-03-2025" },
// ];

interface PlaceScriptModalProps {
  onClose: () => void;
  onAddScript?: (script: any) => void;
  exchange: string;
  scripts: WatchListItem[];
  loading: boolean;
  error: any;
  existingTokens?: number[];
}

const PlaceScriptModal: React.FC<PlaceScriptModalProps> = ({
  onClose,
  onAddScript,
  scripts,
  loading,
  error,
  existingTokens,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useAppDispatch();

  const handleSubmit = async (market: any) => {
    const selectedScript = Array.isArray(scripts)
      ? scripts.find((item) => item.instrument_token.toString() == market)
      : null;

    // Add null check here
    if (!selectedScript) {
      console.error("Script not found");
      return;
    }

    const tokensToAdd = [
      ...(existingTokens || []),
      Number(selectedScript.instrument_token),
    ];

    // Call the API to add the script

    if (onAddScript) {
      const newScript: any = {
        Script: selectedScript.instrument_token,
        "Bid Rate": "N/A",
        "Ask Rate": "N/A",
        LTP: selectedScript.last_price || 0,
        "Change(%)": "0%",
        "Net Change": "0%",
        High: "N/A",
        Low: "N/A",
        Open: "N/A",
        Close: "N/A",
      };
      onAddScript(newScript);
        await dispatch(
        addScriptToWatchlist({
          instrument_tokens: tokensToAdd,
          market_access: selectedScript.exchange,
        })
      )
    }
    onClose();
  };

  const filteredWatchList = scripts.filter(
    (script) =>
      script.tradingsymbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      script.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-black-500/20 flex justify-center items-center z-50">
      <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] max-w-md w-full">
        <div className="w-full max-w-md bg-white dark:text-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] rounded-md shadow-lg p-4">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-lg">Script List</h2>
            <button onClick={onClose} className="hover:text-red-500">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative mb-4">
            <input
              type="text"
              placeholder="Search here..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-10 py-2 rounded-md bg-white dark:text-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)]  text-sm placeholder-gray-400 focus:outline-none"
            />
            <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
          </div>

          {loading && (
            <div className="flex justify-center items-center py-8">
              <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="text-center py-4 text-red-500">
              Failed to load scripts. Please try again.
            </div>
          )}

          {/* Script List */}
          {!loading && !error && (
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {filteredWatchList.length === 0 ? (
                <p className="text-center text-sm text-gray-400">
                  {searchTerm
                    ? "No matching scripts found"
                    : "No scripts available"}
                </p>
              ) : (
                filteredWatchList.map((script: any, index: any) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-white dark:text-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
                    onClick={() => handleSubmit(script.instrument_token)}
                  >
                    <div className="flex items-center gap-2">
                      <button className="bg-white text-white dark:text-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] p-1 rounded-md">
                        <Plus className="w-4 h-4 text-black dark:text-white" />
                      </button>
                      <span className="text-sm font-semibold">
                        {script.tradingsymbol}
                      </span>
                    </div>
                    <span className="text-sm">{script.expiry}</span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlaceScriptModal;
