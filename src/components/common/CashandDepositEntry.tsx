import React, { useState, useRef, useEffect } from "react";
import { CalendarIcon } from "@heroicons/react/24/outline";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  createCashEntry,
  fetchAccounts,
  fetchWalletTransactions,
} from "../../store/slices/cashEntrySlice";

const CashEntryForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const [entryType, setEntryType] = useState("receive");
  const [mode, setMode] = useState("cash");
  const [account, setAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [remark, setRemark] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const inputRef = useRef<HTMLInputElement>(null);
  const hasFetched = useRef(false);

  const {
    accounts,
    accountsLoading,
    accountsError,
    transactions,
    transactionsLoading,
    transactionsError,
  } = useAppSelector((state) => state.cashEntry) as {
    accounts: any;
    accountsLoading: boolean;
    accountsError: any;
    transactions: any;
    transactionsLoading: boolean;
    transactionsError: any;
  };
  useEffect(() => {
    if (!hasFetched.current) {
      dispatch(fetchAccounts({}));
      dispatch(fetchWalletTransactions({}));
      hasFetched.current = true;
    }
  }, [dispatch]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};
    if (!account) newErrors.account = "Account is required.";
    if (!amount || parseFloat(amount) <= 0)
      newErrors.amount = "Valid amount is required.";
    if (!remark) newErrors.remark = "Remark is required.";
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      try {
        const userId = localStorage.getItem("userId");
        if (!userId) {
          throw new Error("User ID not found in localStorage");
        }
        await dispatch(
          createCashEntry({
            entryType,
            cash_mode: mode,
            toAccountId: parseInt(account),
            amount: parseFloat(amount),
            remarks: remark,
            transactionDate: date,
          })
        ).unwrap();
        clearForm();
      dispatch(fetchWalletTransactions({}));
      } catch (error) {
        console.error("Failed to create cash entry:", error);
      }
    }
  };

  const clearForm = () => {
    // setcash("");
    setAccount("");
    setAmount("");
    setRemark("");
    setErrors({});
  };

  const openDatePicker = () => {
    inputRef.current?.showPicker?.();
    inputRef.current?.focus();
  };

  return (
    <>
      <div className="rounded-xl p-[1px] mx-auto max-w-2xl dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6">
        <div className="max-w-2xl w-full mx-auto p-4 rounded-xl bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))]  text-black dark:text-white shadow-l">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Entry Type */}
            <div className="grid grid-cols-12 items-center gap-2">
              <label className="col-span-3 text-sm font-medium">
                Entry Type
              </label>
              <div className="col-span-4 flex flex-wrap gap-4">
                {["receive", "payment"].map((type) => (
                  <label key={type} className="flex items-center gap-1 text-sm">
                    <input
                      type="radio"
                      name="entryType"
                      value={type}
                      checked={entryType === type}
                      onChange={() => setEntryType(type)}
                      className="accent-blue-500"
                    />
                    <span className="capitalize">{type}</span>
                  </label>
                ))}
              </div>
              <div className="col-span-5  flex flex-wrap gap-4">
                {["cash", "deposit", "sattlement"].map((type) => (
                  <label key={type} className="flex items-center gap-1 text-sm">
                    <input
                      type="radio"
                      name="mode"
                      value={type}
                      checked={mode === type}
                      onChange={() => setMode(type)}
                      className="accent-blue-500"
                    />
                    <span className="capitalize">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Mode */}
            {/* <div className="grid grid-cols-12 items-center gap-2">
          <label className="col-span-3 text-sm font-medium">Mode</label>
          <div className="col-span-6 flex flex-wrap gap-4">
           
          </div>
          <div className="col-span-3"></div>
        </div> */}

            {/* Cash Code */}
            {/* <div className="grid grid-cols-12 items-center gap-2">
                            <label className="col-span-3 text-sm font-medium">Cash Code</label>
                          
                            <div className="col-span-6 rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
                                <select
                                    value={cash}
                                    onChange={(e) => setcash(e.target.value)}
                                    className="w-full bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))]  text-black dark:text-white border border-gray-600 rounded-md py-2 px-3 text-sm"
                                >
                                    <option className='dark:text-black text-white' value="">Select</option>
                                    <option className='dark:text-black text-white' value="user1">AARAMDEV24</option>
                                    <option className='dark:text-black text-white' value="user2">AARAMDEV25</option>
                                </select>
                            </div>
                    
                            <div className="col-span-3 text-blue-400 text-xs whitespace-nowrap">25,588,074.77 Cr</div>
                        </div> */}

            {/* Date */}
            <div className="grid grid-cols-12 items-center gap-2">
              <label className="col-span-3 text-sm font-medium">Date</label>
              <div className="col-span-6  rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] relative">
                <input
                  type="date"
                  ref={inputRef}
                  value={date} // Add this to control the input
                  onChange={(e) => setDate(e.target.value)} // Add this to update the state
                  onClick={openDatePicker}
                  className="w-full bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))]  text-black dark:text-white border border-gray-600 rounded-md py-2 px-3 text-sm"
                />
                <div
                  onClick={openDatePicker}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 cursor-pointer"
                >
                  <CalendarIcon className="h-5 w-5" />
                </div>
              </div>
              <div className="col-span-3">
                <button
                  type="button"
                  className="text-blue-400 text-xs hover:underline"
                >
                  Show Entries
                </button>
              </div>
            </div>

            {/* Account */}
            <div className="grid grid-cols-12 items-center gap-2">
              <label className="col-span-3 text-sm font-medium">Account</label>
              <div className="col-span-6  ">
                <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
                  <select
                    value={account}
                    onChange={(e) => setAccount(e.target.value)}
                    className="w-full bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] text-black dark:text-white border border-gray-600 rounded-md py-2 px-3 text-sm"
                    disabled={accountsLoading}
                  >
                    <option className="dark:text-black text-white" value="">
                      Select User
                    </option>
                    {accountsLoading ? (
                      <option className="dark:text-black text-white" disabled>
                        Loading accounts...
                      </option>
                    ) : accountsError ? (
                      <option className="dark:text-black text-white" disabled>
                        Error loading accounts
                      </option>
                    ) : (
                      accounts?.data?.data?.map((acc: any) => (
                        <option
                          key={acc.id}
                          value={acc.id}
                          className="dark:text-black text-white"
                        >
                          {acc.accountcode}
                        </option>
                      ))
                    )}
                  </select>
                </div>
                {errors.account && (
                  <p className="text-red-400 text-xs mt-1">{errors.account}</p>
                )}
              </div>
              <div className="col-span-3 text-blue-400 text-xs whitespace-nowrap">
                1,23,456.00 Dr
              </div>
            </div>

            {/* Amount */}
            <div className="grid grid-cols-12 items-center gap-2">
              <label className="col-span-3 text-sm font-medium">Amount</label>
              <div className="col-span-6  ">
                <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter Amount"
                     onWheel={(e) => e.currentTarget.blur()}
                    className="w-full bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))]  text-black dark:text-white border border-gray-600 rounded-md py-2 px-3 text-sm appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                  />
                </div>
                {errors.amount && (
                  <p className="text-red-400 text-xs mt-1">{errors.amount}</p>
                )}
              </div>
              <div className="col-span-3"></div>
            </div>

            {/* Remarks */}
            <div className="grid grid-cols-12 items-center gap-2">
              <label className="col-span-3 text-sm font-medium">Remarks</label>
              <div className="col-span-6 ">
                <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
                  <textarea
                  
                    value={remark}
                    onChange={(e) => setRemark(e.target.value)}
                    placeholder="Enter Remark"
                    className="w-full bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))]  text-black dark:text-white border border-gray-600 rounded-md py-2 px-3 text-sm"
                  />
                </div>
                {errors.remark && (
                  <p className="text-red-400 text-xs mt-1">{errors.remark}</p>
                )}
              </div>
              <div className="col-span-3"></div>
            </div>

            {/* Buttons */}
            <div className="flex justify-center gap-4 pt-4">
              <button
                type="submit"
                className="bg-gradient-to-r from-[#6659b0] to-[#b4735b] text-white font-semibold px-6 py-2 rounded-md transition"
              >
                Save
              </button>
              <button
                type="button"
                onClick={clearForm}
                className="bg-gradient-to-r from-[#6659b0] to-[#b4735b] text-white font-semibold px-6 py-2 rounded-md transition"
              >
                Clear
              </button>
            </div>
          </form>
        </div>
      </div>
      <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] mt-6">
        <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] rounded-xl text-black dark:text-white shadow-lg border border-gray-300 dark:border-gray-600 ">
          <div className="overflow-x-auto rounded-lg shadow-lg bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] text-black dark:text-white">
            <table className="min-w-full text-sm text-left dark:text-white text-black">
              <thead className="border-b border-gray-400 dark:border-gray-600 bg-gray-100 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] text-xs uppercase">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    Account Name
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Type
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Transaction Date Time
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Amount
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Remarks
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Added By
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] p-6 rounded-xl text-black dark:text-white shadow-lg border border-gray-300 dark:border-gray-600">
                {transactionsLoading ? (
                  <tr>
                    <td colSpan={9} className="text-center py-6 text-gray-400">
                      Loading transactions...
                    </td>
                  </tr>
                ) : transactionsError ? (
                  <tr>
                    <td colSpan={9} className="text-center py-6 text-red-400">
                      Error loading transactions
                    </td>
                  </tr>
                ) : transactions.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="text-center py-6 text-gray-400">
                      No transactions available
                    </td>
                  </tr>
                ) : (
                  transactions?.data?.data?.transactions?.map((transaction:any) => (
                    <tr
                      key={transaction.id}
                      className="border-b border-gray-200 dark:border-gray-700"
                    >
                      <td className="px-4 py-3">
                        {transaction.toAccountName || "N/A"}
                      </td>
                      <td className="px-4 py-3">
                        {transaction.entryType || "N/A"}
                      </td>
                      <td className="px-4 py-3">
                        {transaction.transactionDate || "N/A"}
                      </td>
                      <td className="px-4 py-3">
                        {transaction.amount || "0.00"}
                      </td>
                      <td className="px-4 py-3">
                        {transaction.remarks || "N/A"}
                      </td>
                      <td className="px-4 py-3">
                        {transaction.createdByName || "N/A"}
                      </td>
                      <td className="px-4 py-3">
                        <button className="text-blue-400 hover:underline">
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default CashEntryForm;
