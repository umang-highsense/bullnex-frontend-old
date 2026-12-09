// components/CommonTabs.tsx
import React from "react";

interface Tab {
  label: string;
  key: string;
}

interface CommonTabsProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (key: string) => void;
}

const CommonTabs: React.FC<CommonTabsProps> = ({ tabs, activeTab, onTabChange }) => {
  return (
    
    <div className="border-b border-gray-300 dark:border-[#2d2d2d] flex flex-wrap space-x-4 mb-4 text-m font-semibold text-gray-700 dark:text-gray-300">
      {tabs.map((tab) => (
        <div key={tab.key} className="relative pb-2">
          <button
            onClick={() => onTabChange(tab.key)}
            className={`transition-colors duration-300
          ${activeTab === tab.key
                ? "text-[#4c3aff] dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] dark:bg-clip-text dark:text-transparent"
                : "text-gray-500 dark:text-white"}
        `}
          >
            {tab.label}
          </button>

          {activeTab === tab.key && (
            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#4c3aff] dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] rounded" />
          )}
        </div>
      ))}
    </div>

  );
};

export default CommonTabs;
