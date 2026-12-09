import { useState } from "react";

const intervals = ["1m", "5m", "15m", "4h", "D", "M", "Y"] as const;
type Interval = (typeof intervals)[number];

const ChartTab: React.FC = () => {
  const [selected, setSelected] = useState<Interval>("1m");

  const getButtonClass = (option: Interval) =>
    selected === option
      ? "shadow-theme-xs text-gray-900 dark:text-white bg-white dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b]"
      : "text-gray-500 dark:text-gray-400";

  return (
    <div className="flex items-center gap-0.5 rounded-lg bg-gray-100 p-0.5 dark:bg-gradient-to-br dark:from-[rgb(10,10,10)] dark:to-[rgb(14,14,15)]   ">
      {intervals.map((interval) => (
        <button
          key={interval}
          onClick={() => setSelected(interval)}
          className={`px-3 py-2 font-medium w-full rounded-md text-theme-sm hover:text-gray-900 dark:hover:text-white ${getButtonClass(
            interval
          )}`}
        >
          {interval}
        </button>
      ))}
    </div>
  );
};

export default ChartTab;
