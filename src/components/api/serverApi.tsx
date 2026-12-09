export const ServerAPI = {
  APIMethod: {
    GET: "GET" as const,
    POST: "POST" as const,
    PUT: "PUT" as const,
    DELETE: "DELETE" as const,
  },
};

export const API = {
  BaseUrl: "https://uatapi.bullnex.xyz/api", //live
  // BaseUrl: "http://192.168.1.14:4026/api", //local
};

export const EndPoint = {
  watch_list: "/watchlist/getList",
  added_scripts: "/watchlist/added-scripts",
  create_user: "/user/create-user-config",
  auth_login: "/auth/login",
  auth_logout: "/auth/logout",
  add_script: "/watchlist/add-script",
  remove_all_scripts: "/watchlist/remove-all",
  role: "/role",
  createRole: "/role/create",
  coreRoles: "/role/get-core-roles",
  add_order: "/watchlist/orders/add",
  add_user: "/auth/add-user-role-wise",
  create_wallet_transaction: "/user/create-wallet-transaction",
  account_list:"/user/my-clients",
  wallet_transactions: "/user/wallet-transactions",
  update_user: "/auth/update-user-role-wise",
  get_user: "/auth/user-role-wise",
};
