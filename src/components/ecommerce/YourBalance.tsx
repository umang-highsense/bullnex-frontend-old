import { useState } from "react";
import PriceRangeSlider from "../form/PriceRangeSlider";
import TradeModal from "../../modals/TradeModal"; // Adjust path as needed
// import { PencilIconBorder } from "../../icons";
import ScriptListModal from "../../modals/ScriptListModal";

// Add the slide-up animation styles
const slideUpStyles = `
  @keyframes slide-up {
    from {
      transform: translateY(100%);
    }
    to {
      transform: translateY(0);
    }
  }
  
  .animate-slide-up {
    animation: slide-up 0.3s ease-out;
  }
`;

const YourBalance = () => {
    const [orderType, setOrderType] = useState<"Market" | "Limit">("Market");
    const [qty, setQty] = useState<number>(125);
    const [lotSize, setLotSize] = useState<number>(1);
    const [price, setPrice] = useState<number>(5125.01);

    // Modal state
    const [isTradeModalOpen, setIsTradeModalOpen] = useState<boolean>(false);
    const [tradeAction, setTradeAction] = useState<'buy' | 'sell'>('buy');
    const [isScriptModalOpen, setIsScriptModalOpen] = useState(false);
    const [selectedScript, setSelectedScript] = useState("ABB");
    const scripts = ["ABB", "NIFTY", "BANKNIFTY", "FINNIFTY", "MIDCPNIFTY"]; // Your script list



    // Trading data
    const symbol = "ABB";
    const currentPrice = 5125.01;
    const balance = 132832.89;

    // const handleBuyClick = () => {
    //     setTradeAction('buy');
    //     setIsTradeModalOpen(true);
    // };

    // const handleSellClick = () => {
    //     setTradeAction('sell');
    //     setIsTradeModalOpen(true);
    // };

    const handleCloseModal = () => {
        setIsTradeModalOpen(false);
    };

    const handleActionChange = (action: 'buy' | 'sell') => {
        setTradeAction(action);
    };

    return (
        <>
            {/* Inject CSS styles */}
            <style>{slideUpStyles}</style>
            <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">

                <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-[#2d2d2d] dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] md:p-6">
                    <div className="text-center leading-tight">
                        <div className="text-theme-xs text-gray-500 dark:text-gray-400">
                            Your Balance
                        </div>
                        <div className="text-3xl font-bold text-gray-900 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b] leading-snug">
                            $132,832.89
                        </div>
                    </div>

                    <div className="mt-6 space-y-1.5 text-theme-sm text-gray-700 dark:text-gray-300">
                        <div className="flex justify-between leading-tight">
                            <span>Balance:</span>
                            <span>1,000.00 USD</span>
                        </div>
                        <div className="flex justify-between leading-tight">
                            <span>Net Equity:</span>
                            <span>839.00 USD</span>
                        </div>
                        <div className="flex justify-between leading-tight">
                            <span>Total Margin:</span>
                            <span>2.34</span>
                        </div>
                        <div className="flex justify-between leading-tight">
                            <span>Free Margin:</span>
                            <span>837.00 USD</span>
                        </div>
                        <div className="flex justify-between leading-tight">
                            <span>Margin Level (%):</span>
                            <span>21,568.58 USD</span>
                        </div>
                    </div>

                    <div className="mt-4 text-sm text-blue-600 dark:text-[#f1f1f1] dark:text-underline text-center cursor-pointer leading-snug">
                        <a href="#">
                            Transaction fees: <span className="font-medium">1%</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* Dark mode enabled second section */}
            <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
                <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-[#2d2d2d] dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))]  md:p-6">
                    {/* Header */}
                    {/* <div className="flex justify-end items-center mb-4">
                        <button
                            onClick={() => setIsScriptModalOpen(true)}
                            className="p-0 mb-2 text-lg text-[#7592ff] bg-transparent border-b border-[#7592ff] flex items-center gap-1 dark:text-[#f2f2f2] dark:border-[#f2f2f2]"
                        >
                            Edit <PencilIconBorder className="w-5 h-5" />
                        </button>
                    </div> */}
                    <div className="flex justify-between items-center">

                        <div>
                            {/* Dropdown Select */}
                            <div>
                                <select
                                    value={selectedScript}
                                    onChange={(e) => setSelectedScript(e.target.value)}
                                    className="text-xl font-bold text-[#4c3aff] dark:text-[#aabbbf] dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))]  outline-none"
                                >
                                    {scripts.map((script) => (
                                        <option
                                            key={script}
                                            value={script}
                                            className="text-black dark:text-white bg-white dark:bg-[#1a1a1a]"
                                        >
                                            {script}
                                        </option>
                                    ))}
                                </select>
                            </div>


                            {/* Static Date/Info */}
                            <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">27MAR2025 (0)</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className="text-sm text-gray-500 dark:text-gray-400">LTP:</span>
                            <span className="text-lg font-bold text-[#4c3aff] ml-1 dark:text-[#aabbbf]">
                                {currentPrice.toFixed(2)}
                            </span>
                        </div>
                    </div>


                    {/* Tabs */}
                    <div className="mt-4 flex space-x-2">
                        <button
                            className={`flex-1 py-2 rounded-md font-medium text-sm border border-gray-100 ${orderType === "Market"
                                ? "bg-[#4c3aff] text-white dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b]"
                                : "bg-white text-black border border-gray-300 dark:bg-transparent dark:text-gray-300 dark:border-[#3e3e3e]"
                                }`}
                            onClick={() => setOrderType("Market")}
                        >
                            Market
                        </button>
                        <button
                            className={`flex-1 py-2 rounded-md font-medium text-sm border border-gray-100 ${orderType === "Limit"
                                ? "bg-[#4c3aff] text-white dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b]"
                                : "bg-white text-black border border-gray-300 dark:bg-transparent dark:text-gray-300 dark:border-[#3e3e3e]"
                                }`}
                            onClick={() => setOrderType("Limit")}
                        >
                            Limit
                        </button>
                    </div>

                    {/* Form Inputs */}
                    <div className="mt-4 space-y-3">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block mb-1 text-gray-700 dark:text-gray-300 font-medium" htmlFor="qty">
                                    Qty
                                </label>
                                <input
                                    id="qty"
                                    type="number"
                                    value={qty}
                                    onChange={(e) => setQty(Number(e.target.value))}
                                    placeholder="Qty"
                                    className="w-full bg-[#e9dfff] dark:bg-white/[0.06]  p-2 rounded-md text-left text-lg font-semibold dark:text-white"
                                />
                            </div>

                            <div>
                                <label className="block mb-1 text-gray-700 dark:text-gray-300 font-medium" htmlFor="lotSize">
                                    Lot Size
                                </label>
                                <input
                                    id="lotSize"
                                    type="number"
                                    value={lotSize}
                                    onChange={(e) => setLotSize(Number(e.target.value))}
                                    placeholder="Lot Size"
                                    className="w-full bg-[#e9dfff] dark:bg-white/[0.06] p-2 rounded-md text-left text-lg font-semibold dark:text-white"
                                />
                            </div>
                        </div>

                        {orderType === "Limit" && (
                            <div>
                                <label className="block mb-1 text-gray-700 dark:text-gray-300 font-medium" htmlFor="price">
                                    Price
                                </label>
                                <input
                                    id="price"
                                    type="number"
                                    value={price}
                                    onChange={(e) => setPrice(Number(e.target.value))}
                                    placeholder="Price"
                                    className="w-full bg-[#e9dfff] dark:bg-white/[0.06] p-2 rounded-md text-left text-lg font-semibold dark:text-white "
                                />
                            </div>
                        )}
                    </div>

                    {/* Pricing Summary */}
                    <div className="grid grid-cols-2 gap-3 text-sm mt-5 text-gray-700 dark:text-gray-300 mb-10">
                        <p>
                            Max limit: <strong>0</strong>
                        </p>
                        <p>
                            Position limit: <strong>{qty}</strong>
                        </p>
                        <p>
                            Bid: <strong>125</strong>
                        </p>
                        <p>
                            Ask:{" "}
                            <strong className="text-[#4c3aff] dark:text-[#aabbbf]">5,125.01</strong>
                        </p>
                        <p>
                            Low: <strong>5,175.00</strong>
                        </p>
                        <p>
                            High: <strong>5,175.00</strong>
                        </p>
                        <p>
                            Change %: <strong className="text-green-600">+1.25%</strong>
                        </p>
                        <p>
                            Net Change: <strong>+62.50</strong>
                        </p>
                        <p>
                            Open: <strong>4,999.00</strong>
                        </p>
                        <p>
                            Close: <strong>4,624.22</strong>
                        </p>
                    </div>

                    <PriceRangeSlider isLimit={orderType === "Limit"} />

                    {/* Action Buttons */}
                    <div className="flex justify-between mt-6">
                        <button
                            className="flex-1 mr-2 py-2 rounded-md border bg-[#C43B5C] text-white font-bold hover:bg-[#f0819b] dark:hover:bg-red-900/20 transition-colors"
                            onClick={() => { }}//handleSellClick
                        >
                            Sell
                        </button>
                        <button
                            className="flex-1 ml-2 py-2 rounded-md border bg-[#04d3d3] text-white font-bold hover:bg-[#7eeded] dark:hover:bg-green-900/20 transition-colors"
                            onClick={() => { }}//handleBuyClick
                        >
                            Buy
                        </button>
                    </div>
                </div>
            </div>

            {/* Trade Modal */}
            <TradeModal
                isOpen={isTradeModalOpen}
                onClose={handleCloseModal}
                action={tradeAction}
                symbol={symbol}
                currentPrice={currentPrice}
                balance={balance}
                onActionChange={handleActionChange}
            />
            <ScriptListModal
                isOpen={isScriptModalOpen}
                onClose={() => setIsScriptModalOpen(false)}
                onSelectScript={setSelectedScript}
            />
        </>
    );
};

export default YourBalance;