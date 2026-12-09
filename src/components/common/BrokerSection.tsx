import React from "react";
import Toggle from "./Toggle";

interface BrokerSectionProps {
 
  id: number;
  label: string;
  onDelete: () => void;
  onAddBelow: () => void;
  disableDelete: boolean;
  isFirst: boolean;
  disableAdd: boolean;
  // New props for broker details
  brokerName: string;
  partnership: string;
  isActive: boolean;
  onBrokerNameChange: (value: string) => void;
  onPartnershipChange: (value: string) => void;
  onActiveChange: (value: boolean) => void;
}

const BrokerSection: React.FC<BrokerSectionProps> = ({
 
  label,
  onDelete,
  onAddBelow,
  disableDelete,
  isFirst,
  // Destructure new props
  brokerName,
  disableAdd,
  partnership,
  isActive,
  onBrokerNameChange,
  onPartnershipChange,
  onActiveChange,
}) => {
  return (
    <>
      <div className="flex justify-end">
        {isFirst && !disableAdd &&(
          <button
            onClick={onAddBelow}
            className="bg-red-600 hover:bg-red-700 text-white text-xs py-1 mx-3 mt-2 font-medium px-2 rounded"
          >
            + Add Broker
          </button>
        )}
      </div>
      <div className="space-y-3 p-1 grid grid-cols-3 gap-3 items-start rounded-md relative text-black dark:text-white ">
        {/* Delete Button */}
        <div className="absolute top-2 right-2">
          {(
          <button
            className={`p-1 mt-5 rounded-full ${
              !disableDelete
                ? "bg-red-600 hover:bg-red-700"
                : "bg-none h-0 w-0 cursor-not-allowed"
            } flex items-center justify-center`}
            onClick={!disableDelete ? onDelete : undefined}
            disabled={disableDelete}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-3 w-3 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
          )}
        </div>

        {/* Broker Dropdown */}
        <div className="flex flex-col pt-3">
          <label className="text-xs mb-1">{label}</label>
          <select
            className="w-full px-2 py-1 text-xs bg-gradient-panel border border-gray-800 rounded-md shadow-sm"
            value={brokerName}
            onChange={(e) => onBrokerNameChange(e.target.value)}
          >
            <option className="text-gray-500" value="">
              Select {label}
            </option>
            <option className="text-gray-500" value="BHOLU - BHOLU">
              BHOLU - BHOLU
            </option>
            <option className="text-gray-500" value="JJJ - JJJ">
              JJJ - JJJ
            </option>
            <option className="text-gray-500" value="MMM - MMM">
              MMM - MMM
            </option>
            <option className="text-gray-500" value="PPP - PPP">
              PPP - PPP
            </option>
            <option className="text-gray-500" value="RRR - RRR">
              RRR - RRR
            </option>
            <option className="text-gray-500" value="SAN - SAN JAYBHAI">
              SAN - SAN JAYBHAI
            </option>
          </select>
        </div>

        {/* Partnership Input */}
        <div className="flex flex-col pt-3">
          <label className="text-xs mb-1">Broker Partnership</label>
          <input
            type="number"
            min="1"
            max="100"
            placeholder="Enter Broker Partnership"
            value={partnership}
            onChange={(e) => {
              const value = e.target.value;
              if (value === "" || (Number(value) >= 1 && Number(value) <= 100)) {
                onPartnershipChange(value);
              }
            }}
             onWheel={(e) => e.currentTarget.blur()}
            className="w-full px-2 py-1 text-xs bg-gradient-panel border border-gray-800 rounded-md shadow-sm"
          />
        </div>

        {/* Toggle for Active Status */}
        <div className="flex flex-row items-center justify-between ">
          <Toggle
            label="Active"
            value={isActive}
            onToggle={() => onActiveChange(!isActive)}
          />
        </div>
      </div>
    </>
  );
};

export default BrokerSection;