// components/UserSettingsPanel.tsx
import React from "react";

import Toggle from "../../../components/common/Toggle";

interface MarketOption {
  name: string;
}

interface UserSettingsPanelProps {
  selectedOption: string;
  settings: { label: string; value: boolean }[];
  toggleSetting: (index: number) => void;
  applye: boolean;
  setApplye: (val: boolean) => void;
  band: boolean;
  setBand: (val: boolean) => void;
  market: boolean;
  setMarket: (val: boolean) => void;
  rsm: boolean;
  setRsm: (val: boolean) => void;
  isOns: string | null;
  setIsos: (val: string | null) => void;
  only: boolean;
  setOnly: (val: boolean) => void;
  userSettings: any;
  handleUserChange: (key: string, value: any) => void;
  dateTime: string;
  setDateTime: (val: string) => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
  todayTime: string;
  setTodayTime: (val: string) => void;
  tomorrowTime: string;
  setTomorrowTime: (val: string) => void;
  startDateInputRef: React.RefObject<HTMLInputElement | null>;
  tomorrowDateInputRef: React.RefObject<HTMLInputElement | null>;
  allSelected: boolean;
  handleSelectAllChange: (val: boolean) => void;
  accountMarketAccess: string[];
  marketOptions: MarketOption[];
  handleAccountMarketAccessChange: (market: string, checked: boolean) => void;
  activeMode: string;
}

const UserSettingsPanel: React.FC<UserSettingsPanelProps> = ({
  selectedOption,
  settings,
  toggleSetting,
  applye,
  setApplye,
  band,
  setBand,
  market,
  setMarket,
  rsm,
  setRsm,
  isOns,
  setIsos,
  only,
  setOnly,
  userSettings,
  handleUserChange,
  dateTime,
  setDateTime,
  inputRef,
  todayTime,
  setTodayTime,
  tomorrowTime,
  setTomorrowTime,
  startDateInputRef,
  tomorrowDateInputRef,
  allSelected,
  handleSelectAllChange,
  accountMarketAccess,
  marketOptions,
  handleAccountMarketAccessChange,
  activeMode,
}) => {
  if (selectedOption === "Broker") return null;

  return (
    <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
      <div className="bg-gradient-component text-black text-xs rounded-xl dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white  shadow-lg border border-gray-300 dark:border-gray-600 bg-white">
        <div className="bg-gradient-component px-4 py-3 text-base font-medium text-gray-900 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b] leading-snug rounded-xl">
          User Setting
        </div>
        <div className="border-b border-gray-300 dark:border-gray-600 my-1"></div>
        <div className="grid grid-cols-1 md:grid-cols-2  gap-3 px-6 pt  -3">
          <div>
            <div className="  flex flex-col gap-2 pt-4 pb-1 text-white dark:text-black">
              {settings.map((setting, index) => (
                <Toggle
                  key={index}
                  label={setting.label}
                  value={setting.value}
                  onToggle={() => toggleSetting(index)}
                />
              ))}
            </div>
            <Toggle
              label="Applye Auto Squere"
              value={applye}
              onToggle={() => setApplye(!applye)}
            />

            <Toggle
              label="Band Script Allow"
              value={band}
              onToggle={() => setBand(!band)}
            />
            <Toggle
              label="New Expiry Not Work"
              value={market}
              onToggle={() => setMarket(!market)}
            />
            <div className="gap-6 pb-2 text-white">
              <div className="flex flex-col gap-2 w-full max-w-sm">
                <Toggle
                  label="Rollover When Account Stuere Mode"
                  value={rsm}
                  onToggle={() => setRsm(!rsm)}
                />
              </div>
              <div className="w-full flex mt-2  max-w-md space-y-4">
                <Toggle
                  label="BTST/STBT Enable"
                  value={isOns === "time"}
                  onToggle={() => setIsos(isOns === "time" ? null : "time")}
                />
              </div>
            </div>

            <Toggle
              label="Only Position Squareoff"
              value={only}
              onToggle={() => setOnly(!only)}
            />
          </div>
          <div>
            <div className="mt-3">
              <p className="text-xs text-black dark:text-gray-200 mb-1">
                Order Limit 0%
              </p>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={userSettings.order_limit_min}
                  onChange={(e) =>
                    handleUserChange("order_limit_min", e.target.value)
                  }
                  className=" appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield w-15 px-2 py-1 text-xs text-black dark:text-gray-200 bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Min"
                />
                <input
                  type="number"
                  value={userSettings.order_limit_max}
                  onChange={(e) =>
                    handleUserChange("order_limit_max", e.target.value)
                  }
                  className="w-15 px-2 py-1 text-xs text-black dark:text-gray-200 bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                  placeholder="Max"
                />
              </div>
            </div>
            <div className="mt-3">
              <p className="text-xs text-black dark:text-gray-200 mb-1">
                Alert %
              </p>
              <input
                type="text"
                value={userSettings.alert_percentage}
                onChange={(e) => {
                  const value = e.target.value;
                  if (
                    value === "" ||
                    (parseInt(value) <= 100 && parseInt(value) >= 0)
                  ) {
                    handleUserChange("alert_percentage", value);
                  }
                }}
                className="w-full px-2 py-1 text-xs text-black dark:text-gray-200 bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                max="100"
                placeholder="100"
              />
            </div>
            <div className="mt-3">
              <p className="text-xs text-black dark:text-gray-200 mb-1">
                Beep on Alert%
              </p>
              <input
                type="text"
                value={userSettings.beep_on_alert_percentage}
                onChange={(e) => {
                  const value = e.target.value;
                  if (
                    value === "" ||
                    (parseInt(value) <= 100 && parseInt(value) >= 0)
                  ) {
                    handleUserChange("beep_on_alert_percentage", value);
                  }
                }}
                className="w-full px-2 py-1 text-xs text-black dark:text-gray-200 bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                max="100"
                placeholder="100"
              />
            </div>
            <div className="mt-3">
              <p className="text-xs text-black dark:text-gray-200 mb-1">
                M2M Loss
              </p>
              <input
                type="number"
                value={userSettings.m2m_loss}
                onChange={(e) => handleUserChange("m2m_loss", e.target.value)}
                className="w-full px-2 py-1 text-xs text-black dark:text-gray-200 bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield "
                placeholder="1000"
              />
            </div>
            <div className="mt-3">
              <p className="text-xs text-black dark:text-gray-200 mb-1">
                M2M Profit
              </p>
              <input
                type="number"
                value={userSettings.m2m_profit}
                onChange={(e) => handleUserChange("m2m_profit", e.target.value)}
                className="w-full px-2 py-1 text-xs text-black dark:text-gray-200 bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                placeholder="1000"
              />
            </div>
            <div>
              <input
                type="datetime-local"
                id="datetime"
                value={dateTime}
                ref={inputRef}
                onChange={(e) => setDateTime(e.target.value)}
                onClick={() => {
                  const dateInput = inputRef.current;
                  if (dateInput) dateInput.showPicker();
                }}
                className="p-2 mt-3 w-full rounded-lg bg-gradient-panel text-black dark:text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              {/* {isOns && ( */}
              <div className="mt-2 space-y-4 flex gap-1">
                <div className="flex flex-col">
                  <label className="text-xs mb-1">Today</label>
                  <input
                    type="time"
                    ref={startDateInputRef}
                    value={todayTime}
                    onChange={(e) => setTodayTime(e.target.value)}
                    onClick={() => {
                      const dateInput = startDateInputRef.current;
                      if (dateInput) dateInput.showPicker();
                    }}
                    disabled={!isOns}
                    className="px-1 py-2 rounded-lg bg-gradient-panel  border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="text-xs mb-1">Tomorrow</label>
                  <input
                    type="time"
                    value={tomorrowTime}
                    ref={tomorrowDateInputRef}
                    onClick={() => {
                      const dateInput = tomorrowDateInputRef.current;
                      if (dateInput) dateInput.showPicker();
                    }}
                    disabled={!isOns}
                    onChange={(e) => setTomorrowTime(e.target.value)}
                    className="px-1 py-2 rounded-lg bg-gradient-panel text-black dark:text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              {/* )} */}
            </div>
            
            <div className="mt-2">
              <p className="text-xs text-black dark:text-gray-200 mb-1">
                Trade Squere Time
              </p>
              <input
                type="number"
                value={userSettings.trade_square_time}
                onChange={(e) =>
                  handleUserChange("trade_square_time", e.target.value)
                }
                onWheel={(e) => e.currentTarget.blur()}
                className="w-full px-2 py-1 text-xs text-black dark:text-gray-200 bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                placeholder="1000"
              />
            </div>
          </div>
        </div>
        {/* Market Access */}

        <div className="flex flex-col px-5 pb-3">
          <label className="text-xs text-gray-700 dark:text-gray-200 mb-1">
            Market Access
          </label>

          {/* Select All / Deselect All */}
          <div className="flex flex-wrap gap-4">
            <label className="inline-flex items-center ">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={(e) => handleSelectAllChange(e.target.checked)}

                className="h-3 w-3 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded"
              />
              <span className="ml-1 text-xs text-gray-700 dark:text-gray-300">
                All
              </span>
            </label>

            {marketOptions?.map((label: any, index: number) => (
              <label key={index} className="inline-flex items-center">
                <input
                  type="checkbox"
                  checked={accountMarketAccess.includes(label.name)}
                  onChange={(e) =>
                    handleAccountMarketAccessChange(
                      label.name,
                      e.target.checked
                    )
                  }
                  className="h-3 w-3 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded"
                />
                <span className="ml-1 text-xs text-gray-700 dark:text-gray-300">
                  {label.name}
                </span>
              </label>
            ))}
          </div>
        </div>
        <div>
          <div>
            {activeMode === "PRO" && (
              <div className="mt-4 px-5 mb-3">
                <div className="flex items-center">
                  <p
                    id="allsagment"
                    className="text-base text-bold text-black dark:text-gray-200 mb-1"
                  >
                    All Sagment Main Margin
                  </p>
                </div>
                <div>
                  <div className="flex gap-3 pb-3">
                    <p className="text-base text-bold text-black dark:text-gray-200 mb-1">
                      Intraday*Margin
                    </p>
                    <input
                      type="number"
                      value={userSettings.segment_main_margin}
                      onChange={(e) =>
                        handleUserChange("segment_main_margin", e.target.value)
                      }
                      onWheel={(e) => e.currentTarget.blur()}
                      className="w-full lg:w-50 px-2 py-1 text-xs text-black dark:text-gray-200 bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                      placeholder="500000"
                    />
                  </div>
                  <div className="flex gap-3">
                    <p className="text-base text-bold text-black dark:text-gray-200 mb-1">
                      Dilevery*Margin
                    </p>
                    <input
                      type="number"
                      value={userSettings.segment_main_margin}
                      onChange={(e) =>
                        handleUserChange("segment_main_margin", e.target.value)
                      }
                      onWheel={(e) => e.currentTarget.blur()}
                      className="w-full lg:w-50 px-2 py-1 text-xs text-black dark:text-gray-200 bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                      placeholder="500000"
                    />
                  </div>
                </div>
              </div>
            )}
            {activeMode === "NORMAL" && (
              <div className="mt-4 px-5 mb-3">
                <div className="flex items-center">
                  <p
                    id="allsagment"
                    className="text-base text-bold text-black dark:text-gray-200 mb-1"
                  >
                    All Sagment Main Margin
                  </p>
                </div>

                <div>
                  <input
                    type="number"
                    value={userSettings.segment_main_margin}
                    onChange={(e) =>
                      handleUserChange("segment_main_margin", e.target.value )
                    }
                    onWheel={(e) => e.currentTarget.blur()}
                    className="w-full  px-2 py-1 text-xs text-black dark:text-gray-200 bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                    placeholder="500000"
                  />
                </div>
              </div>
            )}
            {/* <div className="  flex flex-col gap-6 p-6 text-white">
                      
                       {setting.map((setting, index) => (
                          <Toggle  key={index}
                       label={setting.label}
                       value={setting.value}
                       onToggle={() => toggleSettings(index)} />
                         
                       ))}
                     </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserSettingsPanel;
