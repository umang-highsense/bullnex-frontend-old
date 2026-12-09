import React from "react";
import BrokerSection from "../../../components/common/BrokerSection";

interface BrokerDetailsPanelProps {
  selectedOption: string;
  brokerSections: string[];
  brokerDetails: {
    [id: string]: {
      broker_name: string;
      broker_partnership: string;
      is_active: boolean;
    };
  };
  handleBrokerChange: (
    id: string,
    field: "broker_name" | "broker_partnership" | "is_active",
    value: string | boolean
  ) => void;
  handleDeleteBroker: (id: string) => void;
  handleAddBrokerBelow: (afterId: string) => void;
  wordValue?: string;
}

const BrokerDetailsPanel: React.FC<BrokerDetailsPanelProps> = ({
  selectedOption,
  brokerSections,
  brokerDetails,
  handleBrokerChange,
  handleDeleteBroker,
  handleAddBrokerBelow,
  wordValue,
}) => {
  console.log("🚀 ~ BrokerDetailsPanel ~ selectedOption:", selectedOption)
  if (selectedOption !== "Client") return null;

  return (
    <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
      <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] rounded-xl shadow-lg border border-gray-300 dark:border-gray-600 h-full">
        <div className="px-4 py-3 text-base font-medium text-gray-900 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b] leading-snug rounded-xl">
          Broker Details
        </div>
        <div className="border-b border-gray-300 dark:border-gray-600 my-1"></div>
        <div className="p-3 dark:text-white">
          <div className="space-y-4">
            {brokerSections.map((id, index) => {
              const details = brokerDetails[id];

              return (
                <div key={id} className="p-3">
                  <BrokerSection
                    id={index}
                    label={`Broker ${index + 1}`}
                    disableDelete={brokerSections.length === 1}
                    disableAdd={brokerSections.length >= 3}
                    isFirst={index === 0}
                    brokerName={details.broker_name}
                    partnership={details.broker_partnership}
                    isActive={details.is_active}
                    onBrokerNameChange={(value) =>
                      handleBrokerChange(id, "broker_name", value)
                    }
                    onPartnershipChange={(value) =>
                      handleBrokerChange(id, "broker_partnership", value)
                    }
                    onActiveChange={(value) =>
                      handleBrokerChange(id, "is_active", value)
                    }
                    onDelete={() => handleDeleteBroker(id)}
                    onAddBelow={() => handleAddBrokerBelow(id)}
                  />
                </div>
              );
            })}
          </div>
          {wordValue && (
            <div className="mt-2 text-xs text-gray-700">{wordValue}</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BrokerDetailsPanel;
