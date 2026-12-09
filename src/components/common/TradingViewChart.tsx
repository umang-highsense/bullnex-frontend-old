// src/common/TradingViewChart.tsx
import React, { useEffect, useState } from "react";

interface Props {
  symbol?: string;
  width?: string;
  height?: string;
}

const TradingViewChart: React.FC<Props> = ({
  symbol = "NASDAQ:AAPL",
  width = "100%",
  height = "500",
}) => {
  const containerId = "tradingview_widget_container";
  const [scriptLoaded, setScriptLoaded] = useState(false);

  useEffect(() => {
    if (!document.getElementById("tradingview-script")) {
      const script = document.createElement("script");
      script.id = "tradingview-script";
      script.src = "https://s3.tradingview.com/tv.js";
      script.async = true;
      script.onload = () => setScriptLoaded(true);
      document.head.appendChild(script);
    } else {
      setScriptLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!scriptLoaded || !(window as any).TradingView) return;

    new (window as any).TradingView.widget({
      container_id: containerId,
      width,
      height,
      symbol,
      interval: "D",
      timezone: "Etc/UTC",
      theme: "light",
      style: "1",
      locale: "en",
      toolbar_bg: "#f1f3f6",
      enable_publishing: false,
      allow_symbol_change: true,
      hide_legend: false,
    });
  }, [scriptLoaded, symbol, width, height]);

  return <div id={containerId}></div>;
};

export default TradingViewChart;
