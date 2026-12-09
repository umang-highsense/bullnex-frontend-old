import LoginIn from "./components/common/Login";
import SignUp from "./pages/AuthPages/SignUp";
import NotFound from "./pages/OtherPage/NotFound";
import FormElements from "./pages/Forms/FormElements";
import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";
import Home from "./pages/Dashboard/Home";
import MarketWatch from "./pages/OtherPage/MarketWatch";
import PositionReport from "./components/common/PositionReport";
import Trades from "./pages/Trades";
import MarginManagement from "./components/common/MarginManagement";
import Manualtrading from "./components/common/Manualtrading";
import BulkTrading from "./components/common/Bulk-Trading";
import User from "./components/common/User";
import Coustomer from "./components/common/Customer.tsx";
import Subadmin from "./components/common/Sub_Admin";
import Submaster from "./components/common/Sub_Master";
import Master from "./components/common/master";
import Dealer from "./components/common/Dealer";
import Broker from "./components/common/Broker";
import Createaccount from "./pages/Users/CreateAccount.tsx";
import CreateaccountEdit from "./pages/Users/CreateAccountEdit";

import Log from "./components/common/Logs";
import Usereditlogs from "./components/common/User Edit Logs";
import Operatoruser from "./components/common/Operator_User";
import Ledger from "./components/common/Ledger";
import Rejectionlogs from "./components/common/Rejectionlogs";
import Mode from "./components/common/Mode";
import AutoSquareOffList from "./components/common/AutoSquareOffList ";
import AddHoliday from "./components/common/AddHoliday";
import SetMasterWiseLotQty from "./components/common/SetMasterWiseLotQty";
import SetMasterWiseHolidayForm from "./components/common/SetMasterWiseHolidayForm";
import SetMasterWiseHolidayTime from "./components/common/SetMasterWiseHolidayTime";
import SetMasterWiseHolidaySagment from "./components/common/SetMasterWiseHolidaySagment";
import SetMasterWiseLotQtyData from "./components/common/SetMasterWiseLotQtyData";
import SetMasterWiseLotQtyApproved from "./components/common/SetMasterWiseLotQtyApproved";
import AdminSideClientOverallReport from "./components/common/AdminSideClientOverallReport";
import AllReports from "./components/common/AllReports";
import LedgerReports from "./components/common/LedgerReports";
import TrialBalanceReports from "./components/common/TrialBalanceReports";
import ClientCrDrRports from "./components/common/ClientCrDrRports";
import NoTradePlace from "./components/common/NoTradePlace";
import MisMatchReportes from "./components/common/MisMatchReportes";
import AddCashBook from "./components/common/AddcashBook";
import CashandDepositEntry from "./components/common/CashandDepositEntry";
import Jv from "./components/common/Jv";
import JvBroker from "./components/common/JvBroker";
import AddExpiry from "./components/common/AddExpiry";
import AddValan from "./components/common/AddValan";
import Role from "./components/common/Role";
import AddRole from "./components/common/AddRole";
import ScriptList from "./components/common/ScriptList";
import BrokerRefresh from "./components/common/BrokerageRefresh";
import BannedandBlocedScript from "./components/common/BannedandBlokedScript";
import AddNotificationMarquee from "./components/common/AddNotificationMarquee";
import AllUserStopTrading from "./components/common/AllUserStopTrading";
import SetNOPTStrikeRange from "./components/common/SetNOPTStrikeRange";
import AllowBlockScript from "./components/common/AllowBlockScript";
import ChangePassword from "./components/common/ChangePassword";
import AlertSetting from "./components/common/AlertSetting";
import AppearanceSettings from "./components/common/AppearanceSettings";
import Unauthorized from "./pages/OtherPage/Unauthorized.tsx";
import { BrowserRouter as Router, Route, Routes } from "react-router";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute.tsx";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { initializeAuth } from "./store/slices/authSlice.tsx";
import AccountEdit from "./pages/Users/CreateAccountEdit";
// import chart from "./components/common/Charts.tsx";


export default function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(initializeAuth());
  }, [dispatch]);
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Public routes */}
        <Route path="/loginIn" element={<LoginIn onClose={() => {}} />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Protected routes */}
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          {/* Common routes accessible to all authenticated users */}
          <Route index path="/" element={<Home />} />
          <Route path="/market-watch" element={<MarketWatch />} />
          <Route path="/position-report" element={<PositionReport />} />
          <Route path="/trades" element={<Trades />} />
          <Route path="/change-password" element={<ChangePassword />} />
          <Route path="/alert-seeting" element={<AlertSetting />} />
          <Route path="/appearance-settings" element={<AppearanceSettings />} />
          <Route path="/form-elements" element={<FormElements />} />

          {/* Superadmin has access to everything, so no need for role checks */}
          {/* But we can still organize them logically */}

          {/* User Management */}
          <Route path="/admin_side_user" element={<User />} />
          <Route path="/sub_admin" element={<Subadmin />} />
          <Route path="/sub_Master" element={<Submaster />} />
          <Route path="/master" element={<Master />} />
          <Route path="/dealer" element={<Dealer />} />
          <Route path="/broker" element={<Broker />} />
          <Route path="/customer" element={<Coustomer />} />
          <Route path="/createaccount" element={<Createaccount />} />
          <Route path="/createaccountEdit/:id" element={<AccountEdit />} />
          <Route path="/operator_user" element={<Operatoruser />} />

          {/* Role Management */}
          <Route path="/assign-permission/:id" element={<AddRole />} />
          <Route path="/role" element={<Role />} />

          {/* Trading */}
          <Route
            path="/manualtrading"
            element={<Manualtrading onClose={() => {}} />}
          />
          <Route path="/bulk-trading" element={<BulkTrading />} />
          <Route path="/marginmanagement" element={<MarginManagement />} />
          
          {/* <Route path="/chart" element={<chart />} /> */}

          {/* Reports */}
          <Route
            path="/admin-side-client-overall-report"
            element={<AdminSideClientOverallReport />}
          />
          <Route path="/all-reports" element={<AllReports />} />
          <Route path="/ledger-reports" element={<LedgerReports />} />
          <Route
            path="/trial-balance-reports"
            element={<TrialBalanceReports />}
          />
          <Route path="/client-cr-dr-reports" element={<ClientCrDrRports />} />
          <Route path="/no-trade-place" element={<NoTradePlace />} />
          <Route path="/mismatch-reports" element={<MisMatchReportes />} />

          {/* Settings */}
          <Route path="/script-list" element={<ScriptList />} />
          <Route
            path="/add-notification-marquee"
            element={<AddNotificationMarquee />}
          />
          <Route
            path="/all-user-stop-trading"
            element={<AllUserStopTrading />}
          />
          <Route
            path="/set-nopt-strike-range"
            element={<SetNOPTStrikeRange />}
          />
          <Route path="/allow-block-script" element={<AllowBlockScript />} />
          <Route
            path="/set-master-wise-lot-qty"
            element={<SetMasterWiseLotQty />}
          />
          <Route
            path="/set-holiday-form"
            element={<SetMasterWiseHolidayForm />}
          />
          <Route
            path="/set-holiday-time"
            element={<SetMasterWiseHolidayTime />}
          />
          <Route
            path="/set-holiday-sagment"
            element={<SetMasterWiseHolidaySagment />}
          />
          <Route
            path="/set-master-wise-lot-qty-data"
            element={<SetMasterWiseLotQtyData />}
          />
          <Route
            path="/set-master-wise-lot-qty-approved"
            element={<SetMasterWiseLotQtyApproved />}
          />
          <Route path="/auto-square-off-list" element={<AutoSquareOffList />} />
          <Route path="/add-holiday" element={<AddHoliday />} />

          {/* Financial */}
          <Route path="/add-cash-book" element={<AddCashBook />} />
          <Route
            path="/cash-and-deposit-entry"
            element={<CashandDepositEntry />}
          />
          <Route path="/jv" element={<Jv />} />
          <Route path="/jv-broker" element={<JvBroker />} />
          <Route path="/broker-refresh" element={<BrokerRefresh />} />

          {/* Logs */}
          <Route path="/logs" element={<Log />} />
          <Route path="/usereditlogs" element={<Usereditlogs />} />
          <Route path="/ledger" element={<Ledger />} />
          <Route path="/rejectionlogs" element={<Rejectionlogs />} />
          <Route path="/mode" element={<Mode />} />

          {/* Other */}
          <Route path="/add-expiry" element={<AddExpiry />} />
          <Route path="/add-valan" element={<AddValan />} />
          <Route
            path="/banned-and-blocked-script"
            element={<BannedandBlocedScript />}
          />
        </Route>

        {/* Catch-all route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}
