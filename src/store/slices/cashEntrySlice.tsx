import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createApiThunk } from "../apiSlice";
import { EndPoint, ServerAPI } from "../../components/api/serverApi";

interface CashEntryState {
  loading: boolean;
  error: string | null;
  success: boolean;
  accounts: Account[];
  accountsLoading: boolean;
  accountsError: string | null;
  transactions: any[]; // Add this
  transactionsLoading: boolean; // Add this
  transactionsError: string | null; // Add this
}

interface CashEntryPayload {
  entryType: "receive" | "payment";
  cash_mode: "cash" | "deposit" | "settlement";
  toAccountId: number;
  transactionDate: string;
  amount: number;
  remarks: string;
}

interface Account {
  id: string;
  name: string;
  code: string;
  balance?: number; // Optional if your API returns balance
}

const initialState: CashEntryState = {
  loading: false,
  error: null,
  success: false,
  accounts: [],
  accountsLoading: false,
  accountsError: null,
  transactions: [],
  transactionsLoading: false,
  transactionsError: null,
};

export const createCashEntry = createApiThunk<CashEntryPayload>(
  EndPoint.create_wallet_transaction,
  ServerAPI.APIMethod.POST,
  {
    entryType: "receive",
    cash_mode: "cash",
    toAccountId: 0,
    transactionDate: new Date().toISOString(),
    amount: 0,
    remarks: "",
  }
);

export const fetchAccounts = createApiThunk<any[]>(
  EndPoint.account_list,
  ServerAPI.APIMethod.GET,
  [],
  undefined 
);

export const fetchWalletTransactions = createApiThunk<any[]>(
  EndPoint.wallet_transactions,
  ServerAPI.APIMethod.GET,
  []
);

const cashEntrySlice = createSlice({
  name: "cashEntry",
  initialState,
  reducers: {
    resetCashEntryState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createCashEntry.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(createCashEntry.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(
        createCashEntry.rejected,
        (state, action: PayloadAction<any>) => {
          state.loading = false;
          state.error = action.payload;
          state.success = false;
        }
      )
      .addCase(fetchAccounts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchAccounts.fulfilled,
        (state, action: PayloadAction<any[]>) => {
          state.loading = false;
          state.accounts = action.payload; // You'll need to add accounts to your state interface
        }
      )
      .addCase(fetchAccounts.rejected, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchWalletTransactions.pending, (state) => {
      state.transactionsLoading = true;
      state.transactionsError = null;
    })
    .addCase(
      fetchWalletTransactions.fulfilled,
      (state, action: PayloadAction<any[]>) => {
        state.transactionsLoading = false;
        state.transactions = action.payload;
      }
    )
    .addCase(
      fetchWalletTransactions.rejected,
      (state, action: PayloadAction<any>) => {
        state.transactionsLoading = false;
        state.transactionsError = action.payload;
      }
    );
  },
});

export const { resetCashEntryState } = cashEntrySlice.actions;
export default cashEntrySlice.reducer;
