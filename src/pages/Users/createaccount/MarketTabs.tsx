import React from "react";

interface MarketTabsProps {
  selected: string[];
  activeTab: string;
  handleToggle: (label: string) => void;
  setActiveTab: (label: string) => void;
}

const MarketTabs: React.FC<MarketTabsProps> = ({
  selected,
  activeTab,
//   handleToggle,
  setActiveTab,
}) => {
  if (selected.length === 0) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-2 gap-4 px-4">
      <div className="flex flex-wrap border-b border-[#000428]">
        {selected.map((marketName) => (
          <button
            key={marketName}
            className={`px-4 py-2 text-xs font-medium ${
              activeTab === marketName
                ? "bg-[#5B58EF] text-white border-t-2 border-t-[#5B58EF] dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b]"
                : "bg-transparent dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b] leading-snug hover:bg-gray-50"
            }`}
            onClick={() => setActiveTab(marketName)}
          >
            {marketName}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MarketTabs;
