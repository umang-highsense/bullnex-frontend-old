import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
// import Select from "react-select";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchWatchList } from "../store/apiThunks";
import { addOrder } from "../store/slices/orderSlice";
import { socketService, StockData } from "../components/api/socketApi";

interface TradeOrderModalProps {
  onClose: () => void;
  selectedSymbol: string;
  selectedPrice: number;
  action: "buy" | "sell";
  rowData: any | null;
  onTradeComplete?: (script?: any) => void;
}

export type OrderType = "BUY" | "SELL";
export type OrderMode = any;

export interface OrderPayload {
  user_id: number;
  symbol: string;
  quantity: number;
  order_type: OrderType;
  order_mode: OrderMode;
  limit_price?: number;
}

// interface OptionType {
//   label: string;
//   value: string;
// }

// const customStyles = {
//   control: (provided: any) => ({
//     ...provided,
//     backgroundColor: "#3a0000",
//     color: "white",
//     borderColor: "#3a0000",
//   }),
//   menu: (provided: any) => ({
//     ...provided,
//     color: "white",
//     backgroundColor: "#3a0000",
//   }),
//   option: (provided: any, state: any) => ({
//     ...provided,
//     backgroundColor: state.isFocused ? "#3a0000" : "darkred",
//     color: "white",
//     cursor: "pointer",
//   }),
//   singleValue: (provided: any) => ({
//     ...provided,
//     color: "white",
//   }),
// };

const TradeOrderModal: React.FC<TradeOrderModalProps> = ({
  onClose,
  selectedSymbol,
  selectedPrice,
  action,
  rowData: initialRowData,
  onTradeComplete,
}) => {
  const dispatch = useAppDispatch();
  const { data: watchListData } = useAppSelector((state) => state.api);
  const watchList = watchListData?.data?.data || [];


  // const selectedInitialOption = watchList.find(
  //   (item: any) => item.tradingsymbol === selectedSymbol
  // );

  const [side, setSide] = useState<"buy" | "sell">(action);
  // const [market, setMarket] = useState<string | null>(
  //   initialRowData?.Token?.toString() || selectedSymbol || null
  // );
  const [market, setMarket] = useState("MARKET");
  console.log("🚀 ~ TradeOrderModal ~ market:", market)
  const [lot, setLot] = useState(1);
  const [qty, setQty] = useState(initialRowData?.LotSize || 0);
  const [price, setPrice] = useState(initialRowData?.LTP || selectedPrice || 0);
  const [client, setClient] = useState("");
  const [rowData, setRowData] = useState(initialRowData); // Local state for row data

  // Calculate the lot size
  const lotSize = rowData?.LotSize || 5000;

  // Effect to update qty when lot changes
  useEffect(() => {
    setQty(lot * lotSize);
  }, [lot, lotSize]);

  // Effect to subscribe to socket updates
  useEffect(() => {
    if (!rowData?.Token) return;

    const instrumentToken = Number(rowData.Token);
    if (isNaN(instrumentToken)) return;

    // Connect to socket if not already connected
    if (!socketService.isConnected()) {
      socketService.connect();
    }

    // Subscribe to this instrument
    socketService.subscribeStocks([instrumentToken], () => {});

    // Set up update handler
    const handleStockUpdate = (data: StockData) => {
      if (data.instrument_token === instrumentToken) {
        setRowData((prev: any) => ({
          ...prev,
          LTP: data.last_price,
          "Bid Rate": data.depth?.buy?.[0]?.price,
          "Ask Rate": data.depth?.sell?.[0]?.price,
          "Change(%)": data.change ? `${data.change.toFixed(2)}%` : "0%",
          "Net Change": (data.last_price - (data.ohlc?.close || 0)).toFixed(2),
          High: data.ohlc?.high,
          Low: data.ohlc?.low,
          Open: data.ohlc?.open,
          Close: data.ohlc?.close,
          Volume: data.volume_traded,
          "Last Trade Time": data.last_trade_time,
        }));
      }
    };

    socketService.onStockPriceUpdate(handleStockUpdate);

    return () => {
      // Unsubscribe when component unmounts
      // socketService.unsubscribeStocks([instrumentToken], () => {});
      // socketService.offStockPriceUpdate(handleStockUpdate);
    };
  }, [rowData?.Token]);

  // const marketOptions: OptionType[] = watchList.map((watch: any) => ({
  //   value: watch.instrument_token?.toString() || watch.Token?.toString(),
  //   label: `${watch.tradingsymbol || watch.Name} (${watch.Exchange || "NSE"})`,
  // }));

  // const selectedOption = marketOptions.find(
  //   (opt) => opt.value === (rowData?.Token?.toString() || market)
  // );

const handleSubmit = () => {
  if (!market) {
    console.error("No market selected");
    return;
  }

  // Find the selected script from watchlist
  const selectedScript = watchList.find((item: any) => {
    // Match by either Token or instrument_token, whichever is available
    const itemToken = item.Token?.toString() || item.instrument_token?.toString();
    return itemToken && (item.tradingsymbol === selectedSymbol || itemToken === rowData?.Token?.toString());
  });

  if (!selectedScript) {
    console.error("No script found for the selected market");
    return;
  }

  // Get the instrument token (priority to Token field, then instrument_token)
  const symbol = selectedScript.Token?.toString() || selectedScript.instrument_token?.toString();
  
  if (!symbol) {
    console.error("No instrument token found for the selected script");
    return;
  }

  const userId = localStorage.getItem("userId");

  // Prepare the base order payload
  const orderPayload: OrderPayload = {
    user_id: Number(userId),
    symbol: symbol, // This should be the instrument token as string
    quantity: qty,
    order_type: side.toUpperCase() as "BUY" | "SELL",
    order_mode: market,
  };

  // Add limit price if it's a LIMIT order
  if (orderPayload.order_mode === "LIMIT") {
    orderPayload.limit_price = price;
  }

  console.log("Submitting order:", orderPayload);

  dispatch(addOrder(orderPayload))
    .unwrap()
    .then(() => {
      if (onTradeComplete) {
        onTradeComplete();
      }
      onClose();
    })
    .catch((error) => {
      console.error("Order failed:", error);
    });
};

  const marketData = [
    { label: "Bid Rate", value: rowData?.["Bid Rate"] || "N/A" },
    { label: "Ask Rate", value: rowData?.["Ask Rate"] || "N/A" },
    { label: "LTP", value: rowData?.LTP || "N/A" },
    { label: "Change(%)", value: rowData?.["Change(%)"] || "0%" },
    { label: "Net Change", value: rowData?.["Net Change"] || "0" },
    { label: "High", value: rowData?.High || "N/A" },
    { label: "Low", value: rowData?.Low || "N/A" },
    { label: "Open", value: rowData?.Open || "N/A" },
    { label: "Close", value: rowData?.Close || "N/A" },
  ];

  useEffect(() => {
    dispatch(fetchWatchList({}));
  }, [dispatch]);

  return (
    <div className="fixed inset-0 bg-black/20 flex justify-center items-center z-50 px-4">
      <div
        className={`w-full max-w-5xl text-white rounded-lg p-6 relative transition-all duration-300 ${
          side === "buy" ? "bg-green-900" : "bg-red-900"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">
            {rowData?.Script || selectedSymbol || "Symbol"}{" "}
            <span className="text-sm">28MAR2025</span>
          </h2>
          <button onClick={onClose}>
            <X className="w-6 h-6 hover:text-red-400" />
          </button>
        </div>

        {/* Buy/Sell Toggle */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
          <label
            className={`flex items-center gap-2 px-3 py-1 rounded cursor-pointer ${
              side === "buy" ? " text-blue-300 font-semibold" : "text-white"
            }`}
          >
            <input
              type="radio"
              name="side"
              checked={side === "buy"}
              onChange={() => setSide("buy")}
              className="accent-blue-500"
            />
            <span>Buy</span>
          </label>

          <label
            className={`flex items-center gap-2 px-3 py-1 rounded cursor-pointer ${
              side === "sell" ? " text-red-300 font-semibold" : "text-white"
            }`}
          >
            <input
              type="radio"
              name="side"
              checked={side === "sell"}
              onChange={() => setSide("sell")}
              className="accent-red-500"
            />
            <span>Sell</span>
          </label>
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5
         gap-4 mb-6">
          {/* <div>
           <label className="block text-xs font-medium text-black dark:text-white mb-1">Order Type</label>

          <Select
            options={marketOptions}
            styles={{
              ...customStyles,
              control: (provided) => ({
                ...provided,
                backgroundColor: "#3a0000",
                color: "white",
                borderColor: "#3a0000",
                pointerEvents: "none", // Disables all mouse interactions
              }),
              dropdownIndicator: () => ({ display: "none" }), // Hides the dropdown arrow
              indicatorSeparator: () => ({ display: "none" }), // Hides the separator
            }}
            value={selectedOption}
            onChange={() => {}} // Empty function to prevent changes
            placeholder="Select Market"
            isSearchable={false} // Disables searching
            menuIsOpen={false} // Ensures the menu never opens
          />
          </div> */}
              <div>
          <label className="block text-xs font-medium text-black dark:text-white mb-1">Order Type</label>
          <select
            value={market}
            onChange={(e) => setMarket(e.target.value)}
            className="bg-[#3a0000] text-white px-3 py-2 rounded-md w-full"
          >
            <option value="LIMIT">Limit</option>
            <option value="MARKET">Market</option>
         
          </select>
          </div>
          <div>
          <label className="block text-xs font-medium text-black dark:text-white mb-1">Lot</label>
          <input
            type="number"
            value={lot}
            onChange={(e) => setLot(Number(e.target.value))}
            className="bg-[#3a0000] text-white px-3 py-2 rounded-md w-full
            "
            placeholder="Lot"
            min="1"
          />
          </div>
          <div>
            <label className="block text-xs font-medium text-black dark:text-white mb-1">Quantity</label>
          <input
            type="number"
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            className="bg-[#3a0000] text-white px-3 py-2 rounded-md w-full"
            placeholder="Qty"
            readOnly // Make it read-only if you want to prevent manual changes
          />
          </div>
          <div>
          <label className="block text-xs font-medium text-black dark:text-white mb-1">Price</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="bg-[#3a0000] text-white px-3 py-2 rounded-md w-full"
            placeholder="Price"
          />
          </div>
        <div>
          <label className="block text-xs font-medium text-black dark:text-white mb-1">Client</label>
          <select
            value={client}
            onChange={(e) => setClient(e.target.value)}
            className="bg-[#3a0000] text-white px-3 py-2 rounded-md w-full"
          >
            <option value="">Client</option>
            <option value="Client1">Client1</option>
            <option value="Client2">Client2</option>
          </select>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <button
            onClick={handleSubmit}
            className="bg-blue-500 dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b] hover:bg-blue-600 text-white px-6 py-2 rounded-md w-full sm:w-auto"
          >
            Submit
          </button>
          <button
            onClick={onClose}
            className="border border-black-500 hover:dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b] hover:text-white text-blue-300 px-6 py-2 rounded-md w-full sm:w-auto"
          >
            Cancel
          </button>
        </div>

        {/* Market Data */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-9 gap-2 text-sm text-white text-center">
          {marketData.map((item, idx) => (
            <div
              key={idx}
              className={`border border-white px-3 py-2 flex flex-col justify-center ${
                item.label === "Ask Rate" ? "bg-[#1a1d5d]" : "bg-[#7a0000]"
              }`}
            >
              <div className="font-semibold border-b border-white pb-1">
                {item.label}
              </div>
              <div className="pt-1">{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TradeOrderModal;