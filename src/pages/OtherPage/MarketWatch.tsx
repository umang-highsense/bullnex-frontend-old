import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { socketService, StockData } from "../../components/api/socketApi";
import MarketSection from "../../components/common/MarketSection";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  addScriptToWatchlist,
  fetchAddedScripts,
  fetchWatchList,
} from "../../store/apiThunks";

// interface WatchListItem {
//   instrument_token: number;
//   exchange_token: number;
//   tradingsymbol: string;
//   name: string;
//   last_price: number;
//   expiry: string;
//   strike: number;
//   tick_size: number;
//   lot_size: number;
//   instrument_type: string;
//   segment: string;
//   exchange: string;
// }
// type Instrument = {
//   id: number;
//   instrument_token: number;
//   exchange_token: number;
//   tradingsymbol: string;
//   name: string;
//   last_price: number;
//   expiry: string;
//   strike: number;
//   tick_size: number;
//   lot_size: number;
//   instrument_type: string;
//   segment: string;
//   exchange: string;
//   createdAt: string;
//   updatedAt: string;
// };

const MarketWatch = () => {
  const dispatch = useAppDispatch();
  const { data: watchListData } = useAppSelector((state) => state.api);
  const rawWatchList = watchListData?.data?.data;
  const watchList: any[] = Array.isArray(rawWatchList) ? rawWatchList : [];
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [stocks, setStocks] = useState<Record<number, StockData>>({});
  const [Scripts, setScripts] = useState<any[]>([]);
  const [addedScripts, setAddedScripts] = useState<any[]>([]);
  const [subscribedInstruments, setSubscribedInstruments] = useState<number[]>(
    []
  );
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [visibleTokens, setVisibleTokens] = useState<Record<string, number[]>>(
    {}
  );
  const [newvisibleTokens, setNewvisibleTokens] = useState<number[]>([]);

  // console.log("🚀 ~ MarketWatch ~ newvisibleTokens:", newvisibleTokens)
  const prevVisibleTokensRef = useRef<Record<string, number[]>>({});
  const fetchedRef = useRef(false);
  const socketInitializedRef = useRef(false);

  useEffect(() => {
    if (fetchedRef.current && refreshTrigger === 0) return;
    fetchedRef.current = true;

    dispatch(fetchWatchList({ exchange: "" }));
    dispatch(fetchAddedScripts())
      .unwrap()
      .then((res: any) => {
        const list = res?.data ?? res;
        setScripts(Array.isArray(list) ? list : []);
        setLoadError(null);
      })
      .catch((err: any) => {
        console.error("fetchAddedScripts failed:", err);
        setScripts([]);
        setLoadError(
          err?.message || err?.error?.message || "Could not load market watch"
        );
      })
      .finally(() => setLoading(false));
  }, [dispatch, refreshTrigger]);

  const refreshData = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  // useEffect(() => {
  //   if (watchList) {
  //     const tokens = watchList?.map(
  //       (item: Instrument) => item.instrument_token
  //     );
  //     setSubscribedInstruments(tokens);
  //   }
  // }, [watchList]); // This effect runs whenever watchList changes

  useEffect(() => {
    if (newvisibleTokens.length === 0) return;

    socketService.connect();

    socketService.onConnect(() => {
      socketService.subscribeStocks(newvisibleTokens, (_response) => {});
    });

    return () => {
      socketService.disconnect();
    };
  }, [subscribedInstruments]); // This effect runs when subscribedInstruments changes

  const updateVisibleTokens = useCallback(
    (exchange: string, tokens: number[]) => {
      setVisibleTokens((prev) => {
        const newState = {
          ...prev,
          [exchange]: tokens,
        };

        // Only update if tokens actually changed
        if (JSON.stringify(prev[exchange]) !== JSON.stringify(tokens)) {
          return newState;
        }
        return prev;
      });

      setNewvisibleTokens((prev) => {
        const newTokens = [...new Set([...prev, ...tokens])]; // remove duplicates
        if (JSON.stringify(newTokens.sort()) === JSON.stringify(prev.sort())) {
          return prev; // don't update if no change
        }
        return newTokens;
      });
    },
    []
  );

  useEffect(() => {
    // Skip if no visible tokens or tokens haven't changed
    if (
      Object.keys(visibleTokens).length === 0 ||
      JSON.stringify(prevVisibleTokensRef.current) ===
        JSON.stringify(visibleTokens)
    ) {
      return;
    }

    // Get all unique tokens from all exchanges
    const allTokens = [...new Set(Object.values(visibleTokens).flat())];
    const prevAllTokens = [
      ...new Set(Object.values(prevVisibleTokensRef.current).flat()),
    ];

    // Skip if tokens haven't changed
    if (
      JSON.stringify(allTokens.sort()) === JSON.stringify(prevAllTokens.sort())
    ) {
      return;
    }

    // Update previous tokens reference
    prevVisibleTokensRef.current = visibleTokens;

    if (allTokens.length === 0) {
      if (socketService.isConnected()) {
        // socketService.unsubscribeAll();
      }
      return;
    }

    if (!socketInitializedRef.current) {
      socketInitializedRef.current = true;

      socketService.connect();

      socketService.onConnect(() => {
        socketService.subscribeStocks(allTokens, (_response) => {});
      });

      socketService.onStockPriceUpdate((data) => {
        setStocks((prev) => ({
          ...prev,
          [data.instrument_token]: data,
        }));
      });

      socketService.onError((err) => {
        console.error("Socket error:", err);
      });
    } else {
      // Calculate tokens to unsubscribe (present in previous but not current)
      const tokensToUnsubscribe = prevAllTokens.filter(
        (token) => !allTokens.includes(token)
      );

      // Calculate tokens to subscribe (present in current but not previous)
      const tokensToSubscribe = allTokens.filter(
        (token) => !prevAllTokens.includes(token)
      );

      // Only update subscriptions if there are changes
      if (tokensToUnsubscribe.length > 0) {
        socketService.unsubscribeStocks(tokensToUnsubscribe, (_response) => {});
      }

      if (tokensToSubscribe.length > 0) {
        socketService.subscribeStocks(tokensToSubscribe, (_response) => {});
      }
    }

    return () => {
      // Only disconnect when component unmounts
      if (socketInitializedRef.current) {
        socketService.disconnect();
        socketInitializedRef.current = false;
      }
    };
  }, [visibleTokens]);

  const formatTime = (timeString: string) => {
    if (!timeString || timeString === "N/A") return "N/A";
    try {
      const date = new Date(timeString);
      return new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(date);
    } catch (e) {
      return timeString;
    }
  };

  // Update the transformedData mapping in your MarketWatch component

  const transformedData = useMemo(() => {
    const data = [
      ...addedScripts.map((added) => {
        const watchListItem = watchList.length
          ? watchList.find(
              (item) =>
                item?.instrument_token?.toString() === added?.Script?.toString()
            )
          : null;

        const socketData = stocks[Number(added.Script)];

        const scriptName = watchListItem
          ? watchListItem.tradingsymbol
          : String(added?.Script ?? "");

        return {
          Script: scriptName,
          Exchange: watchListItem?.exchange ?? "N/A",
          Name: watchListItem?.name ?? scriptName,
          "Bid Rate":
            socketData?.depth?.buy?.[0]?.price?.toFixed(2) ??
            added["Bid Rate"] ??
            "N/A",
          "Ask Rate":
            socketData?.depth?.sell?.[0]?.price?.toFixed(2) ??
            added["Ask Rate"] ??
            "N/A",
          LTP:
            socketData?.last_price?.toFixed(2) ??
            (typeof added?.LTP === "number" ? added.LTP.toFixed(2) : added?.LTP) ??
            "N/A",
          "Change(%)": socketData?.change
            ? `${socketData.change?.toFixed(2)}%`
            : added["Change(%)"] ?? "N/A",
          "Net Change":
            socketData?.last_price && socketData?.ohlc?.close
              ? `${(socketData.last_price - socketData.ohlc.close)?.toFixed(2)}`
              : added["Net Change"] ?? "N/A",
          High: socketData?.ohlc?.high ?? added.High ?? "N/A",
          Low: socketData?.ohlc?.low ?? added.Low ?? "N/A",
          Open: socketData?.ohlc?.open ?? added.Open ?? "N/A",
          Close: socketData?.ohlc?.close ?? added.Close ?? "N/A",
          Ltt: "N/A",
          "Last Trade Time": socketData?.last_trade_time
            ? formatTime(socketData.last_trade_time)
            : "N/A",
          Chart: "N/A",
          Volume: socketData?.volume_traded ?? added.Volume ?? 0,
          Token: added.Script,
          LotSize: watchListItem?.lot_size ?? 0,
        };
      }),
      ...Object.values(stocks)
        .filter(
          (s) =>
            !addedScripts.some(
              (added) =>
                String(added?.Script) == String(s?.instrument_token)
            )
        )
        .map((s) => {
          const watchListItem = watchList.find(
            (item: any) => item?.instrument_token == s?.instrument_token
          );

          const scriptName = watchListItem
            ? watchListItem.tradingsymbol
            : s?.instrument_token?.toString();

          return {
            Script: scriptName,
            Exchange: watchListItem?.exchange ?? "N/A",
            Name: watchListItem?.name ?? scriptName,
            "Bid Rate": s?.depth?.buy?.[0]?.price?.toFixed(2) ?? "N/A",
            "Ask Rate": s?.depth?.sell?.[0]?.price?.toFixed(2) ?? "N/A",
            LTP: s?.last_price?.toFixed(2) ?? "N/A",
            "Change(%)":
              s?.change != null ? `${s.change.toFixed(2)}%` : "N/A",
            "Net Change":
              s?.last_price != null && s?.ohlc?.close != null
                ? `${(s.last_price - s.ohlc.close).toFixed(2)}`
                : "N/A",
            High: s?.ohlc?.high,
            Low: s?.ohlc?.low,
            Open: s?.ohlc?.open,
            Close: s?.ohlc?.close,
            Ltt: "N/A",
            "Last Trade Time": formatTime(s?.last_trade_time),
            Chart: "N/A",
            Volume: s?.volume_traded,
            Token: s?.instrument_token,
            LotSize: watchListItem?.lot_size ?? 0,
          };
        }),
    ];
    return data;
  }, [addedScripts, watchList, stocks]);

  // Helper: group by exchange and limit 2 per name
  const getFilteredDataByExchange = (exchange: string) => {
    // const data = transformedData.filter((item) => item.Exchange == exchange);
    // const grouped: Record<string, any[]> = {};
    // const limited: any[] = [];

    // for (const item of data) {
    //   const name = item.Name || item.Script;
    //   if (!grouped[name]) {
    //     grouped[name] = [];
    //   }

    //   // if (grouped[name].length) {
    //   grouped[name].push(item);
    //   limited.push(item);
    //   // }
    // }

    // return limited;
    return transformedData.filter((item) => item.Exchange === exchange);
  };

  const handleAddScript = (script: any) => {
    setAddedScripts((prev) => [...prev, script]);

    const instrumentToken = Number(script.Script);
    if (!isNaN(instrumentToken)) {
      const newInstruments = [...subscribedInstruments, instrumentToken];
      setSubscribedInstruments(newInstruments);

      if (socketService.isConnected()) {
        socketService.subscribeStocks([instrumentToken], (_response) => {});
      }

      // Trigger refresh, don't fetch immediately
      setRefreshTrigger((prev) => prev + 1);
    } else {
      console.warn("Could not extract instrument token from script:", script);
    }
  };

  useEffect(() => {
    const scriptTokens = (Array.isArray(Scripts) ? Scripts : []).flatMap(
      (s: any) => (Array.isArray(s?.instrument_tokens) ? s.instrument_tokens : [])
    );

    setSubscribedInstruments(scriptTokens);
  }, [Scripts]);

  const handleRemoveScript = (exchange: string, updatedTokens: number[]) => {
    // Update the local state with the remaining tokens
    setSubscribedInstruments(updatedTokens);

    // Dispatch action to update the server
    dispatch(
      addScriptToWatchlist({
        market_access: exchange,
        instrument_tokens: updatedTokens,
      })
    )
      .unwrap()
      .then(() => {
        setRefreshTrigger((prev) => prev + 1);
      })
      .catch(console.error);
      setRefreshTrigger((prev) => prev + 1);
  };

  useEffect(() => {
    if (Array.isArray(Scripts)) {
      // Flatten all scripts from all exchanges
      const allScripts = Scripts.flatMap(
        (script: any) =>
          (Array.isArray(script?.instrument_tokens) ? script.instrument_tokens : []).map((token: number) => ({
            Script: token.toString(),
            // Add other necessary fields from your API
          })) || []
      );
      setAddedScripts(allScripts);
    }
  }, [Scripts]);

  return (
    <>
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12 space-y-6">
          {loading && (
            <div className="p-6 text-center text-gray-500 dark:text-gray-400">
              Loading market watch...
            </div>
          )}
          {!loading && loadError && (
            <div className="p-6 text-center text-red-500">{loadError}</div>
          )}
          {!loading && !loadError && Scripts.length === 0 && (
            <div className="p-6 text-center text-gray-500 dark:text-gray-400">
              No market segments assigned to this account. Assign market
              access (NSE / MCX / etc.) to the user to see scripts here.
            </div>
          )}
          {Scripts.map((script: any) => (
            <MarketSection
              key={script.market_access}
              title={script.market_access}
              data={getFilteredDataByExchange(script.market_access)}
              onAddScript={handleAddScript}
              exchange={script.market_access}
              existingTokens={script.instrument_tokens}
              onRemoveScript={(updatedTokens) =>
                handleRemoveScript(script.market_access, updatedTokens)
              }
              refreshData={refreshData}
              onVisibleTokensChange={updateVisibleTokens}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default MarketWatch;
