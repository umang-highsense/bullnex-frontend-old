import React from "react";
// import ScriptCardes from "../../../components/common/ScriptCardes";
import CommissionEntry from "../../../components/common/CommissionForm";
import ScriptCardDealersgx from "../../../components/common/ScriptCardDealersgx";

import AllowCard from "../../../components/common/AllowCard";
import CommissionEntryDealer from "../../../components/common/CommissionFormdealer";
import ScriptEntryglobal, {
  FormEntryglobal,
} from "../../../components/common/ScriptEntryglobal";
import McxCard from "../../../components/common/ScriptCard";
interface Props {
  activeTab: string;
  selectedOption: string;

  brokerSections: string[];
  brokerDetails: Record<string, any>;

  activeMode: string;

  optiones: any[];
  entriessglobal: any[];
  handleEntryChangeglobal: (index: number, field: string, value: any) => void;
  handleEntryDeleteglobal: (index: number) => void;
  handleAddEntryglobal: () => void;

  entriesGlobal: Record<string, any[]>;
  handleChangGlobal: (id: string, index: number, field: string, value: any) => void;
  handleDeleteglobal: (id: string, index: number) => void;
  handleAdGlobal: (id: string) => void;

  marginTypesglobal: string;
  setMarginTypesGlobal: (value: string) => void;

  scriptGlobalEntries: any[];
  handleChangeGlobal: (index: number, field: keyof FormEntryglobal, value: any) => void;
  handleDeleteGlobal: (index: number) => void;
  handleAddGlobal: () => void;

  handleSelectglobal: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  handleRemoveglobal: (script: string) => void;
  selectedScriptsglobal: string[];
}

const NOPTPanel: React.FC<Props> = ({
  activeTab,
  selectedOption,
  brokerSections,
  brokerDetails,
  activeMode,
  optiones,
  entriessglobal,
  handleEntryChangeglobal,
  handleEntryDeleteglobal,
  handleAddEntryglobal,

  entriesGlobal,
  handleChangGlobal,
  handleDeleteglobal,
  handleAdGlobal,
  marginTypesglobal,
  setMarginTypesGlobal,
  scriptGlobalEntries,

  handleChangeGlobal,
  handleDeleteGlobal,
  handleAddGlobal,
  selectedScriptsglobal,
  handleSelectglobal,
  handleRemoveglobal,

}) => {
  // console.log("entriesnopt", entriessgx);
  if (activeTab !== "GLOBAL") return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      {/* Brokerage Details - NOPT */}

      <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
        <div className="rounded-[0.6875rem] shadow-sm bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] h-full">
          <div className="px-4 py-3 text-base font-medium text-gray-900 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b] leading-snug rounded-xl">
            Brokerage Details
          </div>

          <div className="border-b border-gray-300 dark:border-gray-600 my-1"></div>

          <div className="p-4  border-gray-200 dark:border-gray-600 mb-2">


            <div className="grid grid-cols-1 md:grid-cols-1 gap-4 mb-4">
              <div>
                <label className="block text-xs text-black dark:text-white mb-1">
                  Import User Settings
                </label>
                <select className="w-full border rounded-md h-[34px] text-xs text-black dark:text-white">
                  <option>All</option>
                </select>
              </div>


            </div>

            {selectedOption == "Client" && (
              <>
                <McxCard />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="block text-xs text-black dark:text-white mb-1">
                      Delivery commission
                    </label>
                    <input
                      type="number"
                      onWheel={(e) => e.currentTarget.blur()}
                      className="w-full border border-gray-300 dark:border-gray-600 rounded-md h-[34px] text-xs text-black dark:text-white appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-black dark:text-white mb-1">
                      Intraday commission
                    </label>
                    <input
                      type="number"
                      onWheel={(e) => e.currentTarget.blur()}
                      className="w-full border border-gray-300 dark:border-gray-600 rounded-md h-[34px] text-xs text-black dark:text-white appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  {entriessglobal.map((entry, index) => (
                    <CommissionEntry
                      key={index}
                      index={index}
                      entry={entry}
                      onChange={handleEntryChangeglobal}
                      onDelete={handleEntryDeleteglobal}
                      canDelete={entriessglobal.length > 1}
                      totalEntries={entriessglobal.length}
                    />
                  ))}

                  <button
                    onClick={handleAddEntryglobal}
                    className="mt-4 bg-[#5B58EF] text-white px-4 py-2 rounded hover:bg-[#4543db] dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b]"
                  >
                    Add
                  </button>
                </div>
              </>
            )}
            {selectedOption !== "Client" && selectedOption !== "Broker" && (
              <>
                <div className="mb-4">
                  <div className="grid grid-cols-1 gap-2">
                    <div>
                      <div className="text-sm text-gray-700 dark:text-white mb-1">
                        Min% Wise Brokerage
                      </div>
                      <input
                        type="number"
                        placeholder=""
                        onWheel={(e) => e.currentTarget.blur()}
                        className="w-full  border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 h-[34px] text-xs text-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF] appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                      />
                    </div>
                    <div>
                      <div className="text-sm text-gray-700 dark:text-white mb-1 ">
                        Min Lot Wise Brokerage
                      </div>
                      <input
                        type="number"
                        defaultValue=""
                        onWheel={(e) => e.currentTarget.blur()}
                        className="w-full  border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 h-[34px] text-xs text-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF] appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                      />
                    </div>
                  </div>
                </div>
                <ScriptCardDealersgx />



                <div className="mt-4">
                  {entriessglobal.map((entry, index) => (
                    <CommissionEntryDealer
                      key={index}
                      index={index}
                      entry={entry}
                      onChange={handleEntryChangeglobal}
                      onDelete={handleEntryDeleteglobal}
                      canDelete={entriessglobal.length > 1}
                      totalEntries={entriessglobal.length}
                    />
                  ))}

                  <button
                    onClick={handleAddEntryglobal}
                    className="mt-4 bg-[#5B58EF] text-white px-4 py-2 rounded hover:bg-[#4543db] dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b]"
                  >
                    Add
                  </button>
                </div>
              </>

            )}
          </div>
          {selectedOption == "Client" && (
            <>
              {brokerSections.map((id, i) => {
                const details = brokerDetails[id];
                // const entries = entriesByBroker[id] || [];

                return (

                  <div key={id} className="p-4  mb-2">
                    {details.broker_name && (
                      <>
                        <div className="font-semibold text-sm text-gray-800 dark:text-white mb-2">
                          {brokerDetails[id]?.broker_name || `Broker ${i + 1}`}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                          <div>
                            <label className="block text-xs text-black dark:text-white mb-1">
                              Delivery commission
                            </label>
                            <input
                              type="number"
                              onWheel={(e) => e.currentTarget.blur()}
                              className="w-full border border-gray-300 dark:border-gray-600 rounded-md h-[34px] text-xs text-black dark:text-white appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                            />
                          </div>

                          <div>
                            <label className="block text-xs text-black dark:text-white mb-1 appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield">
                              Intraday commission
                            </label>
                            <input
                              type="number"
                              onWheel={(e) => e.currentTarget.blur()}
                              className="w-full border border-gray-300 dark:border-gray-600 rounded-md h-[34px] text-xs text-black dark:text-white"
                            />
                          </div>
                        </div>

                        {details.broker_name && (
                          <div className="  p-4 rounded-xl shadow">
                            {(entriesGlobal[id] || []).map((entry, index) => (
                              <CommissionEntry
                                key={index}
                                index={index}
                                entry={entry}
                                onChange={(i, field, value) =>
                                  handleChangGlobal(id, i, field, value)
                                }
                                onDelete={(i) => handleDeleteglobal(id, i)}
                                canDelete={(entriesGlobal[id]?.length || 0) > 1}
                                totalEntries={entriesGlobal[id]?.length}
                              />
                            ))}

                            <button
                              onClick={() => handleAdGlobal(id)}
                              className="mt-4 bg-[#5B58EF] text-white px-4 py-2 rounded hover:bg-[#4543db] dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b]"
                            >
                              Add
                            </button>
                          </div>

                        )}


                      </>
                    )}
                  </div>
                );
              })}
            </>

          )}
        </div>
      </div>
      {/* Margin Details - NOPT */}
      <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
        <div className="rounded-[0.6875rem] shadow-sm dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] bg-white h-full">
          <div className="px-4 py-3 text-base font-medium text-gray-900 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b] leading-snug rounded-xl">
            Margin Details
          </div>
          <div className="border-b border-gray-300 dark:border-gray-600 my-1"></div>
          <div className="p-4">
            <div>
              <div className="mb-4">
                <label className="block text-xs text-gray-700 dark:text-white mb-1">
                  Import User Settings
                </label>
                <div className="relative">
                  <select className="w-full  border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 appearance-none h-[34px] text-xs text-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF]">
                    <option></option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <svg
                      className="h-4 w-4 fill-current text-gray-500 dark:text-white"
                      viewBox="0 0 20 20"
                    >
                      <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"></path>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-4">

              <div className="grid grid-cols-1">
                <div className="mb-4">
                  <div className="text-sm text-black dark:text-white mb-1">
                    Type
                  </div>
                  <div className="flex items-center space-x-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="marginType"
                        value="lot"
                        checked={marginTypesglobal === "lot"}
                        onChange={() => setMarginTypesGlobal("lot")}
                        className="h-4 w-4 text-[#5B58EF] focus:ring-[#5B58EF] border-gray-300 dark:border-gray-600"
                      />
                      <span className="ml-2 text-xs text-black dark:text-white">
                        Lot
                      </span>
                    </label>

                    {activeMode === "PRO" && (
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="marginType"
                          value="leaverage"
                          checked={marginTypesglobal === "leaverage"}
                          onChange={() => setMarginTypesGlobal("leaverage")}
                          className="h-4 w-4 text-[#5B58EF] focus:ring-[#5B58EF] border-gray-300 dark:border-gray-600"
                        />
                        <span className="ml-2 text-xs text-black dark:text-white">
                          leaverage
                        </span>
                      </label>
                    )}
                  </div>
                </div>
                {marginTypesglobal !== "leaverage" && (
                  <div className="mb-4">
                    <div className="grid grid-cols-12 gap-2">
                      <div className="col-span-7">
                        <div className="text-xs text-black dark:text-white mb-1">
                          {marginTypesglobal === "lot" && "Total Lot Wise"}
                          {marginTypesglobal === "amount" && "Total Amount Wise"}
                          {marginTypesglobal === "leaverage" && "Total Leverage Wise"}
                        </div>
                        <input
                          type="number"
                          placeholder={
                            marginTypesglobal === "lot"
                              ? "GLOBAL Lot Wise"
                              : marginTypesglobal === "amount"
                                ? "GLOBAL Amount Wise"
                                : "GLOBAL Leverage Wise"
                          }
                          onWheel={(e) => e.currentTarget.blur()}
                          className="bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 w-full h-[34px] text-xs text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF] appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                        />
                      </div>
                      <div className="col-span-5">
                        <div className="text-xs text-black dark:text-white mb-1">
                          Free Space
                        </div>
                        <input
                          type="number"
                          defaultValue="143998900"
                          onWheel={(e) => e.currentTarget.blur()}
                          className="bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 w-full h-[34px] text-xs text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF] appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                        />
                      </div>
                    </div>
                  </div>
                )}
                {marginTypesglobal === "leaverage" && (
                  <div className="mb-4">
                    <div className="grid grid-cols-12 gap-2">
                      <div className="col-span-6">
                        <div className="text-xs text-black dark:text-white mb-1">
                          Total * Intraday
                        </div>
                        <input
                          type="number"
                          defaultValue="143998900"
                          onWheel={(e) => e.currentTarget.blur()}
                          className="bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 w-full h-[34px] text-xs text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF] appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                        />
                      </div>
                      <div className="col-span-6">
                        <div className="text-xs text-black dark:text-white mb-1">
                          Total * Delivery
                        </div>
                        <input
                          type="number"
                          defaultValue="143998900"
                          onWheel={(e) => e.currentTarget.blur()}
                          className="bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 w-full h-[34px] text-xs text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF] appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                        />
                      </div>
                    </div>
                  </div>
                )}


              </div>

            </div>

            {/* <div className="w-1/2 pl-2">
                        <label className="block text-xs text-black dark:text-white mb-1">
                          Margin
                        </label>
                        <input
                          type="number"
                          defaultValue="10"
                          className="w-full bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 h-[34px] text-xs text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF]"
                        />
                      </div> */}

            <div>
              {scriptGlobalEntries.map((entry, index) => (
                <ScriptEntryglobal
                  key={index}
                  index={index}
                  entry={entry}
                  onChange={handleChangeGlobal}
                  onDelete={handleDeleteGlobal}
                  disableDelete={scriptGlobalEntries.length === 1}
                />
              ))}
              <button
                onClick={handleAddGlobal}
                className="mt-4 bg-[#5B58EF] text-white px-4 py-2 rounded hover:bg-[#4543db] dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b]"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Other Details - NOPT */}
      <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
        <div className="rounded-[0.6875rem] shadow-sm dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] bg-white h-full">
          <div className="px-4 py-3 text-base font-medium text-gray-900 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b] leading-snug">
            Other Details
          </div>
          <div className="border-b border-gray-300 dark:border-gray-600 my-1"></div>

          <div className="p-4 space-y-4">
            {/* Dropdown */}
            <div>
              <label className="block text-xs text-gray-700 dark:text-white mb-1">
                Import User Settings
              </label>
              <div className="relative">
                <select className="w-full border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 appearance-none h-[34px] text-xs text-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF]">
                  <option></option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                  <svg
                    className="h-4 w-4 fill-current text-gray-500"
                    viewBox="0 0 20 20"
                  >
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"></path>
                  </svg>
                </div>
              </div>
            </div>

            {/* Grid: Type & Allow Script */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Radio Buttons */}
              <AllowCard />

              {/* Allow NOPT Scripts */}
              <div>
                <div className="mb-4">
                  <label className="block text-xs text-black dark:text-white mb-1">
                    Allow GLOBAL Scripts
                  </label>

                  {/* Dropdown */}
                  <div className="relative mb-2">
                    <select
                      onChange={handleSelectglobal}
                      className="w-full bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 appearance-none h-[34px] text-xs text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF]"
                    >
                      <option className="text-black" value="">Select a script</option>
                      {optiones.map((option) => (
                        <option key={option} value={option} className="text-black">
                          {option}
                        </option>
                      ))}
                    </select>

                    {/* Dropdown arrow */}
                    <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                      <svg
                        className="h-4 w-4 fill-current text-black dark:text-white"
                        viewBox="0 0 20 20"
                      >
                        <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                      </svg>
                    </div>
                  </div>

                  {/* Selected Tags */}
                  {selectedScriptsglobal.length > 0 && (
                    <div className="flex flex-wrap gap-2 border border-gray-300 dark:border-gray-600 rounded-md p-2">
                      {selectedScriptsglobal.map((script) => (
                        <div
                          key={script}
                          className="flex items-center bg-white dark:bg-gray-800 border border-[#5B58EF] rounded px-2 py-1 text-xs text-black dark:text-white"
                        >
                          {script}
                          <button
                            onClick={() => handleRemoveglobal(script)}
                            className="ml-2 text-red-500 hover:text-red-700"
                          >
                            ❌
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Checkboxes and Input */}
            <div className="flex flex-col md:flex-row md:space-x-4">
              <div className="flex-1 space-y-4">
                {[
                  { id: "shortSell", label: "Short sell Allowed?" },
                  { id: "limitOrder", label: "Limit Order Allowed?" },
                  { id: "freshLimit", label: "Fresh Limit Allowed?" },
                  {
                    id: "quantitn",
                    label: "Allowed Quantity Trading?",
                  },
                ].map(({ id, label }) => (
                  <div className="flex items-center" key={id}>
                    <input
                      type="checkbox"
                      className="h-4 w-4 mr-2 text-[#5B58EF] focus:ring-[#5B58EF] border-gray-300 dark:border-gray-600 rounded"
                      id={id}
                    />
                    <label
                      htmlFor={id}
                      className="text-sm text-black dark:text-white"
                    >
                      {label}
                    </label>
                  </div>
                ))}
              </div>

              {/* No Of Script Input */}
              <div className="w-full md:w-1/2 mt-4 md:mt-0">
                <label className="block text-xs text-black dark:text-white mb-1">
                  No Of Script
                </label>
                <input
                  type="number"
                  defaultValue=""
                  onWheel={(e) => e.currentTarget.blur()}
                  className="w-full border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 h-[34px] text-xs text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF] appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NOPTPanel;


