import React from "react";
import InputField from "./InputField";

type AccountFormProps = {
  accountSettings: any;
  selectedOption: string;
  selectedRole: string;
  AccountList: any[];
  roleOptions: any[];
  marketOptions: any[];
  selected: string[];

  handleInputChange: (field: string, value: string | number) => void;
  handleAccountTypeSelect: (role: string) => void;
  handleRoleSelect: (role: string) => void;
  handleSelectAll: () => void;
  handleToggle: (market: string) => void;
  isEditMode: boolean;
};

const AccountForm: React.FC<AccountFormProps> = ({
  accountSettings,
  selectedOption,
  // selectedRole,
  AccountList,
  // roleOptions,
  marketOptions,
  selected,
  handleInputChange,
  handleAccountTypeSelect,
  // handleRoleSelect,
  handleSelectAll,
  handleToggle,
  isEditMode = false,
}) => {
  return (
    <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
      <div className="bg-gradient-component rounded-xl shadow-xl border border-gray-300 dark:border-gray-600 dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] bg-white h-full">
        <div className="bg-gradient-component px-4 py-3 text-base font-medium text-gray-900 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b] leading-snug rounded-xl">
          Account Setting
        </div>

        <div className="border-b border-gray-300 dark:border-gray-600 my-1" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gradient-component dark:text-white rounded-lg">
          {/* Account Type */}
          <div className="flex flex-col">
            <label className="text-sm text-black dark:text-gray-200 mb-1">
              Account Type*
            </label>
            <select
              className="w-full text-xs border border-gray-300 dark:border-gray-600 text-black dark:text-gray-200 rounded-md py-1 px-2"
              value={selectedOption || ""}
              onChange={(e) => handleAccountTypeSelect(e.target.value)}
            >
              <option value="" disabled>
                Select Type
              </option>
              {AccountList?.map((option) => (
                <option
                  key={option.id}
                  value={option.roleName}
                  className="text-xs dark:text-black text-white"
                >
                  {option.roleName}
                </option>
              ))}
            </select>
          </div>

          {/* Account Code */}
          <InputField
            label="Account Code*"
            value={accountSettings.accountcode}
            placeholder="Ex: AC3344"
            onChange={(val) => handleInputChange("accountcode", val)}

            disabled={isEditMode}
          />

          {/* Account Name */}
          <InputField
            label="Account Name*"
            value={accountSettings.accountname}
            placeholder="Ex: Test"
            onChange={(val) => handleInputChange("accountname", val)}
          />

          {/* Password */}

          {!isEditMode && (
            <InputField
              label="Password*"
              type="password"
              value={accountSettings.password}
              placeholder="Abc@1123"
              onChange={(val) => handleInputChange("password", val)}
            />
          )}

          {/* Partnership (conditionally rendered) */}
          {selectedOption !== "Client" && (
            <>
              <InputField
                label="My Partnership%"
                type="number"
                value={accountSettings.myPartnership}
                placeholder="10"
                onChange={(val) => handleInputChange("myPartnership", val)}
                
              />
              <InputField
                label="Downline Partnership%"
                type="number"
                value={accountSettings.downlinePartnership}
                placeholder="90"
                onChange={(val) =>
                  handleInputChange("downlinePartnership", val)
                }
              />
            </>
          )}

          {/* Opening Balance with Credit/Debit */}
          <div className="flex flex-col">
            <label className="text-xs text-black dark:text-gray-200 mb-1">
              Opening Balance
            </label>
            <div className="flex items-center space-x-4 mb-2">
              {["CREDIT", "DEBIT"].map((type) => (
                <label key={type} className="inline-flex items-center">
                  <input
                    type="radio"
                    name="transactionType"
                    checked={accountSettings.transactionType === type}
                    onChange={() => handleInputChange("transactionType", type)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600"
                  />
                  <span className="ml-2 text-xs text-black dark:text-gray-200">
                    {type}
                  </span>
                </label>
              ))}
            </div>
            <input
              type="number"
              value={accountSettings.openingBalance}
              onChange={(e) =>
                handleInputChange("openingBalance", e.target.value)
              }
              onWheel={(e) => e.currentTarget.blur()}
              className="w-full px-2 py-1 text-xs text-black dark:text-gray-200 bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500
               appearance-none [&::-webkit-outer-spin-button]:appearance-none
                [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
              placeholder="Enter Balance"
              
            />
          </div>

          {/* User Notes */}
          <InputField
            label="User Notes"
            value={accountSettings.userNotes}
            placeholder="Enter Remark"
            onChange={(val) => handleInputChange("userNotes", val)}
          />

          {/* Role Permission */}
          {/* <div className="flex flex-col">
            <label className="text-sm text-black dark:text-gray-200 mb-1">
              Role Permission
            </label>
            <select
              className="w-full text-xs border border-gray-300 dark:border-gray-600 text-black dark:text-gray-200 rounded-md py-1 px-2"
              value={selectedRole || ""}
              onChange={(e) => handleRoleSelect(e.target.value)}
            >
              <option value="" disabled>
                Select Type
              </option>
              {roleOptions?.map((option) => (
                <option key={option.id} value={option.roleName}>
                  {option.roleName}
                </option>
              ))}
            </select>
          </div> */}

          {/* Account Limit */}
          {selectedOption !== "Broker" && selectedOption !== "Client" && (
            <InputField
              label="Account Limit"
              type="number"
              value={accountSettings.account_limit}
              placeholder="1"
              onChange={(val) => handleInputChange("account_limit", val)}
            />
          )}
        </div>

        {/* Market Access */}
        {selectedOption !== "Broker" && (
          <div className="flex flex-col py-3 px-5">
            <label className="text-sm text-gray-700 dark:text-gray-200 mb-1">
              Market Access
            </label>
            <div className="flex flex-wrap gap-4">
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="h-3 w-3 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded"
                  checked={selected.length === marketOptions?.length}
                  onChange={handleSelectAll}
                />
                <span className="ml-2 text-xs text-gray-700 dark:text-gray-300">
                  All
                </span>
              </label>
              {marketOptions?.map((label, index) => (
                <label key={index} className="inline-flex items-center">
                  <input
                    type="checkbox"
                    checked={selected.includes(label.name)}
                    onChange={() => handleToggle(label.name)}
                    className="h-3 w-3 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded"
                  />
                  <span className="ml-1 text-xs text-gray-700 dark:text-gray-300">
                    {label.name}
                  </span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AccountForm;
