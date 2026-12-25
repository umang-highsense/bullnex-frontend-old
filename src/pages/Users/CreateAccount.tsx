import React, { ChangeEvent, useEffect, useRef, useState } from "react";
import AccountForm from "./createaccount/AccountForm";
import UserSettingsPanel from "./createaccount/UserSettingsPanel";
import BrokerDetailsPanel from "./createaccount/BrokerDetailsPanel";
import MarketTabs from "./createaccount/MarketTabs";
import NSEPanel from "./createaccount/NSEPanel";
import MCXPanel from "./createaccount/MCXPanel";
import NOPTPanel from "./createaccount/NOPTPanel";
import MOPTPanel from "./createaccount/MOPTPanel";
import NCDSPanel from "./createaccount/NCDSPanel";
import GLOBALPanel from "./createaccount/GLOBALPanel";
import COMEXPanel from "./createaccount/COMEXPanel";
import ForexPanel from "./createaccount/FOREXPanel";
import { useNavigate } from "react-router";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchAccountTypeList } from "../../store/apiThunks";
import { createUserRoleWise } from "../../store/slices/userSlice";

type BrokerId = string;

type Entry = {
  script: string;
  delivery: string;
  intraday: string;
};

const defaultEntry: Entry = {
  script: "all",
  delivery: "",
  intraday: "",
};
type FormEntry = {
  script: string;
  type: string;
  minOrder: string;
  maxOrder: string;
  positionLimit: string;
};
type MarketOption = {
  name: string;
};

const AccountSettingsPage = () => {
  // Your state variables and handlers
  const [accountSettings, setAccountSettings] = React.useState({
    accountcode: "",
    accountname: "",
    password: "",
    accountType: "",
    myPartnership: "",
    downlinePartnership: "",
    transactionType: "CREDIT",
    openingBalance: 0,
    userNotes: "",
    rolePermission: "",
    account_limit: "",
  });

  const [selectedOption, setSelectedOption] = React.useState("");
  const [selectedRole, setSelectedRole] = React.useState("");
  const [selected, setSelected] = React.useState<string[]>([]);
  const [marginType, setMarginType] = useState("lot");
  const [activeMode, setActiveMode] = useState<"NORMAL" | "PRO">("NORMAL");
  // const AccountList = [
  //   { id: 1, roleName: "Client" },
  //   { id: 2, roleName: "Broker" },
  //   { id: 3, roleName: "Master" },
  //   { id: 4, roleName: "Super Master" },

  // ];
  // const roleOptions = [
  //   { id: 1, roleName: "Read Only" },
  //   { id: 2, roleName: "Full Access" },
  // ];
  // const marketOptions = [
  //   { name: "NSE" },
  //   { name: "MCX" },
  //   { name: "NOPT" },
  //   { name: "MOPT" },
  //   { name: "NCDS" },
  //   { name: "GLOBAL" },
  //   { name: "FOREX" },
  //   { name: "COMEX" },
  // ];

  const dispatch = useAppDispatch();
  const {
    data: accountType,
    // loading,
    // error,
  } = useAppSelector((state) => state.api);

  // The API sends role_name; the form reads roleName.
  const withRoleName = (list: any[] = []) =>
    list.map((role) => ({ ...role, roleName: role.role_name ?? role.roleName }));
  const AccountList = withRoleName(accountType?.data?.data?.account_type);
  const roleOptions = withRoleName(accountType?.data?.data?.role_permission);
  const marketOptions: MarketOption[] =
    accountType?.data?.data?.market_access ?? [];

  const handleInputChange = (field: string, value: string | number) => {
    setAccountSettings((prev) => ({
      ...prev,
      [field]: value,
    }));
  };
  //  handleInputChange = (field: string, value: string | number) => {
  //   setAccountSettings((prev) => ({ ...prev, [field]: value }));
  // };

  // const handleAccountTypeSelect = (value: string) => setSelectedOption(value);
  // const handleRoleSelect = (value: string) => setSelectedRole(value);

  const handleSelectAll = () => {
    if (selected.length === marketOptions.length) {
      setSelected([]);
    } else {
      setSelected(marketOptions.map((m) => m.name));
    }
  };
  const hasFetched = useRef(false);
  useEffect(() => {
    if (!hasFetched.current) {
      dispatch(fetchAccountTypeList());
      hasFetched.current = true;
    }
  }, [dispatch]);

  const [settings, setSettings] = useState([
    { label: "Order Between High Low", value: true },
    { label: "Intraday Auto Squere up", value: false },
    { label: "M2M Linked With Ledger", value: false },
  ]);
  const toggleSetting = (index: number) => {
    setSettings((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, value: !item.value } : item
      )
    );
  };

  const [applye, setApplye] = useState(false);
  const [band, setBand] = useState(false);
  const [market, setMarket] = useState(false);
  const [rsm, setRsm] = useState(false);
  // const [isOns, setIsos] = useState<string | null>("Active");
  const [isOns, setIsos] = useState<"time" | null| string>(null);
  const [only, setOnly] = useState(false);

  const [userSettings, setUserSettings] = useState({
    order_between_high_low: true,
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
    beep_on_alert_percentage: "",
    m2m_loss: "",
    m2m_profit: "",
    expiry_date_time: "",
    today_square_time: "",
    tomorrow_square_time: "",
    trade_square_time: "",
    market_access: [] as string[],
    segment_main_margin: "",
  });

  const handleUserChange = (
    field: string,
    value: string | number | boolean
  ) => {
    setUserSettings((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const [dateTime, setDateTime] = useState("10:00");
  const inputRef = useRef<HTMLInputElement>(null);
  const [todayTime, setTodayTime] = useState("12:00");
  const [tomorrowTime, setTomorrowTime] = useState("15:00");
  const startDateInputRef = useRef<HTMLInputElement>(null);
  const tomorrowDateInputRef = useRef<HTMLInputElement>(null);

  const [accountMarketAccess, setAccountMarketAccess] = useState<string[]>([]);

  const handleSelectAllChange = (checked: boolean) => {
    // setAllSelected(checked);
    if (checked) {
      setAccountMarketAccess(marketOptions.map((m) => m.name));
    } else {
      setAccountMarketAccess([]);
    }
  };
  const allSelected =
    marketOptions.length > 0 &&
    marketOptions.every((option) => accountMarketAccess.includes(option.name));

  const handleAccountMarketAccessChange = (
    market: string,
    checked: boolean
  ) => {
    if (checked) {
      setAccountMarketAccess((prev) => [...prev, market]);
    } else {
      setAccountMarketAccess((prev) => prev.filter((m) => m !== market));
    }
  };

  const [wordValue, _setWordValue] = useState<string | null>(null);

  const handleAddBrokerBelow = (afterId: string) => {
    const newId = `broker_${Date.now()}`;
   
    const index = brokerSections.indexOf(afterId);
    const updated = [...brokerSections];
    updated.splice(index + 1, 0, newId);
    setBrokerSections(updated);

    setBrokerDetails((prev) => ({
      ...prev,
      [newId]: {
        broker_name: "",
        broker_partnership: "",
        is_active: true,
      },
    }));
    setEntriesByBroker((prev) => ({
      ...prev,
      [newId]: [defaultEntry],
    }));
    setMcxEntries((prev) => ({
      ...prev,
      [newId]: [defaultEntry],
    }));
    setEntries2((prev) => ({
      ...prev,
      [newId]: [defaultEntry],
    }));
    setEntries4((prev) => ({
      ...prev,
      [newId]: [defaultEntry],
    }));
    setEntriesForex((prev) => ({
      ...prev,
      [newId]: [defaultEntry],
    }));
    setEntriesComex((prev) => ({
      ...prev,
      [newId]: [defaultEntry],
    }));
    setEntriesGlobal((prev) => ({
      ...prev,
      [newId]: [defaultEntry],
    }));
  };
//  console.log("🚀 ~ handleAddBrokerBelow ~ ̥:newId",)
  const handleDeleteBroker = (id: string) => {
    if (brokerSections.length === 1) return;

    setBrokerSections((prev) => prev.filter((bid) => bid !== id));

    setBrokerDetails((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
       setEntriesByBroker((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
    setMcxEntries((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
     setEntries2((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
     setEntries4((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
    setEntriesForex((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
    setEntriesComex((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
    setEntriesGlobal((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
    

  };

  const handleBrokerChange = (
    id: string,
    field: "broker_name" | "broker_partnership" | "is_active",
    value: string | boolean
  ) => {
    setBrokerDetails((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: value,
      },
    }));
  };
  const handleAccountTypeSelect = (roleName: string) => {
    console.log("Selected Role:", roleName);
    setSelectedOption(roleName);

    const selectedAccount = AccountList.find(
      (acc: { roleName: string }) => acc.roleName === roleName
    );
    console.log("Found Account:", selectedAccount);

    if (selectedAccount) {
      handleInputChange("accountType", selectedAccount.id.toString());
    }
  };

  // Handle role permission selection
  const handleRoleSelect = (roleName: string) => {
    setSelectedRole(roleName);
    const selectedRole = roleOptions.find(
      (role: { roleName: string }) => role.roleName === roleName
    );
    if (selectedRole) {
      handleInputChange("rolePermission", selectedRole.id.toString());
    }
  };

  const navigate = useNavigate();
  const handleSubmit = () => {
    const brokerDetailsArray = brokerSections.map((id) => ({
      broker_name: brokerDetails[id]?.broker_name || "",
      broker_partnership: brokerDetails[id]?.broker_partnership || "",
      is_active: brokerDetails[id]?.is_active || false,
    }));

    // Prepare the final payload
    const payload = {
      account_setting: {
        accountname: accountSettings.accountname,
        accountcode: accountSettings.accountcode,
        password: accountSettings.password,
        accountType: Number(accountSettings.accountType),
        account_limit: Number(accountSettings.account_limit),
        transactionType: accountSettings.transactionType,
        openingBalance: Number(accountSettings.openingBalance),
        userNotes: accountSettings.userNotes,
        role_permission: selectedRole,
        ...(selectedOption !== "Client" && {
          my_partnership: Number(accountSettings.myPartnership),
          downline_partnership: Number(accountSettings.downlinePartnership),
        }),
        market_access: selected,
      },
      user_setting: {
        order_between_high_low: settings[0].value,
        intraday_auto_square_up: settings[1].value,
        m2m_linked_with_ledger: settings[2].value,
        only_position_squareoff: only,
        band_script_allow: band,
        new_expiry_not_work: market,
        rollover_when_account_stuere_mode: rsm,
        btst_stbt_enable: isOns === "time",
        apply_auto_square: applye,
        order_limit_min: userSettings.order_limit_min,
        order_limit_max: userSettings.order_limit_max,
        alert_percentage: userSettings.alert_percentage,
        beep_on_alert_percentage: userSettings.beep_on_alert_percentage,
        m2m_loss: userSettings.m2m_loss,
        m2m_profit: userSettings.m2m_profit,
        expiry_date_time: dateTime,
        today_square_time: todayTime,
        tomorrow_square_time: tomorrowTime,
        trade_square_time: userSettings.trade_square_time,
        market_access: accountMarketAccess,
      },
      broker_details: brokerDetailsArray,
    };

    console.log("Submitting payload:", payload);

    // Dispatch the API call
    dispatch(createUserRoleWise(payload))
      .unwrap()
      .then((response: any) => {
        console.log("User created successfully:", response);

        // Extract the ID from the response
        const id = response?.data?.data?.id; // Adjust based on your API response structure

        if (id) {
          navigate(`/createaccountEdit/${id}`);
        } else {
          console.warn("No ID found in the API response");
          navigate("/createaccountEdit");
        }
      })
      .catch((error) => {
        console.error("Error creating user:", error);
      });
  };
  console.log("🚀 ~ handleSubmit ~ handleSubmit:", handleSubmit)
  const [activeTab, setActiveTab] = useState<string>("COMEX");
  // const handleToggle = (market: string) => {
  //   if (selected.includes(market)) {
  //     setSelected((prev) => prev.filter((m) => m !== market));
  //   } else {
  //     setSelected((prev) => [...prev, market]);
  //   }
  // };
  const handleToggle = (label: string) => {
    if (selected.includes(label)) {
      setSelected((prev) => prev.filter((item) => item !== label));
      if (activeTab === label) {
        setActiveTab("");
      }
    } else {
      setSelected((prev) => [...prev, label]);
      setActiveTab(label);
    }
  };
  const [entries, setEntries] = useState<Entry[]>([defaultEntry]);

  const handleEntryChange = (index: number, field: string, value: string) => {
    const updated = [...entries];
    updated[index] = { ...updated[index], [field]: value };
    setEntries(updated);
  };

  const handleEntryDelete = (index: number) => {
    const updated = [...entries];
    updated.splice(index, 1);
    setEntries(updated);
  };
  // mcx
  const [entriesmcx, setEntriesMcx] = useState<Entry[]>([defaultEntry]);

  const handleEntryChangemcx = (
    index: number,
    field: string,
    value: string
  ) => {
    const updated = [...entriesmcx];
    updated[index] = { ...updated[index], [field]: value };
    setEntriesMcx(updated);
  };

  const handleEntryDeletemcx = (index: number) => {
    const updated = [...entriesmcx];
    updated.splice(index, 1);
    setEntriesMcx(updated);
  };


  const [brokerSections, setBrokerSections] = useState<BrokerId[]>([
    "broker_1",
  ]);
  const [brokerDetails, setBrokerDetails] = useState<{
    [id: string]: {
      broker_name: string;
      broker_partnership: string;
      is_active: boolean;
    };
  }>({
    broker_1: {
      broker_name: "",
      broker_partnership: "",
      is_active: false,
    },
  });
  const [entriesByBroker, setEntriesByBroker] = useState<{
    [id: string]: Entry[];
  }>({
    broker_1: [defaultEntry],
  });

  const handleAddEntry = () => {
    setEntries([...entries, defaultEntry]);
  };
  const handleAddEntrymcx = () => {
    setEntriesMcx([...entriesmcx, defaultEntry]);
  };
  const handleChange = (
    id: BrokerId,
    index: number,
    field: string,
    value: string
  ) => {
    setEntriesByBroker((prev) => ({
      ...prev,
      [id]: prev[id].map((entry, i) =>
        i === index ? { ...entry, [field]: value } : entry
      ),
    }));
  };

  const handleDelete = (id: BrokerId, index: number) => {
    if ((entriesByBroker[id]?.length || 0) <= 1) return;
    setEntriesByBroker((prev) => ({
      ...prev,
      [id]: prev[id].filter((_, i) => i !== index),
    }));
  };

  const handleAdd = (id: BrokerId) => {
    setEntriesByBroker((prev) => ({
      ...prev,
      [id]: [...(prev[id] || []), defaultEntry],
    }));
  };

  const [scriptEntries, setScriptEntries] = useState<FormEntry[]>([
    { script: "", type: "", minOrder: "", maxOrder: "", positionLimit: "" },
  ]);

  const handleChangeing = (
    index: number,
    field: keyof FormEntry,
    value: string
  ) => {
    const updated = [...scriptEntries];
    updated[index][field] = value;
    setScriptEntries(updated);
  };
  const handleDeleteing = (index: number) => {
    if (scriptEntries.length > 1) {
      const filtered = scriptEntries.filter((_, i) => i !== index);
      setScriptEntries(filtered);
    }
  };
  const handleAdding = () => {
    setScriptEntries([
      ...scriptEntries,
      { script: "", type: "", minOrder: "", maxOrder: "", positionLimit: "" },
    ]);
  };
  const optiones = ["NIFTY", "BANKNIFTY", "ABB", "BERGER"];
  const [selectedScripts, setSelectedScripts] = useState<string[]>([]);

  const handleSelect = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value && !selectedScripts.includes(value)) {
      setSelectedScripts([...selectedScripts, value]);
    }
    e.target.value = "";
  };

  const handleRemove = (script: string) => {
    setSelectedScripts(selectedScripts.filter((s) => s !== script));
  };
  // mcx
  const [marginTypes, setMarginTypes] = useState("lot");
  const [mcxEntries, setMcxEntries] = useState<{ [id: string]: Entry[] }>({
    broker_1: [defaultEntry],
  });

  const handleAdds = (id: BrokerId) => {
    setMcxEntries((prev) => ({
      ...prev,
      [id]: [...(prev[id] || []), defaultEntry],
    }));
  };

  const handleMcxChange = (
    id: BrokerId,
    index: number,
    field: string,
    value: string
  ) => {
    setMcxEntries((prev) => ({
      ...prev,
      [id]: prev[id].map((entry, i) =>
        i === index ? { ...entry, [field]: value } : entry
      ),
    }));
  };

  const handleMcxDelete = (id: BrokerId, index: number) => {
    if ((mcxEntries[id]?.length || 0) <= 1) return;
    setMcxEntries((prev) => ({
      ...prev,
      [id]: prev[id].filter((_, i) => i !== index),
    }));
  };

  const [scriptmcxEntries, setScriptmcxEntries] = useState<FormEntry[]>([
    { script: "", type: "", minOrder: "", maxOrder: "", positionLimit: "" },
  ]);

  const handleChangemcx = (
    index: number,
    field: keyof FormEntry,
    value: string
  ) => {
    const updated = [...scriptmcxEntries];
    updated[index][field] = value;
    setScriptmcxEntries(updated);
  };

  const handleDeletemcx = (index: number) => {
    if (scriptmcxEntries.length > 1) {
      const filtered = scriptmcxEntries.filter((_, i) => i !== index);
      setScriptmcxEntries(filtered);
    }
  };

  const handleAddmcx = () => {
    setScriptmcxEntries([
      ...scriptmcxEntries,
      { script: "", type: "", minOrder: "", maxOrder: "", positionLimit: "" },
    ]);
  };
  const [selectedScriptsmcx, setSelectedScriptsmcx] = useState<string[]>([]);

  const handleSelectmcx = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value && !selectedScriptsmcx.includes(value)) {
      setSelectedScriptsmcx([...selectedScriptsmcx, value]);
    }
    e.target.value = ""; // Reset dropdown
  };
  const handleRemovemcx = (script: string) => {
    setSelectedScriptsmcx(selectedScriptsmcx.filter((s) => s !== script));
  };
  // nopt
  const [marginTypesnopt, setMarginTypesNopt] = useState("lot");
  const [entriesnopt, setEntriesNopt] = useState<Entry[]>([defaultEntry]);

  const handleEntryChangenopt = (
    index: number,
    field: string,
    value: string
  ) => {
    const updated = [...entriesnopt];
    updated[index] = { ...updated[index], [field]: value };
    setEntriesNopt(updated);
  };

  const handleEntryDeletenopt = (index: number) => {
    const updated = [...entriesnopt];
    updated.splice(index, 1);
    setEntriesNopt(updated);
  };

  const handleAddEntrynopt = () => {
    setEntriesNopt([...entriesnopt, defaultEntry]);
  };
  const [scriptnoptEntries, setScriptnoptEntries] = useState<FormEntry[]>([
    { script: "", type: "", minOrder: "", maxOrder: "", positionLimit: "" },
  ]);

  const handleChangenopt = (
    index: number,
    field: keyof FormEntry,
    value: string
  ) => {
    const updated = [...scriptnoptEntries];
    updated[index][field] = value;
    setScriptnoptEntries(updated);
  };

  const handleDeletenopt = (index: number) => {
    if (scriptnoptEntries.length > 1) {
      const filtered = scriptnoptEntries.filter((_, i) => i !== index);
      setScriptnoptEntries(filtered);
    }
  };

  const handleAddnopt = () => {
    setScriptnoptEntries([
      ...scriptnoptEntries,
      { script: "", type: "", minOrder: "", maxOrder: "", positionLimit: "" },
    ]);
  };
  const [selectedScriptsnopt, setSelectedScriptsnopt] = useState<string[]>([]);

  const handleSelectnopt = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value && !selectedScriptsnopt.includes(value)) {
      setSelectedScriptsnopt([...selectedScriptsnopt, value]);
    }
    e.target.value = ""; // Reset dropdown
  };
  const handleRemovenopt = (script: string) => {
    setSelectedScriptsnopt(selectedScriptsnopt.filter((s) => s !== script));
  };
  const [entries2, setEntries2] = useState<{ [id: string]: Entry[] }>({
    broker_1: [defaultEntry],
  });

  const handleAddes = (id: BrokerId) => {
    setEntries2((prev) => ({
      ...prev,
      [id]: [...(prev[id] || []), defaultEntry],
    }));
  };
  const handleChangees = (
    id: BrokerId,
    index: number,
    field: string,
    value: string
  ) => {
    setEntries2((prev) => ({
      ...prev,
      [id]: prev[id].map((entry, i) =>
        i === index ? { ...entry, [field]: value } : entry
      ),
    }));
  };
  const handleDeletees = (id: BrokerId, index: number) => {
    if ((entries2[id]?.length || 0) <= 1) return;
    setEntries2((prev) => ({
      ...prev,
      [id]: prev[id].filter((_, i) => i !== index),
    }));
  };
  // sgx
  const [entriessgx, setEntriesSgx] = useState<Entry[]>([defaultEntry]);

  const handleEntryChangesgx = (
    index: number,
    field: string,
    value: string
  ) => {
    const updated = [...entriessgx];
    updated[index] = { ...updated[index], [field]: value };
    setEntriesSgx(updated);
  };

  const handleEntryDeletesgx = (index: number) => {
    const updated = [...entriessgx];
    updated.splice(index, 1);
    setEntriesSgx(updated);
  };

  const handleAddEntrysgx = () => {
    setEntriesSgx([...entriessgx, defaultEntry]);
  };
  const [marginTypessgx, setMarginTypesSgx] = useState("lot");
  const [scriptsgxEntries, setScriptsgxEntries] = useState<FormEntry[]>([
    { script: "", type: "", minOrder: "", maxOrder: "", positionLimit: "" },
  ]);

  const handleChangesgx = (
    index: number,
    field: keyof FormEntry,
    value: string
  ) => {
    const updated = [...scriptsgxEntries];
    updated[index][field] = value;
    setScriptsgxEntries(updated);
  };

  const handleDeletessgx = (index: number) => {
    if (scriptsgxEntries.length > 1) {
      const filtered = scriptsgxEntries.filter((_, i) => i !== index);
      setScriptsgxEntries(filtered);
    }
  };

  const handleAddsgx = () => {
    setScriptsgxEntries([
      ...scriptsgxEntries,
      { script: "", type: "", minOrder: "", maxOrder: "", positionLimit: "" },
    ]);
  };
  const [entries4, setEntries4] = useState<{ [id: string]: Entry[] }>({
    broker_1: [defaultEntry],
  });

  const handleAdsgx = (id: BrokerId) => {
    setEntries4((prev) => ({
      ...prev,
      [id]: [...(prev[id] || []), defaultEntry],
    }));
  };
  

  const handleChangsgx = (
    id: BrokerId,
    index: number,
    field: string,
    value: string
  ) => {
    setEntries4((prev) => ({
      ...prev,
      [id]: prev[id].map((entry, i) =>
        i === index ? { ...entry, [field]: value } : entry
      ),
    }));
  };
  const handleDeletesgx = (id: BrokerId, index: number) => {
    if ((entries4[id]?.length || 0) <= 1) return;
    setEntries4((prev) => ({
      ...prev,
      [id]: prev[id].filter((_, i) => i !== index),
    }));
  };
  const [selectedScriptssgx, setSelectedScriptssgx] = useState<string[]>([]);

  const handleSelectsgx = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value && !selectedScriptssgx.includes(value)) {
      setSelectedScriptssgx([...selectedScriptssgx, value]);
    }
    e.target.value = ""; // Reset dropdown
  };
  const handleRemovesgx = (script: string) => {
    setSelectedScriptssgx(selectedScriptssgx.filter((s) => s !== script));
  };
  const [marginTypesforex, setMarginTypesForex] = useState("lot");
  const [marginTypescomex, setMarginTypesComex] = useState("lot");
  const [marginTypesglobal, setMarginTypesGlobal] = useState("lot");
  const [marginTypesncds, setMarginTypesNcds] = useState("lot");
  // ncds
  const [entriesncds, setEntriesNcds] = useState<Entry[]>([defaultEntry]);

  const handleEntryChangencds = (
    index: number,
    field: string,
    value: string
  ) => {
    const updated = [...entriesncds];
    updated[index] = { ...updated[index], [field]: value };
    setEntriesNcds(updated);
  };

  const handleEntryDeletencds = (index: number) => {
    const updated = [...entriesncds];
    updated.splice(index, 1);
    setEntriesNcds(updated);
  };

  const handleAddEntryncds = () => {
    setEntriesNcds([...entriesncds, defaultEntry]);
  };

  // global
  const [entriessglobal, setEntriessGlobal] = useState<Entry[]>([defaultEntry]);

  const handleEntryChangeglobal = (
    index: number,
    field: string,
    value: string
  ) => {
    const updated = [...entriessglobal];
    updated[index] = { ...updated[index], [field]: value };
    setEntriessGlobal(updated);
  };

  const handleEntryDeleteglobal = (index: number) => {
    const updated = [...entriessglobal];
    updated.splice(index, 1);
    setEntriessGlobal(updated);
  };

  const handleAddEntryglobal = () => {
    setEntriessGlobal([...entriessglobal, defaultEntry]);
  };
  // comex
  const [entriesscomex, setEntriessComex] = useState<Entry[]>([defaultEntry]);

  const handleEntryChangecomex = (
    index: number,
    field: string,
    value: string
  ) => {
    const updated = [...entriesscomex];
    updated[index] = { ...updated[index], [field]: value };
    setEntriessComex(updated);
  };

  const handleEntryDeletecomex = (index: number) => {
    const updated = [...entriesscomex];
    updated.splice(index, 1);
    setEntriessComex(updated);
  };

  const handleAddEntrycomex = () => {
    setEntriessComex([...entriesscomex, defaultEntry]);
  };

  // forex
  const [entriessforex, setEntriessForex] = useState<Entry[]>([defaultEntry]);

  const handleEntryChangeforex = (
    index: number,
    field: string,
    value: string
  ) => {
    const updated = [...entriessforex];
    updated[index] = { ...updated[index], [field]: value };
    setEntriessForex(updated);
  };

  const handleEntryDeleteforex = (index: number) => {
    const updated = [...entriessforex];
    updated.splice(index, 1);
    setEntriessForex(updated);
  };

  const handleAddEntryforex = () => {
    setEntriessForex([...entriessforex, defaultEntry]);
  };
  // forex
  const [scriptForexEntries, setScriptForexEntries] = useState<FormEntry[]>([
    { script: "", type: "", minOrder: "", maxOrder: "", positionLimit: "" },
  ]);

  const handleChangeForex = (
    index: number,
    field: keyof FormEntry,
    value: string
  ) => {
    const updated = [...scriptForexEntries];
    updated[index][field] = value;
    setScriptForexEntries(updated);
  };

  const handleDeleteForex = (index: number) => {
    if (scriptForexEntries.length > 1) {
      const filtered = scriptForexEntries.filter((_, i) => i !== index);
      setScriptForexEntries(filtered);
    }
  };

  const handleAddForex = () => {
    setScriptForexEntries([
      ...scriptForexEntries,
      { script: "", type: "", minOrder: "", maxOrder: "", positionLimit: "" },
    ]);
  };
  // comex
  const [scriptComexEntries, setScriptComexEntries] = useState<FormEntry[]>([
    { script: "", type: "", minOrder: "", maxOrder: "", positionLimit: "" },
  ]);

  const handleChangeComex = (
    index: number,
    field: keyof FormEntry,
    value: string
  ) => {
    const updated = [...scriptComexEntries];
    updated[index][field] = value;
    setScriptComexEntries(updated);
  };

  const handleDeleteComex = (index: number) => {
    if (scriptComexEntries.length > 1) {
      const filtered = scriptComexEntries.filter((_, i) => i !== index);
      setScriptComexEntries(filtered);
    }
  };

  const handleAddComex = () => {
    setScriptComexEntries([
      ...scriptComexEntries,
      { script: "", type: "", minOrder: "", maxOrder: "", positionLimit: "" },
    ]);
  };
  // global
  const [scriptGlobalEntries, setScriptGlobalEntries] = useState<FormEntry[]>([
    { script: "", type: "", minOrder: "", maxOrder: "", positionLimit: "" },
  ]);

  const handleChangeGlobal = (
    index: number,
    field: keyof FormEntry,
    value: string
  ) => {
    const updated = [...scriptGlobalEntries];
    updated[index][field] = value;
    setScriptGlobalEntries(updated);
  };

  const handleDeleteGlobal = (index: number) => {
    if (scriptGlobalEntries.length > 1) {
      const filtered = scriptGlobalEntries.filter((_, i) => i !== index);
      setScriptGlobalEntries(filtered);
    }
  };

  const handleAddGlobal = () => {
    setScriptGlobalEntries([
      ...scriptGlobalEntries,
      { script: "", type: "", minOrder: "", maxOrder: "", positionLimit: "" },
    ]);
  };

  // ncds
  const [scriptncdsEntries, setScriptncdsEntries] = useState<FormEntry[]>([
    { script: "", type: "", minOrder: "", maxOrder: "", positionLimit: "" },
  ]);

  const handleChangencds = (
    index: number,
    field: keyof FormEntry,
    value: string
  ) => {
    const updated = [...scriptncdsEntries];
    updated[index][field] = value;
    setScriptncdsEntries(updated);
  };

  const handleDeletencds = (index: number) => {
    if (scriptncdsEntries.length > 1) {
      const filtered = scriptncdsEntries.filter((_, i) => i !== index);
      setScriptncdsEntries(filtered);
    }
  };

  const handleAddncds = () => {
    setScriptncdsEntries([
      ...scriptncdsEntries,
      { script: "", type: "", minOrder: "", maxOrder: "", positionLimit: "" },
    ]);
  };
  // 5
  const [entriesForex, setEntriesForex] = useState<{ [id: string]: Entry[] }>({
    broker_1: [defaultEntry],
  });

  const handleAdForex = (id: BrokerId) => {
    setEntriesForex((prev) => ({
      ...prev,
      [id]: [...(prev[id] || []), defaultEntry],
    }));
  };

  const handleChangForex = (
    id: BrokerId,
    index: number,
    field: string,
    value: string
  ) => {
    setEntriesForex((prev) => ({
      ...prev,
      [id]: prev[id].map((entry, i) =>
        i === index ? { ...entry, [field]: value } : entry
      ),
    }));
  };
  const handleDeleteforex = (id: BrokerId, index: number) => {
    if ((entriesForex[id]?.length || 0) <= 1) return;
    setEntriesForex((prev) => ({
      ...prev,
      [id]: prev[id].filter((_, i) => i !== index),
    }));
  };
  // 6
  const [entriesComex, setEntriesComex] = useState<{ [id: string]: Entry[] }>({
    broker_1: [defaultEntry],
  });

  const handleAdComex = (id: BrokerId) => {
    setEntriesComex((prev) => ({
      ...prev,
      [id]: [...(prev[id] || []), defaultEntry],
    }));
  };

  const handleChangComex = (
    id: BrokerId,
    index: number,
    field: string,
    value: string
  ) => {
    setEntriesComex((prev) => ({
      ...prev,
      [id]: prev[id].map((entry, i) =>
        i === index ? { ...entry, [field]: value } : entry
      ),
    }));
  };
  const handleDeletecomex = (id: BrokerId, index: number) => {
    if ((entriesComex[id]?.length || 0) <= 1) return;
    setEntriesComex((prev) => ({
      ...prev,
      [id]: prev[id].filter((_, i) => i !== index),
    }));
  };
  // 7
  const [entriesGlobal, setEntriesGlobal] = useState<{ [id: string]: Entry[] }>(
    {
      broker_1: [defaultEntry],
    }
  );

  const handleAdGlobal = (id: BrokerId) => {
    setEntriesGlobal((prev) => ({
      ...prev,
      [id]: [...(prev[id] || []), defaultEntry],
    }));
  };

  const handleChangGlobal = (
    id: BrokerId,
    index: number,
    field: string,
    value: string
  ) => {
    setEntriesGlobal((prev) => ({
      ...prev,
      [id]: prev[id].map((entry, i) =>
        i === index ? { ...entry, [field]: value } : entry
      ),
    }));
  };
  const handleDeleteglobal = (id: BrokerId, index: number) => {
    if ((entriesGlobal[id]?.length || 0) <= 1) return;
    setEntriesGlobal((prev) => ({
      ...prev,
      [id]: prev[id].filter((_, i) => i !== index),
    }));
  };
  const [selectedScriptsforex, setSelectedScriptsforex] = useState<string[]>(
    []
  );

  const handleSelectforex = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value && !selectedScriptsforex.includes(value)) {
      setSelectedScriptsforex([...selectedScriptsforex, value]);
    }
    e.target.value = ""; // Reset dropdown
  };
  const handleRemoveforex = (script: string) => {
    setSelectedScriptsforex(selectedScriptsforex.filter((s) => s !== script));
  };
  const [selectedScriptsglobal, setSelectedScriptsglobal] = useState<string[]>(
    []
  );

  const handleSelectglobal = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value && !selectedScriptsglobal.includes(value)) {
      setSelectedScriptsglobal([...selectedScriptsglobal, value]);
    }
    e.target.value = ""; // Reset dropdown
  };
  const handleRemoveglobal = (script: string) => {
    setSelectedScriptsglobal(selectedScriptsglobal.filter((s) => s !== script));
  };
  const [selectedScriptscomex, setSelectedScriptscomex] = useState<string[]>(
    []
  );

  const handleSelectcomex = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value && !selectedScriptscomex.includes(value)) {
      setSelectedScriptscomex([...selectedScriptscomex, value]);
    }
    e.target.value = ""; // Reset dropdown
  };
  const handleRemovecomex = (script: string) => {
    setSelectedScriptscomex(selectedScriptscomex.filter((s) => s !== script));
  };

  const [selectedScriptsncds, setSelectedScriptsncds] = useState<string[]>([]);

  const handleSelectncds = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value && !selectedScriptsncds.includes(value)) {
      setSelectedScriptsncds([...selectedScriptsncds, value]);
    }
    e.target.value = ""; // Reset dropdown
  };
  const handleRemovencds = (script: string) => {
    setSelectedScriptsncds(selectedScriptsncds.filter((s) => s !== script));
  };

  return (
    <div>
      <div className="flex justify-start space-x-2 mb-4 px-4">
       
          <>
            <button
              onClick={() => setActiveMode("NORMAL")}
              className={`text-sm font-medium px-4 py-1.5 rounded border ${
                activeMode === "NORMAL"
                  ? "bg-blue-600   dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] text-white"
                  : "bg-gray-100 dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-gray-300 text-gray-800"
              }`}
            >
              Normal Mode
            </button>
             {selectedOption === "Client" && (
            <button
              onClick={() => setActiveMode("PRO")}
              className={`text-sm font-medium px-4 py-1.5 rounded border ${
                activeMode === "PRO"
                  ? "bg-blue-600  dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] text-white"
                  : "bg-gray-100 dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-gray-300 text-gray-800"
              }`}
            >
              Pro Mode
            </button>
             )}
          </>
       
      </div>
      <div className="bg-gradient-main grid grid-cols-1 md:grid-cols-3 gap-3 p-[10px]    rounded-t-xl text-white pt-10">
        <AccountForm
          accountSettings={accountSettings}
          selectedOption={selectedOption}
          selectedRole={selectedRole}
          AccountList={AccountList}
          roleOptions={roleOptions}
          marketOptions={marketOptions}
          selected={selected}
          handleInputChange={handleInputChange}
          handleAccountTypeSelect={handleAccountTypeSelect}
          handleRoleSelect={handleRoleSelect}
          handleSelectAll={handleSelectAll}
          handleToggle={handleToggle}
          isEditMode={false}
        />
        <div>
          <UserSettingsPanel
            selectedOption={selectedOption}
            settings={settings}
            toggleSetting={toggleSetting}
            applye={applye}
            setApplye={setApplye}
            band={band}
            setBand={setBand}
            market={market}
            setMarket={setMarket}
            rsm={rsm}
            setRsm={setRsm}
            isOns={isOns}
            setIsos={setIsos}
            only={only}
            setOnly={setOnly}
            userSettings={userSettings}
            handleUserChange={handleUserChange}
            dateTime={dateTime}
            setDateTime={setDateTime}
            inputRef={inputRef}
            todayTime={todayTime}
            setTodayTime={setTodayTime}
            tomorrowTime={tomorrowTime}
            setTomorrowTime={setTomorrowTime}
            startDateInputRef={startDateInputRef}
            tomorrowDateInputRef={tomorrowDateInputRef}
            allSelected={allSelected}
            handleSelectAllChange={handleSelectAllChange}
            accountMarketAccess={accountMarketAccess}
            marketOptions={marketOptions}
            handleAccountMarketAccessChange={handleAccountMarketAccessChange}
            activeMode={activeMode}
          />
        </div>
        <BrokerDetailsPanel
          selectedOption={selectedOption}
          brokerSections={brokerSections}
          brokerDetails={brokerDetails}
          handleBrokerChange={handleBrokerChange}
          handleDeleteBroker={handleDeleteBroker}
          handleAddBrokerBelow={handleAddBrokerBelow}
          wordValue={wordValue ?? undefined}
        />
      </div>

      <div className="flex justify-end p-4">
        <button
          className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-6 rounded"
          onClick={handleSubmit}
        >
          Create User
        </button>
      </div>

      <div>
        {selectedOption !== "Broker" && (
          <div>
            {/* Render only if option is not Broker */}
            <div>
              <MarketTabs
                selected={selected}
                activeTab={activeTab}
                handleToggle={handleToggle}
                setActiveTab={setActiveTab}
              />
            </div>

            {selected.length > 0 && (
              <>
                {activeTab === "NSE" && (
                  <NSEPanel
                    activeTab={activeTab}
                    selectedOption={selectedOption}
                    entries={entries}
                    handleEntryChange={handleEntryChange}
                    handleEntryDelete={handleEntryDelete}
                    handleAddEntry={handleAddEntry}
                    brokerSections={brokerSections}
                    brokerDetails={brokerDetails}
                    entriesByBroker={entriesByBroker}
                    handleChange={handleChange}
                    handleDelete={handleDelete}
                    handleAdd={handleAdd}
                    marginType={marginType}
                    setMarginType={setMarginType}
                    activeMode={activeMode}
                    scriptEntries={scriptEntries}
                    handleChangeing={handleChangeing}
                    handleDeleteing={handleDeleteing}
                    handleAdding={handleAdding}
                    optiones={optiones}
                    selectedScripts={selectedScripts}
                    handleSelect={handleSelect}
                    handleRemove={(i: number) =>
                      handleRemove(selectedScripts[i])
                    }
                    script={""}
                  />
                )}
                {activeTab === "MCX" && (
                  <MCXPanel
                    activeTab={activeTab}
                    selectedOption={selectedOption}
                    entriesmcx={entriesmcx}
                    handleEntryChangemcx={handleEntryChangemcx}
                    handleEntryDeletemcx={handleEntryDeletemcx}
                    handleAddEntrymcx={handleAddEntrymcx}
                    brokerSections={brokerSections}
                    brokerDetails={brokerDetails}
                    handleMcxChange={handleMcxChange}
                    handleMcxDelete={handleMcxDelete}
                    handleAdds={handleAdds}
                    marginTypes={marginTypes}
                    setMarginTypes={setMarginTypes}
                    activeMode={activeMode}
                    scriptmcxEntries={scriptmcxEntries}
                    handleChangemcx={handleChangemcx}
                    handleDeletemcx={handleDeletemcx}
                    handleAddmcx={handleAddmcx}
                    optiones={optiones}
                    selectedScriptsmcx={selectedScriptsmcx}
                    handleSelectmcx={handleSelectmcx}
                    handleRemovemcx={(i: number) =>
                      handleRemovemcx(selectedScriptsmcx[i])
                    }
                    script={""}
                    mcxEntries={mcxEntries}
                  />
                )}
                {activeTab === "NOPT" && (
                  <NOPTPanel
                    activeTab={activeTab}
                    selectedOption={selectedOption}
                    entriesnopt={entriesnopt}
                    handleEntryChangenopt={handleEntryChangenopt}
                    handleEntryDeletenopt={handleEntryDeletenopt}
                    handleAddEntrynopt={handleAddEntrynopt}
                    brokerSections={brokerSections}
                    brokerDetails={brokerDetails}
                    handleChangenopt={handleChangenopt}
                    handleDeletenopt={handleDeletenopt}
                    handleAddnopt={handleAddnopt}
                    marginTypesnopt={marginTypesnopt}
                    setMarginTypesNopt={setMarginTypesNopt}
                    activeMode={activeMode}
                    scriptnoptEntries={scriptnoptEntries}
                    handleChangees={handleChangees}
                    handleDeletees={handleDeletees}
                    handleAddes={handleAddes}
                    optiones={optiones}
                    selectedScriptsnopt={selectedScriptsnopt}
                    handleSelectnopt={handleSelectnopt}
                    handleRemovenopt={handleRemovenopt}
                    // script={""}
                    entries2={entries2}
                  />
                )}
                {activeTab === "MOPT" && (
                  <MOPTPanel
                    activeTab={activeTab}
                    selectedOption={selectedOption}
                    entriessgx={entriessgx}
                    handleEntryChangesgx={handleEntryChangesgx}
                    handleEntryDeletesgx={handleEntryDeletesgx}
                    handleAddEntrysgx={handleAddEntrysgx}
                    brokerSections={brokerSections}
                    brokerDetails={brokerDetails}
                    handleChangesgx={handleChangesgx}
                    handleDeletessgx={handleDeletessgx}
                    handleAddsgx={handleAddsgx}
                    marginTypessgx={marginTypessgx}
                    setMarginTypesSgx={setMarginTypesSgx}
                    activeMode={activeMode}
                    scriptsgxEntries={scriptsgxEntries}
                    handleChangsgx={handleChangsgx}
                    handleDeletesgx={handleDeletesgx}
                    handleAdsgx={handleAdsgx}
                    optiones={optiones}
                    selectedScriptssgx={selectedScriptssgx}
                    handleSelectsgx={handleSelectsgx}
                    handleRemovesgx={handleRemovesgx}
                    // script={""}
                    entries4={entries4}
                  />
                )}
                {activeTab === "NCDS" && (
                  <NCDSPanel
                    activeTab={activeTab}
                    selectedOption={selectedOption}
                    entriesncds={entriesncds}
                    handleEntryChangencds={handleEntryChangencds}
                    handleEntryDeletencds={handleEntryDeletencds}
                    handleAddEntryncds={handleAddEntryncds}
                    brokerSections={brokerSections}
                    brokerDetails={brokerDetails}
                    handleChangencds={handleChangencds}
                    handleDeletencds={handleDeletencds}
                    handleAddncds={handleAddncds}
                    marginTypesncds={marginTypesncds}
                    setMarginTypesNcds={setMarginTypesNcds}
                    activeMode={activeMode}
                    entries4={entries4}
                    handleChangsgx={handleChangsgx}
                    handleDeletesgx={handleDeletesgx}
                    handleAdsgx={handleAdsgx}
                    optiones={optiones}
                    selectedScriptsncds={selectedScriptsncds}
                    handleSelectncds={handleSelectncds}
                    handleRemovencds={handleRemovencds}
                    scriptncdsEntries={scriptncdsEntries}
                  />
                )}
                {activeTab === "FOREX" && (
                  <ForexPanel
                    activeTab={activeTab}
                    selectedOption={selectedOption}
                    entriessforex={entriessforex}
                    handleEntryChangeforex={handleEntryChangeforex}
                    handleEntryDeleteforex={handleEntryDeleteforex}
                    handleAddEntryforex={handleAddEntryforex}
                    brokerSections={brokerSections}
                    brokerDetails={brokerDetails}
                    handleChangeForex={handleChangeForex}
                    handleDeleteForex={handleDeleteForex}
                    handleAddForex={handleAddForex}
                    marginTypesforex={marginTypesforex}
                    setMarginTypesForex={setMarginTypesForex}
                    activeMode={activeMode}
                    entriesForex={entriesForex}
                    handleChangForex={handleChangForex}
                    handleDeleteforex={handleDeleteforex}
                    handleAdForex={handleAdForex}
                    optiones={optiones}
                    selectedScriptsforex={selectedScriptsforex}
                    handleSelectforex={handleSelectforex}
                    handleRemoveforex={handleRemoveforex}
                    scriptForexEntries={scriptForexEntries}
                  />
                )}
                {activeTab === "COMEX" && (
                  <COMEXPanel
                    activeTab={activeTab}
                    selectedOption={selectedOption}
                    entriesscomex={entriesscomex}
                    handleEntryChangecomex={handleEntryChangecomex}
                    handleEntryDeletecomex={handleEntryDeletecomex}
                    handleAddEntrycomex={handleAddEntrycomex}
                    brokerSections={brokerSections}
                    brokerDetails={brokerDetails}
                    handleChangeComex={handleChangeComex}
                    handleDeleteComex={handleDeleteComex}
                    handleAddComex={handleAddComex}
                    marginTypescomex={marginTypescomex}
                    setMarginTypesComex={setMarginTypesComex}
                    activeMode={activeMode}
                    entriesComex={entriesComex}
                    handleChangComex={handleChangComex}
                    handleDeletecomex={handleDeletecomex}
                    handleAdComex={handleAdComex}
                    optiones={optiones}
                    selectedScriptscomex={selectedScriptscomex}
                    handleSelectcomex={handleSelectcomex}
                    handleRemovecomex={handleRemovecomex}
                    scriptComexEntries={scriptComexEntries}
                    // script={""}
                  />
                )}
                {activeTab === "GLOBAL" && (
                  <GLOBALPanel
                    activeTab={activeTab}
                    selectedOption={selectedOption}
                    entriessglobal={entriessglobal}
                    handleEntryChangeglobal={handleEntryChangeglobal}
                    handleEntryDeleteglobal={handleEntryDeleteglobal}
                    handleAddEntryglobal={handleAddEntryglobal}
                    brokerSections={brokerSections}
                    brokerDetails={brokerDetails}
                    handleChangeGlobal={handleChangeGlobal}
                    handleDeleteGlobal={handleDeleteGlobal}
                    handleAddGlobal={handleAddGlobal}
                    marginTypesglobal={marginTypesglobal}
                    setMarginTypesGlobal={setMarginTypesGlobal}
                    activeMode={activeMode}
                    entriesGlobal={entriesGlobal}
                    handleChangGlobal={handleChangGlobal}
                    handleDeleteglobal={handleDeleteglobal}
                    handleAdGlobal={handleAdGlobal}
                    optiones={optiones}
                    selectedScriptsglobal={selectedScriptsglobal}
                    handleSelectglobal={handleSelectglobal}
                    handleRemoveglobal={handleRemoveglobal}
                    scriptGlobalEntries={scriptGlobalEntries}
                  />
                )}
              </>
            )}
            {selected.length > 0 && (
              <div className="flex justify-end p-4">
                <button
                  className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-6 rounded"
                  onClick={handleSubmit}
                  disabled
                >
                  
                  Create User
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AccountSettingsPage;
