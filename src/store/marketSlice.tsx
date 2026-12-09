import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { StockData } from "../components/api/socketApi";

interface Instrument {
  id: number;
  instrument_token: number;
  exchange_token: number;
  tradingsymbol: string;
  name: string;
  last_price: number;
  expiry: string;
  strike: number;
  tick_size: number;
  lot_size: number;
  instrument_type: string;
  segment: string;
  exchange: string;
  createdAt: string;
  updatedAt: string;
}

interface MarketState {
  stocks: Record<number, StockData>;
  watchList: Instrument[];
  addedScripts: any[];
  subscribedInstruments: number[];
  loading: boolean;
  error: string | null;
}

const initialState: MarketState = {
  stocks: {},
  watchList: [],
  addedScripts: [],
  subscribedInstruments: [],
  loading: false,
  error: null,
};

const marketSlice = createSlice({
  name: "market",
  initialState,
  reducers: {
    // In your marketSlice.ts
    updateStockData: (state, action: PayloadAction<StockData>) => {
      console.log("Updating stock data:", action.payload);
      state.stocks[action.payload.instrument_token] = action.payload;
    },
    clearStockData: (state) => {
      state.stocks = {};
    },

    // Watchlist actions
    setWatchList: (state, action: PayloadAction<Instrument[]>) => {
      state.watchList = action.payload;
    },
    addToWatchList: (state, action: PayloadAction<Instrument>) => {
      state.watchList.push(action.payload);
    },

    // Script actions
    addScript: (state, action: PayloadAction<any>) => {
      state.addedScripts.push(action.payload);
    },
    removeScript: (state, action: PayloadAction<number>) => {
      state.addedScripts = state.addedScripts.filter(
        (script) => script.instrument_token !== action.payload
      );
    },
    clearScripts: (state) => {
      state.addedScripts = [];
    },

    // Subscription actions
    addSubscribedInstrument: (state, action: PayloadAction<number>) => {
      if (!state.subscribedInstruments.includes(action.payload)) {
        state.subscribedInstruments.push(action.payload);
      }
    },
    removeSubscribedInstrument: (state, action: PayloadAction<number>) => {
      state.subscribedInstruments = state.subscribedInstruments.filter(
        (token) => token !== action.payload
      );
    },
    setSubscribedInstruments: (state, action: PayloadAction<number[]>) => {
      state.subscribedInstruments = action.payload;
    },

    // Loading state
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    // Error handling
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  updateStockData,
  clearStockData,
  setWatchList,
  addToWatchList,
  addScript,
  removeScript,
  clearScripts,
  addSubscribedInstrument,
  removeSubscribedInstrument,
  setSubscribedInstruments,
  setLoading,
  setError,
} = marketSlice.actions;

export default marketSlice.reducer;
