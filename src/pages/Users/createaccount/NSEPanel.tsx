import React from "react";
import ScriptCard from "../../../components/common/ScriptCard";
import CommissionEntry from "../../../components/common/CommissionForm";
import CommissionEntryDealer from "../../../components/common/CommissionFormdealer";
import ScriptCardDealer from "../../../components/common/ScriptCardDealer";
import ScriptEntry from "../../../components/common/ScriptEntry"
import AllowCard from "../../../components/common/AllowCard";
interface Props {
  activeTab: string;
  selectedOption: string;
  entries: any[];
  entriesByBroker: Record<string, any[]>;
  handleEntryChange: any;
  handleEntryDelete: any;
  handleAddEntry: any;
  brokerSections: string[];
  brokerDetails: Record<string, any>;
  handleChange: any;
  handleDelete: any;
  handleAdd: any;
  marginType: string;
  setMarginType: (v: string) => void;
  activeMode: string;
  scriptEntries: any[];
  handleChangeing: any;
  handleDeleteing: any;
  handleAdding: any;
  optiones: any[];
  selectedScripts: string[];
  handleSelect: (e: any) => void;
  handleRemove: (i: number) => void;
  script: string;
}

const NSEPanel: React.FC<Props> = ({
  activeTab,
  selectedOption,
  entries,
  entriesByBroker,
  handleEntryChange,
  handleEntryDelete,
  handleAddEntry,
  brokerSections,
  brokerDetails,
  handleChange,
  handleDelete,
  handleAdd,
  marginType,
  setMarginType,
  activeMode,
  scriptEntries,
  handleChangeing,
  handleDeleteing,
  handleAdding,
  optiones,
  selectedScripts,
  handleSelect,
  handleRemove,
}) => {
  console.log("brokerDetails", brokerDetails);
  if (activeTab !== "NSE") return null;

  return (


    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">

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
                <ScriptCard />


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
                  {entries.map((entry, index) => (
                    <CommissionEntry
                      key={index}
                      index={index}
                      entry={entry}
                      onChange={handleEntryChange}
                      onDelete={handleEntryDelete}
                      canDelete={entries.length > 1}
                      totalEntries={entries.length}
                    />
                  ))}

                  <button
                    onClick={handleAddEntry}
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
                <ScriptCardDealer />

                <div className="mt-4">
                  {entries.map((entry, index) => (
                    <CommissionEntryDealer
                      key={index}
                      index={index}
                      entry={entry}
                      onChange={handleEntryChange}
                      onDelete={handleEntryDelete}
                      canDelete={entries.length > 1}
                      totalEntries={entries.length}
                    />
                  ))}

                  <button
                    onClick={handleAddEntry}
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
                              className="w-full border border-gray-300 dark:border-gray-600 rounded-md h-[34px] text-xs text-black dark:text-white"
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
                          <div className="mt-4">
                            {/* {entries.map((entry, i) => (
                              <CommissionEntry
                                key={i}
                                index={i}
                                entry={entry}
                                onChange={(i, field, value) => handleChange(id, i, field, value)}
                                onDelete={() => handleDelete(id, i)}
                                canDelete={entries.length > 1}
                                totalEntries={entries.length}
                              />
                            ))} */}
                              {(entriesByBroker[id] || []).map((entry, index) => (
                              <CommissionEntry
                                key={index}
                                index={index}
                                entry={entry}
                                onChange={(i, field, value) =>
                                  handleChange(id, i, field, value)
                                }
                                onDelete={(i) => handleDelete(id, i)}
                                canDelete={(entriesByBroker[id]?.length || 0) > 1}
                                totalEntries={entriesByBroker[id]?.length}
                              />
                            ))}

                            <button
                              onClick={() => handleAdd(id)}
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




      {/* Margin Details - NSE */}
      <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
        <div className="rounded-[0.6875rem] shadow-sm dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] bg-white h-full">
          <div className=" px-4 py-3 text-base font-medium text-gray-900 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b] leading-snug rounded-xl">
            Margin Details
          </div>
          <div className="border-b border-gray-300 dark:border-gray-600 my-1"></div>
          <div className="p-4">
            <div className="grid grid-cols-1  gap-4">
              <div className="mb-4">
                <label className="block text-xs text-black dark:text-white mb-1">
                  Import User Settings
                </label>
                <div className="relative">
                  <select className="w-full bg-gradient-panel  border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 appearance-none h-[34px] text-xs text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF]">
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
            </div>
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
                      checked={marginType === "lot"}
                      onChange={() => setMarginType("lot")}
                      className="h-4 w-4 text-[#5B58EF] focus:ring-[#5B58EF] border-gray-300 dark:border-gray-600"
                    />
                    <span className="ml-2 text-xs text-black dark:text-white">
                      Lot
                    </span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="marginType"
                      value="amount"
                      checked={marginType === "amount"}
                      onChange={() => setMarginType("amount")}
                      className="h-4 w-4 text-[#5B58EF] focus:ring-[#5B58EF] border-gray-300 dark:border-gray-600"
                    />
                    <span className="ml-2 text-xs text-black dark:text-white">
                      Amount
                    </span>
                  </label>
                  {activeMode === "PRO" && (
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="marginType"
                        value="leaverage"
                        checked={marginType === "leaverage"}
                        onChange={() => setMarginType("leaverage")}
                        className="h-4 w-4 text-[#5B58EF] focus:ring-[#5B58EF] border-gray-300 dark:border-gray-600"
                      />
                      <span className="ml-2 text-xs text-black dark:text-white">
                        leaverage
                      </span>
                    </label>
                  )}
                </div>
              </div>
              {marginType !== "leaverage" && (
                <div className="mb-4">
                  <div className="grid grid-cols-12 gap-2">
                    <div className="col-span-7">
                      <div className="text-xs text-black dark:text-white mb-1">
                        {marginType === "lot" && "Total Lot Wise"}
                        {marginType === "amount" && "Total Amount Wise"}
                        {marginType === "leaverage" && "Total Leverage Wise"}
                      </div>
                      <input
                        type="number"
                        placeholder={
                          marginType === "lot"
                            ? "NSE Lot Wise"
                            : marginType === "amount"
                              ? "NSE Amount Wise"
                              : "NSE Leverage Wise"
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
              {marginType === "leaverage" && (
                <div className="mb-4">
                  <div className="grid grid-cols-12 gap-2">
                    <div className="col-span-6">
                      <div className="text-xs text-black dark:text-white mb-1">
                        Total * Intraday
                      </div>
                      <input
                        type="number"
                        defaultValue="143998900"
                        className="bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 w-full h-[34px] text-xs text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF]"
                      />
                    </div>
                    <div className="col-span-6">
                      <div className="text-xs text-black dark:text-white mb-1">
                        Total * Delivery
                      </div>
                      <input
                        type="number"
                        defaultValue="143998900"
                        className="bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 w-full h-[34px] text-xs text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF]"
                      />
                    </div>
                  </div>
                </div>
              )}


            </div>

            <div>
              {scriptEntries.map((entry, index) => (
                <ScriptEntry
                  key={index}
                  index={index}
                  entry={entry}
                  onChange={handleChangeing}
                  onDelete={handleDeleteing}
                  disableDelete={scriptEntries.length === 1}
                />
              ))}

              <button
                onClick={handleAdding}
                className="mt-4 bg-[#5B58EF] text-white px-4 py-2 rounded hover:bg-[#4543db] dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b]"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Other Details - NSE */}
      <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
        <div className="rounded-[0.6875rem] shadow-sm dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] bg-white h-full">
          <div className=" px-4 py-3 text-base font-medium text-gray-900 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b] leading-snug rounded-xl">
            Other Details
          </div>
          <div className="border-b border-gray-300 dark:border-gray-600 my-1"></div>
          <div className="p-4">
            <div className="flex justify-between mb-4">
              <div className="w-1/2 pr-2">
                <label className="block text-xs text-black dark:text-white mb-1">
                  Import User Settings
                </label>
                <div className="relative">
                  <select className="w-full bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 appearance-none h-[34px] text-xs text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF]">
                    <option></option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <svg
                      className="h-4 w-4 fill-current text-gray-400"
                      viewBox="0 0 20 20"
                    >
                      <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"></path>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="w-1/2 pl-2">
                <label className="block text-xs text-black dark:text-white mb-1">
                  Min Rate Script Block
                </label>
                <input
                  type="text"
                  defaultValue="30"
                  className="w-full bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 h-[34px] text-xs text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5B58EF]"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2">
              <AllowCard />
              <div>
                <div className="mb-4">
                  <label className="block text-xs text-black dark:text-white mb-1">
                    Allow NSE Scripts
                  </label>

                  {/* Dropdown */}
                  <div className="relative mb-2">
                    <select
                      onChange={handleSelect}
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
                  {selectedScripts.length > 0 && (
                    <div className="flex flex-wrap gap-2 border border-gray-300 dark:border-gray-600 rounded-md p-2">
                      {selectedScripts.map((script, idx) => (
                        <div
                          key={script}
                          className="flex items-center bg-white dark:bg-gray-800 border border-[#5B58EF] rounded px-2 py-1 text-xs text-black dark:text-white"
                        >
                          {script}
                          <button
                            onClick={() => handleRemove(idx)}
                            className="ml-2  text-red-500 hover:text-red-700"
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

export default NSEPanel;


