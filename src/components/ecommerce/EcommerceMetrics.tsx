import { useState, useEffect } from "react";

// Mock icons since we don't have the actual ones
const CloseIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
  </svg>
);

const PencilIconBorder = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
  </svg>
);

const ChevronDown = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const X = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m18 6-12 12" />
    <path d="m6 6 12 12" />
  </svg>
);

// Add custom CSS for the slide-up animation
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
            bgGradient: "bg-gradient-to-br from-blue-300 to-blue-100 dark:from-gray-800 dark:to-gray-900",
            headerBg: "bg-blue-800 dark:bg-gray-900",
            text: "text-blue-300 dark:text-gray-200",
            buttonBg: "bg-blue-800 dark:bg-gray-700",
            buttonText: "text-white dark:text-gray-100",
            buttonHover: "hover:bg-blue-600 dark:hover:bg-gray-600",
            accent: "text-blue-300 dark:text-gray-200",
            border: "border-blue-700 dark:border-blue-600",
            inputFocus: "focus:border-blue-500 dark:focus:border-blue-400",
            selectedBg: "bg-blue-700 dark:bg-gray-600"
        },
        sell: {
            bgGradient: "bg-gradient-to-br from-red-300 to-red-100 dark:from-red-500 dark:to-red-900",
            headerBg: "bg-red-800 dark:bg-red-800",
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
        <>
            <style>{slideUpStyles}</style>
            <div className="fixed inset-0 flex items-end justify-center z-50 pb-10">
                {/* Modal */}
                <div className={`relative w-full max-w-6xl max-h-[180vh] overflow-y-auto rounded-t-lg shadow-xl ${currentColors.bgGradient} animate-slide-up`}>
                    <div className={`${currentColors.headerBg} p-2 px-4 text-white font-bold flex justify-between items-center`}>
                        <span>{symbol} 27MAY2025</span>
                        <button
                            onClick={onClose}
                            className="p-1 hover:bg-black/20 dark:hover:bg-white/20 rounded transition-colors duration-200"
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
                            <div className="text-white">1.32</div>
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
                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${action === 'buy' ? 'border-blue-500 bg-blue-900 dark:border-blue-400 dark:bg-blue-800' : 'border-gray-500 dark:border-gray-400'}`}>
                                        {action === 'buy' && <div className="w-2 h-2 rounded-full bg-blue-500 dark:bg-blue-400"></div>}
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
                                            <span> Client 1</span>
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
        </>
    );
};

export default function EcommerceMetrics() {
  const defaultCards = [
    {
      symbol: "XAU/USD",
      bid: { price: 2471.56, change: "up" },
      ask: { price: 2488.56, change: "down" },
      high: 19.11,
      highVol: 29,
      low: 11.19,
      lowVol: 49,
    },
    {
      symbol: "ERU/USD",
      bid: { price: 2471.56, change: "down" },
      ask: { price: 2488.56, change: "up" },
      high: 19.11,
      highVol: 29,
      low: 11.19,
      lowVol: 49,
    },
    {
      symbol: "BTC/USD",
      bid: { price: 1.2810, change: "up" },
      ask: { price: 1.2825, change: "down" },
      high: 1.30,
      highVol: 14,
      low: 1.25,
      lowVol: 27,
    },
  ];
  const symbolOptions = ["XAU/USD", "ERU/USD", "BTC/USD", "ETH/USD", "GBP/USD"];

  const [cards, setCards] = useState(defaultCards);
  const [isEditing, setIsEditing] = useState(false);
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalAction, setModalAction] = useState<'buy' | 'sell'>('buy');
  const [selectedSymbol, setSelectedSymbol] = useState('');
  const [selectedPrice, setSelectedPrice] = useState(0);

  const handleSymbolChange = (index: number, newSymbol: string) => {
    const updated = [...cards];
    updated[index].symbol = newSymbol;
    setCards(updated);
  };

  const handleTradeClick = (action: 'buy' | 'sell', symbol: string, price: number) => {
    setModalAction(action);
    setSelectedSymbol(symbol);
    setSelectedPrice(price);
    setIsModalOpen(true);
  };

  const handleModalActionChange = (action: 'buy' | 'sell') => {
    setModalAction(action);
  };

  return (
    <>
    <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
      <div className="rounded-2xl border border-gray-200 bg-white p-3 dark:border-[#2d2d2d] dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))]">
        <div className="flex justify-end mb-1">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="p-0 mb-2 text-lg text-[#7592ff] bg-transparent border-b border-[#7592ff] flex items-center gap-1 dark:text-[#f2f2f2] dark:border-b dark:border-[#f2f2f2]"
          >
            {isEditing ? "Done" : (
              <>
                Edit
                <PencilIconBorder className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
        
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-[#e4d9fd] border border-gray-200 dark:border-[#1c1c1c] dark:bg-[#000000] p-4 rounded-xl relative text-sm text-gray-800 dark:text-white/90"
            >
              <div className="flex justify-between items-center mb-2 font-bold">
                {isEditing ? (
                  <select
                    className="bg-white  border border-gray-300 dark:border-[#1c1c1c] rounded p-1 text-sm dark:bg-black"
                    value={card.symbol}
                    onChange={(e) => handleSymbolChange(index, e.target.value)}
                  >
                    {symbolOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span>{card.symbol}</span>
                )}
                <button
                  className="text-gray-600 text-[15px] leading-[0] rounded-[5px] border border-[#c0b7d4] bg-[#e4d9fd] dark:border-[#2d2d2d] linear-gradient(to right, rgb(10,10,10), rgb(14,14,15), rgba(5,5,5,0.86)) dark:text-[#fff] dark:bg-[#000000] hover:text-gray-800 dark:hover:text-white font-bold text-lg"
                  title="Close"
                >
                  <CloseIcon className="fill-gray-500 dark:fill-gray-400 size-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 font-semibold mb-1">
                <span className="text-blue-600 dark:text-blue-400 text-left">Bid</span>
                <span className="text-red-500 dark:text-red-400 text-left">Ask</span>
              </div>

              <div className="grid grid-cols-2 gap-2 font-bold text-lg mb-1">
                <span className="text-left">{card.bid.price}</span>
                <span className="text-left">{card.ask.price}</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 dark:text-gray-400 mb-1">
                <span>H: {card.high} ({card.highVol})</span>
                <span>L: {card.low} ({card.lowVol})</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 dark:text-gray-400">
                <div
                  className={`text-left font-semibold ${card.bid.change === "up"
                    ? "text-green-600 dark:text-green-400"
                    : "text-red-500 dark:text-red-400"
                    }`}
                >
                  {card.bid.price} {card.bid.change === "up" ? "▲" : "▼"}
                </div>
                <div
                  className={`text-left font-semibold ${card.ask.change === "up"
                    ? "text-green-600 dark:text-green-400"
                    : "text-red-500 dark:text-red-400"
                    }`}
                >
                  {card.ask.price} {card.ask.change === "up" ? "▲" : "▼"}
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <button 
                  className="flex-1 bg-[#04d3d3] text-white hover:bg-[#7eeded] dark:bg-green-600 dark:text-white py-3 rounded  dark:hover:bg-green-700 transition-colors"
                  onClick={() => handleTradeClick('buy', card.symbol, card.bid.price)}
                >
                  Buy
                </button>
                <button 
                  className="flex-1 bg-[#C43B5C] text-white dark:bg-red-600 dark:text-white py-3  rounded hover:bg-red-300 dark:hover:bg-red-700 transition-colors"
                  onClick={() => handleTradeClick('sell', card.symbol, card.ask.price)}
                >
                  Sell
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>

      {/* Trade Modal */}
      <TradeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        action={modalAction}
        symbol={selectedSymbol}
        currentPrice={selectedPrice}
        balance={10000} // Mock balance
        onActionChange={handleModalActionChange}
      />
    </>
  );
}