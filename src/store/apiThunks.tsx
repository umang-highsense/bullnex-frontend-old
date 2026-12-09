import { createApiThunk } from './apiSlice';
import { EndPoint, ServerAPI } from '../components/api/serverApi';

// Watchlist
export const fetchWatchList = createApiThunk<{ exchange?: string }>(
  EndPoint.watch_list,
  ServerAPI.APIMethod.GET,
  false
);

export const fetchAddedScripts = createApiThunk(
  EndPoint.added_scripts,
  ServerAPI.APIMethod.GET,
  false
);

export const fetchAccountTypeList = createApiThunk(
  EndPoint.create_user,
  ServerAPI.APIMethod.GET,
  false
);

export const addScriptToWatchlist = createApiThunk<{ 
  instrument_token: number[],
  market_access: string 
}>(
  EndPoint.add_script,
  ServerAPI.APIMethod.POST,
  { instrument_token: [], market_access: "" }
);

export const removeAllScripts = createApiThunk<{ market_access?: string }>(
  EndPoint.remove_all_scripts,
  ServerAPI.APIMethod.DELETE,
  false
);
// Add more API thunks as needed
// export const fetchUserData = createApiThunk(EndPoint.user_data, ServerAPI.APIMethod.GET);
// export const postOrder = createApiThunk(EndPoint.create_order, ServerAPI.APIMethod.POST);