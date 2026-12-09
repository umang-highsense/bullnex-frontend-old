import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createApiThunk } from "../apiSlice";
import { EndPoint, ServerAPI } from "../../components/api/serverApi";

interface UserState {
  loading: boolean;
  error: string | null;
  success: boolean;
}

interface BrokerDetail {
  broker_name: string;
  broker_partnership: string;
  is_active: boolean;
}

interface AccountSetting {
  accountname: string;
  accountcode: string;
  password: string;
  accountType: string;
  account_limit: string;
  transactionType: string;
  openingBalance: string;
  userNotes: string;
  role_permission: string;
  myPartnership?: string;
  downlinePartnership?: string;
  market_access: string[];
}

interface UserSetting {
  order_between_high_low: boolean;
  intraday_auto_square_up: boolean;
  m2m_linked_with_ledger: boolean;
  only_position_squareoff: boolean;
  band_script_allow: boolean;
  new_expiry_not_work: boolean;
  rollover_when_account_stuere_mode: boolean;
  btst_stbt_enable: boolean;
  apply_auto_square: boolean;
  order_limit_min: string;
  order_limit_max: string;
  alert_percentage: string;
  beep_on_alert_percentage: boolean;
  m2m_loss: string;
  m2m_profit: string;
  expiry_date_time: string;
  today_square_time: string;
  tomorrow_square_time: string;
  trade_square_time: string;
  market_access: string[];
  segment_main_margin: string;
}

interface UserCreationPayload {
  account_setting: AccountSetting;
  user_setting: UserSetting;
  broker_details: BrokerDetail[];
}

const initialState: UserState = {
  loading: false,
  error: null,
  success: false,
};

export const createUserRoleWise = createApiThunk<UserCreationPayload>(
  EndPoint.add_user, // Update this if your endpoint is different
  ServerAPI.APIMethod.POST,
  {
    account_setting: {
      accountname: "",
      accountcode: "",
      password: "",
      accountType: "",
      account_limit: "",
      transactionType: "",
      openingBalance: "",
      userNotes: "",
      role_permission: "",
      market_access: [],
    },
    user_setting: {
      order_between_high_low: false,
      intraday_auto_square_up: false,
      m2m_linked_with_ledger: false,
      only_position_squareoff: false,
      band_script_allow: false,
      new_expiry_not_work: false,
      rollover_when_account_stuere_mode: false,
      btst_stbt_enable: false,
      apply_auto_square: false,
      order_limit_min: "",
      order_limit_max: "",
      alert_percentage: "",
      beep_on_alert_percentage: false,
      m2m_loss: "",
      m2m_profit: "",
      expiry_date_time: "",
      today_square_time: "",
      tomorrow_square_time: "",
      trade_square_time: "",
      market_access: [],
      segment_main_margin: "",
    },
    broker_details: [],
  }
);
export const getUserById = createApiThunk<{
  data: any; id: string 
}>(
  (params) => `${EndPoint.get_user}/${params.id}`, // Dynamic endpoint
  "GET",
  undefined,
  undefined,
  true
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    resetUserState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Create User reducers
      .addCase(createUserRoleWise.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(createUserRoleWise.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(
        createUserRoleWise.rejected,
        (state, action: PayloadAction<any>) => {
          state.loading = false;
          state.error = action.payload;
          state.success = false;
        }
      )

      .addCase(getUserById.fulfilled, (state, action) => {
        // Handle the fetched user data here
        // You might want to store it in your state
      });
  },
});

export const { resetUserState } = userSlice.actions;
export default userSlice.reducer;
