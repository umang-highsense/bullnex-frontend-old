import React, { useState } from "react";
import CommonTabs from "../common/CommonTabs";
import CommonDataTable from "../form/CommonDataTable";
import { useTheme } from "../../context/ThemeContext";

// Generic data interface for table rows
interface TradeData {
  [key: string]: any;
}

interface Tab {
  label: string;
  key: string;
}

interface Column {
  name: string;
  selector: (row: TradeData) => string;
  sortable?: boolean;
  wrap?: boolean;
  right?: boolean;
}

// Tab list
const tabs: Tab[] = [
  { label: "Latest Trades", key: "latest" },
  { label: "Pending Orders", key: "pending" },
  { label: "Rejection Logs", key: "rejection" },
  { label: "M&M Alerts", key: "mm" },
  { label: "Auto Square Off List", key: "auto" },
  { label: "Alerts", key: "alerts" },
];

// Placeholder/mock data
const tabDataMap: Record<string, TradeData[]> = {
  latest: [
    {
      time: "09:15 AM",
      client: "John Doe",
      message: "Order Executed: Buy 50 TCS @ ₹3500",
      m2m: "₹2,500",
      ledgerM2M: "₹52,500",
    },
  ],
  pending: [
    {
      symbol: "TCS",
      market: "NSE",
      time: "09:20 AM",
      client: "Jane Smith",
      tradeType: "Sell",
      message: "Pending: Sell 30 INFY @ ₹1500",
    },
  ],
  rejection: [
    {
      symbol: "RELIANCE",
      dateTime: "09:30 AM",
      client: "Alice Johnson",
      segment: "EQ",
      script: "RELIANCE",
      type: "Buy",
      lot: "2",
      qty: "40",
      rate: "₹2500",
      reason: "Insufficient Margin",
      action: "REJ",
    },
  ],
  mm: [
    {
      dateTime: "10:15 AM",
      code: "A123",
      ledgerBalance: "₹10,000",
      lossAlert: "25%",
      m2m: "₹-2,500",
      ledgerM2m: "₹7,500",
      m2mLimit: "₹5,000",
    },
  ],
  auto: [
    {
      symbol: "SBIN",
      time: "10:45 AM",
      client: "Rahul Verma",
      status: "Auto Square Off",
    },
  ],
  alerts: [
    {
      device: "PC-101",
      code: "ALRT001",
      message: "Multiple login attempts detected",
      dateTime: "11:00 AM",
      ip: "192.168.1.5",
    },
  ],
};

// Column configuration per tab
const tabColumnsMap: Record<string, Column[]> = {
  latest: [
    { name: "Time", selector: (row) => row.time, sortable: true },
    { name: "Client", selector: (row) => row.client, sortable: true },
    { name: "Message", selector: (row) => row.message, wrap: true },
    { name: "M2M", selector: (row) => row.m2m, right: true },
    { name: "Ledger + M2M", selector: (row) => row.ledgerM2M, right: true },
  ],
  pending: [
    { name: "Device (Symbol)", selector: (row) => row.symbol },
    { name: "Market", selector: (row) => row.market },
    { name: "Time", selector: (row) => row.time },
    { name: "Client", selector: (row) => row.client },
    { name: "Trade Type", selector: (row) => row.tradeType },
    { name: "Message", selector: (row) => row.message, wrap: true },
  ],
  rejection: [
    { name: "Device (Symbol)", selector: (row) => row.symbol },
    { name: "Date Time", selector: (row) => row.dateTime },
    { name: "Client", selector: (row) => row.client },
    { name: "Segment", selector: (row) => row.segment },
    { name: "Script", selector: (row) => row.script },
    { name: "Type", selector: (row) => row.type },
    { name: "Lot", selector: (row) => row.lot },
    { name: "Qty", selector: (row) => row.qty },
    { name: "Rate", selector: (row) => row.rate },
    { name: "Reason", selector: (row) => row.reason, wrap: true },
    { name: "Action", selector: (row) => row.action },
  ],
  mm: [
    { name: "Date Time", selector: (row) => row.dateTime },
    { name: "Code", selector: (row) => row.code },
    { name: "Ledger Balance", selector: (row) => row.ledgerBalance },
    { name: "Loss Alert (%)", selector: (row) => row.lossAlert },
    { name: "M2M", selector: (row) => row.m2m },
    { name: "Ledger + M2M", selector: (row) => row.ledgerM2m },
    { name: "M2M Limit", selector: (row) => row.m2mLimit },
  ],
  auto: [
    { name: "Device (Symbol)", selector: (row) => row.symbol },
    { name: "Time", selector: (row) => row.time },
    { name: "Client", selector: (row) => row.client },
    { name: "Status", selector: (row) => row.status },
  ],
  alerts: [
    { name: "Device", selector: (row) => row.device },
    { name: "Code", selector: (row) => row.code },
    { name: "Message", selector: (row) => row.message, wrap: true },
    { name: "Date & Time", selector: (row) => row.dateTime },
    { name: "IP", selector: (row) => row.ip },
  ],
};

const TradesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("latest");
  const { theme } = useTheme();
  const isDarkMode = theme === "dark";

  const activeColumns = tabColumnsMap[activeTab] || [];
  const activeData = tabDataMap[activeTab] || [];

  return (
    <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:!border-[#2d2d2d] dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] md:p-6">
        <CommonTabs
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        <CommonDataTable
          title={tabs.find((t) => t.key === activeTab)?.label || ""}
          columns={activeColumns}
          data={activeData}
          isDarkMode={isDarkMode}
        />
      </div>
    </div>
  );
};

export default TradesPage;

// import React, { useState } from "react";
// import CommonTabs from "../common/CommonTabs";
// import CommonDataTable from "../form/CommonDataTable";
// import { useTheme } from "../../context/ThemeContext";

// // Define interfaces for type safety
// interface TradeData {
//   time: string;
//   client: string;
//   message: string;
//   m2m: string;
//   ledgerM2M: string;
// }

// interface Tab {
//   label: string;
//   key: string;
// }

// interface Column {
//   name: string;
//   selector: (row: TradeData) => string;
//   sortable?: boolean;
//   wrap?: boolean;
//   right?: boolean;
// }

// interface TabDataMap {
//   [key: string]: TradeData[];
// }

// const tabs: Tab[] = [
//   { label: "Latest Trades", key: "latest" },
//   { label: "Pending Orders", key: "pending" },
//   { label: "Rejection Logs", key: "rejection" },
//   { label: "M&M Alerts", key: "mm" },
//   { label: "Auto Square Off List", key: "auto" },
//   { label: "Alerts", key: "alerts" },
// ];

// // Example data for each tab (replace with your real data)
// const tradeDataLatest: TradeData[] = [
//   {
//     time: "09:15 AM",
//     client: "John Doe",
//     message: "Order Executed: Buy 50 TCS @ ₹3500",
//     m2m: "₹2,500",
//     ledgerM2M: "₹52,500",
//   },
//   {
//     time: "09:15 AM",
//     client: "John Doe",
//     message: "Order Executed: Buy 50 TCS @ ₹3500",
//     m2m: "₹2,500",
//     ledgerM2M: "₹52,500",
//   },
//   {
//     time: "09:15 AM",
//     client: "John Doe",
//     message: "Order Executed: Buy 50 TCS @ ₹3500",
//     m2m: "₹2,500",
//     ledgerM2M: "₹52,500",
//   },
//   {
//     time: "09:15 AM",
//     client: "John Doe",
//     message: "Order Executed: Buy 50 TCS @ ₹3500",
//     m2m: "₹2,500",
//     ledgerM2M: "₹52,500",
//   },
//   {
//     time: "09:15 AM",
//     client: "John Doe",
//     message: "Order Executed: Buy 50 TCS @ ₹3500",
//     m2m: "₹2,500",
//     ledgerM2M: "₹52,500",
//   },
// ];

// const tradeDataPending: TradeData[] = [
//   {
//     time: "09:20 AM",
//     client: "Jane Smith",
//     message: "Order Pending: Sell 30 INFY @ ₹1500",
//     m2m: "₹-500",
//     ledgerM2M: "₹50,000",
//   },
// ];

// const tradeDataRejection: TradeData[] = [
//   {
//     time: "09:30 AM",
//     client: "Alice Johnson",
//     message: "Order Rejected: Buy 20 RELIANCE @ ₹2500",
//     m2m: "₹0",
//     ledgerM2M: "₹48,000",
//   },
// ];

// // Similarly, add sample data for other tabs
// const tradeDataMM: TradeData[] = [];
// const tradeDataAuto: TradeData[] = [];
// const tradeDataAlerts: TradeData[] = [];

// // Columns can be shared if structure is similar, else customize per tab
// const columns: Column[] = [
//   { name: "Time", selector: (row: TradeData) => row.time, sortable: true },
//   { name: "Time", selector: (row: TradeData) => row.time, sortable: true },
//   { name: "Time", selector: (row: TradeData) => row.time, sortable: true },
//   { name: "Time", selector: (row: TradeData) => row.time, sortable: true },
//   { name: "Time", selector: (row: TradeData) => row.time, sortable: true },
//   { name: "Time", selector: (row: TradeData) => row.time, sortable: true },
//   { name: "Time", selector: (row: TradeData) => row.time, sortable: true },
//   { name: "Time", selector: (row: TradeData) => row.time, sortable: true },
//   { name: "Client", selector: (row: TradeData) => row.client, sortable: true },
//   { name: "message", selector: (row: TradeData) => row.message, wrap: true },
//   { name: "M2M", selector: (row: TradeData) => row.m2m, right: true },
//   {
//     name: "Ledger + M2M",
//     selector: (row: TradeData) => row.ledgerM2M,
//     right: true,
//   },
// ];

// // Map each tab key to its data and optionally columns (if different)
// const tabDataMap: TabDataMap = {
//   latest: tradeDataLatest,
//   pending: tradeDataPending,
//   rejection: tradeDataRejection,
//   mm: tradeDataMM,
//   auto: tradeDataAuto,
//   alerts: tradeDataAlerts,
// };

// const TradesPage: React.FC = () => {
//   const [activeTab, setActiveTab] = useState<string>("latest");
//   const { theme } = useTheme();

//   const isDarkMode: boolean = theme === "dark";

//   return (
//     <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
//       <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:!border-[#2d2d2d] dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] md:p-6">
//         <CommonTabs
//           tabs={tabs}
//           activeTab={activeTab}
//           onTabChange={setActiveTab}
//         />
//         <CommonDataTable
//           title={tabs.find((t: Tab) => t.key === activeTab)?.label || ""}
//           columns={columns}
//           data={tabDataMap[activeTab] || []}
//           isDarkMode={isDarkMode}
//         />
//       </div>
//     </div>
//   );
// };

// export default TradesPage;
