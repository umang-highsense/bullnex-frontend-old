import React, { useState, useRef } from 'react';
import { CalendarIcon } from '@heroicons/react/24/outline';
import 'react-datepicker/dist/react-datepicker.css';

const TransactionForm: React.FC = () => {
    const [type, setType] = useState<'receive' | 'payment'>('receive');
    const [fromAccount, setFromAccount] = useState('');
    const [toAccount, setToAccount] = useState('');
    const [date, setDate] = useState('');
    const [amount, setAmount] = useState('');
    const [remark, setRemark] = useState('');
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [submitted, setSubmitted] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const getInputClass = (value: string) =>
        `w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-md py-2 pl-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500 appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield ${submitted && !value ? 'border-red-500' : 'border-gray-600'
        }`;

    const openDatePicker = () => {
        inputRef.current?.showPicker?.(); // modern browsers
        inputRef.current?.focus();        // fallback
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);

        const newErrors: { [key: string]: string } = {};
        if (!fromAccount) newErrors.fromAccount = "From Account is required.";
        if (!toAccount) newErrors.toAccount = "To Account is required.";
        if (!date) newErrors.date = "Date is required.";
        if (!amount || parseFloat(amount) <= 0) newErrors.amount = "Valid amount is required.";
        if (!remark) newErrors.remark = "Remark is required.";

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            const data = { type, fromAccount, toAccount, date, amount, remark };
            console.log('Submitted Data:', data);
            alert("Form submitted successfully!");
            handleClear();
        }
    };

    const handleClear = () => {
        setFromAccount('');
        setToAccount('');
        setDate('');
        setAmount('');
        setRemark('');
        setErrors({});
        setSubmitted(false);
    };

    return (
        <>
            <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] max-w-2xl mx-auto ">
                <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] rounded-xl text-black dark:text-white p-6  max-w-2xl w-full mx-auto space-y-4 shadow-lg">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Type */}
                        <div className="flex gap-2" >
                            <label className="block w-40 font-medium mb-2">Type</label>
                            <div className="flex gap-6">
                                <label className="flex items-center gap-2">
                                    <input
                                        type="radio"
                                        checked={type === 'receive'}
                                        onChange={() => setType('receive')}
                                        className="capitalize"
                                    />
                                    Receive
                                </label>
                                <label className="flex items-center gap-2">
                                    <input
                                        type="radio"
                                        checked={type === 'payment'}
                                        onChange={() => setType('payment')}
                                        className="capitalize"
                                    />
                                    Payment
                                </label>
                            </div>
                        </div>

                        {/* Account From */}
                        <div className="flex gap-2">
                            <label className="block w-40 text-sm mb-1">Account From<span className="text-red-500"> *</span></label>
                            <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] w-full">
                                <input
                                    type="text"
                                    
                                    placeholder="Select From Account"
                                    value={fromAccount}
                                    onChange={(e) => setFromAccount(e.target.value)}
                                    className={getInputClass(fromAccount)}
                                />
                               
                            </div>
                             {submitted && errors.fromAccount && (
                                    <div className="text-red-500 text-xs mt-1">{errors.fromAccount}</div>
                                )}
                        </div>

                        {/* Account To */}
                        <div className="flex gap-2">
                            <label className="block w-40 text-sm mb-1">Account To<span className="text-red-500"> *</span></label>
                             <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] w-full">
                            <input
                                type="text"
                                
                                placeholder="Select To Account"
                                value={toAccount}
                                onChange={(e) => setToAccount(e.target.value)}
                                className={getInputClass(toAccount)}
                            />
                            </div>
                            {submitted && errors.toAccount && (
                                <div className="text-red-500 text-xs mt-1">{errors.toAccount}</div>
                            )}
                        </div>

                        {/* Date */}
                        <div className="flex gap-2 w-full">
                            <label className="block w-40 text-sm font-medium mb-1 ">Date</label>
                            <div className=' w-full flex'>
                                <div className="relative w-full">
                                    <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
                                        <input
                                            type="date"
                                            ref={inputRef}
                                            placeholder="dd-mm-yyyy"
                                            value={date}
                                            onChange={e => setDate(e.target.value)}
                                            onClick={openDatePicker}
                                            className="custom-date-input block w-full bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-500 dark:border-[#2d2d2d] rounded-md py-2 pl-3 pr-10 text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                        />
                                    </div>

                                    <div
                                        onClick={openDatePicker}
                                        className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer text-gray-400 "
                                    >
                                        <CalendarIcon className="h-5 w-5" />
                                    </div>
                                </div>
                                <button type="button" className="text-blue-400 text-sm hover:underline">Show Entries</button>
                            </div>
                            {submitted && errors.date && (
                                <div className="text-red-500 text-xs mt-1">{errors.date}</div>
                            )}
                        </div>

                        {/* Amount */}
                        <div className="flex gap-2">
                            <label className="block w-40 text-sm mb-1 ">Amount<span className="text-red-500"> *</span></label>
                             <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] w-full">
                            <input
                                type="number"
                                placeholder="Enter Amount"
                                
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                className={getInputClass(amount)}
                                onWheel={(e) => e.currentTarget.blur()}
                            />
                            </div>
                            {submitted && errors.amount && (
                                <div className="text-red-500 text-xs mt-1">{errors.amount}</div>
                            )}
                        </div>

                        {/* Remarks */}
                        <div className="flex gap-2">
                            <label className="block w-40 text-sm mb-1">Remarks<span className="text-red-500"> *</span></label>
                             <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] w-full">
                            <textarea
                                placeholder="Enter Remark"
                                
                                value={remark}
                                onChange={(e) => setRemark(e.target.value)}
                                className={getInputClass(remark)}
                            />
                            </div>
                            {submitted && errors.remark && (
                                <div className="text-red-500 text-xs mt-1">{errors.remark}</div>
                            )}
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                            <button
                                type="submit"
                                className="bg-gradient-to-r from-[#6659b0] to-[#b4735b] text-white px-6 py-2 rounded-md font-medium w-full sm:w-auto"
                            >
                                Save
                            </button>
                            <button
                                type="button"
                                onClick={handleClear}
                                className="bg-gradient-to-r from-[#6659b0] to-[#b4735b] text-white px-6 py-2 rounded-md font-medium w-full sm:w-auto"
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
                                    <th scope="col" className="px-4 py-3">Form Account</th>
                                    <th scope="col" className="px-4 py-3">To Account</th>
                                    <th scope="col" className="px-4 py-3">Date</th>
                                    <th scope="col" className="px-4 py-3">Type</th>
                                    <th scope="col" className="px-4 py-3">Amount</th>
                                    <th scope="col" className="px-4 py-3">Remarks</th>
                                    <th scope="col" className="px-4 py-3">IP Address</th>
                                    <th scope="col" className="px-4 py-3">Added By</th>
                                    <th scope="col" className="px-4 py-3">Action</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] p-6 rounded-xl text-black dark:text-white shadow-lg border border-gray-300 dark:border-gray-600">
                                {/* Empty row example */}
                                <tr>
                                    <td colSpan={9} className="text-center py-6 text-gray-400">
                                        No data available
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
};

export default TransactionForm;
