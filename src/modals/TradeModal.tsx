import { useState, useEffect } from 'react';
import { ChevronDown, X } from "lucide-react";

interface TradeModalProps {
    isOpen: boolean;
    onClose: () => void;
    action: 'buy' | 'sell';
    symbol: string;
    currentPrice: number;
    balance: number;
    onActionChange: (action: 'buy' | 'sell') => void;
}

const TradeModal = ({ isOpen, onClose, action, symbol, currentPrice, onActionChange }: TradeModalProps) => {
    const [quantity, setQuantity] = useState<string>("1");
    const [, setTotal] = useState<number>(currentPrice);
    const [orderType, setOrderType] = useState<'market' | 'limit'>('market');
    const [limitPrice, setLimitPrice] = useState<string>(currentPrice.toString());
    const [clientDropdownOpen, setClientDropdownOpen] = useState<boolean>(false);

    const actionColors = {
        buy: {
            bgGradient: "bg-gradient-to-br from-gray-300 to-gray-100 dark:from-gray-800 dark:to-gray-900",
            headerBg: "bg-gray-800 dark:bg-gray-900",
            text: "text-gray-300 dark:text-gray-200",
            buttonBg: "bg-gray-800 dark:bg-gray-700",
            buttonText: "text-white dark:text-gray-100",
            buttonHover: "hover:bg-gray-600 dark:hover:bg-gray-600",
            accent: "text-gray-300 dark:text-gray-200",
            border: "border-gray-700 dark:border-gray-600",
            inputFocus: "focus:border-gray-500 dark:focus:border-gray-400",
            selectedBg: "bg-gray-700 dark:bg-gray-600"
        },
        sell: {
            bgGradient: "bg-gradient-to-br from-red-300 to-red-100 dark:from-red-900 dark:to-red-700",
            headerBg: "bg-red-800 dark:bg-red-900",
            text: "text-red-300 dark:text-red-200",
            buttonBg: "bg-red-500 dark:bg-red-600",
            buttonText: "text-white dark:text-gray-100",
            buttonHover: "hover:bg-red-600 dark:hover:bg-red-700",
            accent: "text-red-300 dark:text-red-200",
            border: "border-red-700 dark:border-red-600",
            inputFocus: "focus:border-red-500 dark:focus:border-red-400",
            selectedBg: "bg-red-700 dark:bg-red-600"
        }
    };

    useEffect(() => {
        const qty = parseFloat(quantity) || 0;
        const price = orderType === 'market' ? currentPrice : parseFloat(limitPrice) || currentPrice;
        setTotal(qty * price);
    }, [quantity, currentPrice, orderType, limitPrice]);

    useEffect(() => {
        if (isOpen) {
            setQuantity("1");
            setOrderType('market');
            setLimitPrice(currentPrice.toString());
        }
    }, [isOpen, currentPrice]);

    const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setQuantity(value);
    };

    const handleLimitPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setLimitPrice(e.target.value);
    };

    const handleSubmit = () => {
        onClose();
    };

    const formatNumber = (num: number): string => {
        return num.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    if (!isOpen) return null;

    const currentColors = actionColors[action];

    return (
        
        <div className="fixed inset-0 flex items-end justify-center z-50 pb-10">
            {/* No backdrop - removed */}

            {/* Modal */}
            <div className={`relative w-full max-w-6xl max-h-[180vh] overflow-y-auto rounded-t-lg shadow-xl ${currentColors.bgGradient} transform transition-transform duration-300 ease-out translate-y-0`}>
                <div className={`${currentColors.headerBg} p-2 px-4 text-white font-bold flex justify-between items-center`}>
                    <span>{symbol} 27MAY2025</span>
                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-white hover:text-black hover:bg-opacity-20 dark:hover:text-white dark:hover:bg-black rounded transition-colors duration-200"
                        aria-label="Close modal"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Price Data Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-9 bg-gray-900 dark:bg-gray-950 text-white text-xs sm:text-sm">
                    <div className="col-span-1 bg-red-700 dark:bg-red-800 px-1 sm:px-3 py-2 text-center border border-gray-500 dark:border-gray-600">
                        <div className="text-white font-semibold">Bid Rate</div>
                        <div className="text-white">{formatNumber(currentPrice - 0.20)}</div>
                    </div>
                    <div className="col-span-1 bg-green-700 dark:bg-green-800 px-1 sm:px-3 py-2 text-center border border-gray-500 dark:border-gray-600">
                        <div className="text-white font-semibold">Ask Rate</div>
                        <div className="text-white">{formatNumber(currentPrice + 0.10)}</div>
                    </div>
                    <div className="col-span-1 bg-red-900 dark:bg-red-950 px-1 sm:px-3 py-2 text-center border border-gray-500 dark:border-gray-600">
                        <div className="text-white font-semibold">LTP</div>
                        <div className="text-white">{formatNumber(currentPrice - 0.10)}</div>
                    </div>
                    <div className="col-span-1 bg-gray-800 dark:bg-gray-900 px-1 sm:px-3 py-2 text-center border border-gray-500 dark:border-gray-600">
                        <div className="text-white font-semibold">Change %</div>
                        <div className="text-white">1.32%</div>
                    </div>
                    <div className="col-span-1 bg-gray-800 dark:bg-gray-900 px-1 sm:px-3 py-2 text-center border border-gray-500 dark:border-gray-600">
                        <div className="text-white font-semibold">Net Chg</div>
                        <div className="text-green-500 dark:text-green-400 flex justify-center items-center">
                            <span className="inline-block w-2 sm:w-3 h-2 sm:h-3">▲</span> 4.10
                        </div>
                    </div>
                    <div className="col-span-1 bg-gray-800 dark:bg-gray-900 px-3 py-2 text-center sm:hidden md:block border border-gray-500 dark:border-gray-600">
                        <div className="text-white font-semibold">High</div>
                        <div className="text-white">{formatNumber(currentPrice + 0.80)}</div>
                    </div>
                    <div className="col-span-1 bg-gray-800 dark:bg-gray-900 px-3 py-2 text-center sm:hidden md:block border border-gray-500 dark:border-gray-600">
                        <div className="text-white font-semibold">Low</div>
                        <div className="text-white">{formatNumber(currentPrice - 1.60)}</div>
                    </div>
                    <div className="col-span-1 bg-gray-800 dark:bg-gray-900 px-3 py-2 text-center sm:hidden md:block border border-gray-500 dark:border-gray-600">
                        <div className="text-white font-semibold">Open</div>
                        <div className="text-white">{formatNumber(currentPrice - 0.90)}</div>
                    </div>
                    <div className="col-span-1 bg-gray-800 dark:bg-gray-900 px-3 py-2 text-center sm:hidden md:block border border-gray-500 dark:border-gray-600">
                        <div className="text-white font-semibold">Close</div>
                        <div className="text-white">{formatNumber(currentPrice - 4.10)}</div>
                    </div>
                </div>

                {/* Trading Form */}
                <div className="p-2 sm:p-4">
                    <div className="flex flex-col lg:flex-row lg:items-center gap-3 sm:gap-4 mb-2 sm:mb-4">
                        {/* Buy/Sell Toggle */}
                        <div className="flex items-center gap-2 justify-center sm:justify-start">
                            <label className="inline-flex items-center cursor-pointer" onClick={() => onActionChange('buy')}>
                                <input
                                    type="radio"
                                    value="buy"
                                    className="sr-only peer"
                                    checked={action === 'buy'}
                                    onChange={() => { }}
                                />
                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${action === 'buy' ? 'border-gray-500 bg-gray-900 dark:border-gray-400 dark:bg-gray-800' : 'border-gray-500 dark:border-gray-400'}`}>
                                    {action === 'buy' && <div className="w-2 h-2 rounded-full bg-gray-500 dark:bg-gray-400"></div>}
                                </div>
                                <span className="ml-1 text-sm font-medium text-black dark:text-white">Buy</span>
                            </label>

                            <label className="inline-flex items-center cursor-pointer" onClick={() => onActionChange('sell')}>
                                <input
                                    type="radio"
                                    value="sell"
                                    className="sr-only peer"
                                    checked={action === 'sell'}
                                    onChange={() => { }}
                                />
                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${action === 'sell' ? 'border-red-500 bg-red-900 dark:border-red-400 dark:bg-red-800' : 'border-gray-500 dark:border-gray-400'}`}>
                                    {action === 'sell' && <div className="w-2 h-2 rounded-full bg-red-500 dark:bg-red-400"></div>}
                                </div>
                                <span className="ml-1 text-sm font-medium text-black dark:text-white">Sell</span>
                            </label>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 w-full">
                            {/* Order Type Dropdown */}
                            <div className="w-full">
                                <label className="block text-xs font-medium text-black dark:text-white mb-1">Order Type</label>
                                <div className="relative">
                                    <select
                                        className={`block w-full px-3 py-1 border ${currentColors.border} rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm appearance-none`}
                                        value={orderType}
                                        onChange={(e) => setOrderType(e.target.value as 'market' | 'limit')}
                                    >
                                        <option value="market">Market</option>
                                        <option value="limit">Limit</option>
                                    </select>
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 dark:text-gray-300">
                                        <ChevronDown className="h-4 w-4" />
                                    </div>
                                </div>
                            </div>

                            {/* Lot Input */}
                            <div className="w-full">
                                <label className="block text-xs font-medium text-black dark:text-white mb-1">Lot</label>
                                <input
                                    type="number"
                                    className={`w-full p-1 rounded border ${currentColors.border} text-gray-900 dark:text-white bg-white dark:bg-gray-800 text-sm`}
                                    value="1"
                                    min="1"
                                    readOnly
                                />
                            </div>

                            {/* Qty Input */}
                            <div className="w-full">
                                <label className="block text-xs font-medium text-black dark:text-white mb-1">Qty</label>
                                <input
                                    type="number"
                                    className={`w-full p-1 rounded border ${currentColors.border} text-gray-900 dark:text-white bg-white dark:bg-gray-800 text-sm`}
                                    value={quantity}
                                    onChange={handleQuantityChange}
                                    min="1"
                                />
                            </div>

                            {/* Price Input */}
                            <div className="w-full">
                                <label className="block text-xs font-medium text-black dark:text-white mb-1">Price</label>
                                <input
                                    type="number"
                                    className={`w-full p-1 rounded border ${currentColors.border} text-gray-900 dark:text-white bg-white dark:bg-gray-800 text-sm`}
                                    value={orderType === 'market' ? currentPrice : limitPrice}
                                    onChange={handleLimitPriceChange}
                                    readOnly={orderType === 'market'}
                                    step="0.01"
                                />
                            </div>

                            {/* Client Dropdown */}
                            <div className="w-full">
                                <label className="block text-xs font-medium text-black dark:text-white mb-1">Client</label>
                                <div className="relative">
                                    <div
                                        className={`block w-full px-3 py-1 border ${currentColors.border} rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm flex justify-between items-center cursor-pointer`}
                                        onClick={() => setClientDropdownOpen(!clientDropdownOpen)}
                                    >
                                        <span>Client 1</span>
                                        <ChevronDown className="h-4 w-4 text-gray-700 dark:text-gray-300" />
                                    </div>
                                    {clientDropdownOpen && (
                                        <div className={`absolute z-10 w-full mt-1 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border ${currentColors.border} rounded shadow-lg`}>
                                            <ul>
                                                <li className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer text-sm">Client 1</li>
                                                <li className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer text-sm">Client 2</li>
                                                <li className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer text-sm">Client 3</li>
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2 justify-center sm:justify-start mt-4 lg:mt-0">
                            <button
                                onClick={handleSubmit}
                                className={`py-1 px-4 rounded ${currentColors.buttonBg} ${currentColors.buttonText} font-medium text-sm ${currentColors.buttonHover}`}
                            >
                                Submit
                            </button>
                            <button
                                onClick={onClose}
                                className="py-1 px-4 rounded bg-red-500 dark:bg-red-600 text-white font-medium text-sm hover:bg-red-600 dark:hover:bg-red-700"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default TradeModal;