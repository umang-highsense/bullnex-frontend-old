import { useCallback, useEffect, useState } from "react";
import ScriptList from "../../modals/PlaceScriptModal";
import TradeOrderModal from "../../modals/TradeOrderModal";
import AllScriptModal from "../../modals/AllScriptModal";
import { HiOutlineArrowsExpand } from "react-icons/hi";
import { HiArrowsPointingIn } from "react-icons/hi2";
import DataTable from "react-data-table-component";
import { useTheme } from "../../context/ThemeContext";
import axios from "axios";
import { API, EndPoint } from "../api/serverApi";
import { useAppDispatch } from "../../store/hooks";
import { addScriptToWatchlist, removeAllScripts } from "../../store/apiThunks";

const ChevronUpIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="inline-block"
  >
    <polyline points="18 15 12 9 6 15"></polyline>
  </svg>
);

const ChevronDownIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="inline-block"
  >
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

// Arrow icons for positive/negative changes
const ArrowUpIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="inline-block"
  >
    <polygon points="12 2 22 20 2 20"></polygon>
  </svg>
);

const ArrowDownIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="inline-block"
  >
    <polygon points="12 22 2 4 22 4"></polygon>
  </svg>
);

type MarketDataRow = {
  Token: any;
  Script: string;
  "Bid Rate": string | number;
  "Ask Rate": string | number;
  LTP: string | number;
  "Change(%)": string | number;
  "Net Change": string | number;
  High: string | number;
  Low: string | number;
  Open: string | number;
  Close: string | number;
  Ltt: string | number;
  "Last Trade Time": string | number;
  Chart: string;
  Volume: string | number;
};

type MarketSectionProps = {
  title: string;
  exchange: string;
  data: MarketDataRow[];
  onAddScript?: (script: MarketDataRow) => void;
  existingTokens?: number[];
  onRemoveScript?: (script: any) => void; // Add this line
  refreshData?: (script: any) => void; // Add this line
  onVisibleTokensChange?: (exchange: string, tokens: number[]) => void;
};

const MarketSection = ({
  title,
  data,
  onAddScript,
  exchange,
  existingTokens,
  onRemoveScript,
  refreshData,
  onVisibleTokensChange,
}: MarketSectionProps) => {
  const [showTable, setShowTable] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalAction, setModalAction] = useState<"buy" | "sell">("buy");
  const [selectedSymbol, setSelectedSymbol] = useState("");
  const [selectedPrice, setSelectedPrice] = useState(0);
  const [showScriptList, setShowScriptList] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [localScripts, setLocalScripts] = useState<[]>([]);
  const [loadingScripts, setLoadingScripts] = useState(false);
  const [errorScripts, setErrorScripts] = useState(null);
  const [selectedRow, setSelectedRow] = useState<MarketDataRow | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Filter data based on search term
  const filteredData = data.filter((row) =>
    Object.values(row).some((val) =>
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    updateVisibleTokens();
  };

  // Handle rows per page change
  const handleRowsPerPageChange = (newRowsPerPage: number, page: number) => {
    setRowsPerPage(newRowsPerPage);
    setCurrentPage(page);
    updateVisibleTokens();
  };

  const updateVisibleTokens = useCallback(() => {
    if (!onVisibleTokensChange) return;

    const startIndex = (currentPage - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    const visibleData = filteredData.slice(startIndex, endIndex);

    const currentVisibleTokens = visibleData
      .map((row) => row.Token)
      .filter((token) => token !== undefined) as number[];

    // Only update if tokens have changed
    onVisibleTokensChange(exchange, currentVisibleTokens);
  }, [filteredData, currentPage, rowsPerPage, onVisibleTokensChange, exchange]);

  // Call updateVisibleTokens when data changes
  useEffect(() => {
    updateVisibleTokens();
  }, [updateVisibleTokens]);

  const paginationOptions = {
    paginationPerPage: rowsPerPage,
    paginationRowsPerPageOptions: [10, 25, 50, 100],
    onChangePage: handlePageChange,
    onChangeRowsPerPage: handleRowsPerPageChange,
  };

  useEffect(() => {
    if (showModal) {
      fetchScriptsForExchange();
    }
  }, [showModal]);
  const dispatch = useAppDispatch();

  const handleRemoveAll = async () => {
    try {
      const response = await dispatch(
        removeAllScripts({ market_access: exchange })
      );
      // You might want to refresh the data after removing all scripts
      if (removeAllScripts.fulfilled.match(response)) {
        // Optionally show a success message or refresh the data
        console.log("All scripts removed successfully");
        // You might want to call a function to refresh the data here
      }
    } catch (error) {
      console.error("Failed to remove all scripts:", error);
    }
  };

  const fetchScriptsForExchange = async () => {
    setLoadingScripts(true);
    setErrorScripts(null);
    try {
      const token = localStorage.getItem("jwt");
      const sessionKey = localStorage.getItem("sessionkey"); // Get sessionkey from localStorage
      const response = await axios.get(
        `${API.BaseUrl}${EndPoint.watch_list}?exchange=${exchange}`,
        {
          headers: {
            Authorization: `Bearer ${token || ""}`,
            "X-session-Key": sessionKey || "", // Pass the sessionkey in headers
          },
        }
      );

      setLocalScripts(response.data.data?.data || []);
    } catch (error: any) {
      setErrorScripts(error);
      if (error.response?.status === 401) {
        localStorage.removeItem("jwt");
        localStorage.removeItem("sessionkey");
        if (typeof window !== "undefined") {
          window.location.href = "/loginIn";
        }
      }
    } finally {
      setLoadingScripts(false);
    }
  };

  const handleAddScriptClick = () => {
    fetchScriptsForExchange();
    setShowScriptList(true);
  };

  // Handle cell clicks for Bid Rate (Buy) and Ask Rate (Sell)
  const handleCellClick = (header: string, rowItem: MarketDataRow) => {
    if (header === "Bid Rate") {
      setModalAction("buy");
      setSelectedSymbol(String(rowItem.Script));
      setSelectedPrice(Number(rowItem["Bid Rate"]) || 0);
      setSelectedRow(rowItem); // Add this line to store the entire row
      setIsModalOpen(true);
    } else if (header === "Ask Rate") {
      setModalAction("sell");
      setSelectedSymbol(String(rowItem.Script));
      setSelectedPrice(Number(rowItem["Ask Rate"]) || 0);
      setSelectedRow(rowItem); // Add this line to store the entire row
      setIsModalOpen(true);
    }
  };
  // const handleExit = () => {
  //   console.log("Exited position!");
  //   setShowModal(false);
  // };
  // full screen
  //  const tableRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const handleFullscreen = () => {
    setIsFullscreen((prev) => !prev);
  };

  // Column headers for the table
  // const headers = [
  //   "Script",
  //   "Bid Rate",
  //   "Ask Rate",
  //   "LTP",
  //   "Change(%)",
  //   "Net Change",
  //   "High",
  //   "Low",
  //   "Open",
  //   "Close",
  //   "Ltt",
  //   "Last Trade Time",
  //   "Volume",
  //   "Chart",
  //   "Remove",
  // ];

  // Columns that should get background coloring
  // const backgroundColoredColumns = ["Bid Rate", "Ask Rate", "LTP"];

  // Columns that should show arrows
  // const arrowColumns = ["Change(%)"]; // "Net Change"

  // Clickable columns
  // const clickableColumns = ["Bid Rate", "Ask Rate"];

  // const handleAddScript = (script: any) => {
  //   if (!onAddScript) return;

  //   const newScript: MarketDataRow = {
  //     Script: script.tradingsymbol,
  //     "Bid Rate": "N/A",
  //     "Ask Rate": "N/A",
  //     LTP: script.last_price || 0,
  //     "Change(%)": "0%",
  //     "Net Change": "0%",
  //     High: "N/A",
  //     Low: "N/A",
  //     Open: "N/A",
  //     Close: "N/A"
  //   };

  //   onAddScript(newScript);
  // };

  // Theme for dark/light mode
  // const theme = {
  //   dark: {
  //     "--background-color":
  //       "linear-gradient(to_right, rgb(10,10,10), rgb(14,14,15), rgba(5,5,5,0.86))",
  //     "--hover-color": "rgb(39, 39, 42)",
  //     "--header-bg": "linear-gradient(to_bottom_right, #0d0d0d, #1c1c1c)",
  //     "--header-text": "rgb(229, 229, 229)",
  //     text: {
  //       primary: "#ffffff",
  //       secondary: "#aaaaaa",
  //     },
  //     divider: {
  //       default: "#2d2d2d",
  //     },
  //     background: {
  //       default: "transparent",
  //     },
  //   },
  //   light: {
  //     "--background-color": "#ffffff",
  //     "--hover-color": "#f5f5f5",
  //     "--header-bg": "#f8f9fa",
  //     "--header-text": "#495057",
  //     text: {
  //       primary: "#000000",
  //       secondary: "#333333",
  //     },
  //     divider: {
  //       default: "#e0e0e0",
  //     },
  //     background: {
  //       default: "transparent",
  //     },
  //   },
  // };
  const { theme } = useTheme();

  const isDarkMode: boolean = theme === "dark";
  const customStyles = {
    table: {
      style: {
        background: isDarkMode
          ? "linear-gradient(to right, rgb(10,10,10), rgb(14,14,15), rgba(5,5,5,0.86))"
          : "#fff",
        border: isDarkMode ? "1px solid #2d2d2d" : "1px solid #e5e7eb",
      },
    },
    rows: {
      style: {
        background: isDarkMode
          ? "linear-gradient(to right, rgb(10,10,10), rgb(14,14,15), rgba(5,5,5,0.86))"
          : "#fff",
        borderBottom: isDarkMode ? "1px solid #2d2d2d" : "1px solid #e5e7eb",
      },
      highlightOnHoverStyle: {
        backgroundColor: isDarkMode ? "#101828" : "rgba(0, 0, 0, 0.08)",
        borderBottomColor: "transparent",
        outline: "none",
      },
    },
    headCells: {
      style: {
        background: isDarkMode ? "#0a0a0a" : "#fff",
        color: isDarkMode ? "#fff" : "#000",
        borderBottom: isDarkMode
          ? "1px solid #2d2d2d !important"
          : "1px solid #e5e7eb",
      },
    },
    cells: {
      style: {
        background: isDarkMode
          ? "linear-gradient(to right, rgb(10,10,10), rgb(14,14,15), rgba(5,5,5,0.86))"
          : "#fff",
        color: isDarkMode ? "#fff" : "#000",
        borderBottom: isDarkMode ? "1px solid #2d2d2d" : "1px solid #e5e7eb",
        fontSize: "12px",
        paddingRight: "0px",
        paddingLeft: "13px",
      },
    },
    pagination: {
      style: {
        background: isDarkMode
          ? "linear-gradient(to right, rgb(10,10,10), rgb(14,14,15), rgba(5,5,5,0.86))"
          : "#fff",
        color: isDarkMode ? "#fff" : "#000",
        borderTop: isDarkMode ? "1px solid #2d2d2d" : "1px solid #e5e7eb",
        minHeight: "56px",
      },
      pageButtonsStyle: {
        color: isDarkMode ? "#fff" : "#000",
        fill: isDarkMode ? "#fff" : "#000",
        "&:hover": {
          backgroundColor: isDarkMode ? "#1f2937" : "#f3f4f6",
        },
        "&:focus": {
          outline: "none",
          boxShadow: `0 0 0 2px ${isDarkMode ? "#fff" : "#000"}44`,
        },
      },
    },
    highlightOnHover: {
      style: {
        background: isDarkMode
          ? "linear-gradient(to right, rgb(10,10,10), rgb(14,14,15), rgba(5,5,5,0.86))"
          : "#fff",
        color: isDarkMode ? "#fff" : "#000",
        borderBottom: isDarkMode ? "1px solid #2d2d2d " : "1px solid #e5e7eb",
      },
    },
  };
  const formatCell = (cell: any, row: MarketDataRow, column: any) => {
    const ltpValue = row.LTP;
    const changePercentString = String(row["Change(%)"]);
    const netChangeValue = row["Net Change"];
    const changePercentNumber = parseFloat(changePercentString);

    const isSpecialGrayRow =
      Number(ltpValue) === 0 &&
      (changePercentNumber === 0 || changePercentString === "0") &&
      Number(netChangeValue) === 0;

    const isNegativeRow =
      !isSpecialGrayRow &&
      !isNaN(changePercentNumber) &&
      changePercentNumber < 0;

    const isPositiveRow =
      !isSpecialGrayRow &&
      !isNaN(changePercentNumber) &&
      changePercentNumber > 0;

    // For Change(%) column
    if (column.selector === "Change(%)") {
      let arrowIcon = null;
      let arrowColor = "";

      if (isSpecialGrayRow) {
        arrowIcon = null;
      } else if (isNegativeRow) {
        arrowIcon = <ArrowDownIcon />;
        arrowColor = "text-red-500 dark:text-red-400";
      } else if (isPositiveRow) {
        arrowIcon = <ArrowUpIcon />;
        arrowColor = "text-green-500 dark:text-[#00f836]";
      }

      return (
        <div className="flex items-center justify-center gap-1">
          <span>{cell}</span>
          {arrowIcon && <span className={arrowColor}>{arrowIcon}</span>}
        </div>
      );
    }

    // For Bid Rate, Ask Rate, LTP columns
    if (["Bid Rate", "Ask Rate", "LTP"].includes(column.selector)) {
      let textColorClass = "text-gray-800 dark:text-gray-100";

      if (isSpecialGrayRow) {
        textColorClass = "text-gray-500 dark:text-[#a7a7a7]";
      } else if (isNegativeRow) {
        textColorClass = "text-red-500 text-sm font-semibold dark:text-red-600";
      } else if (isPositiveRow) {
        textColorClass = "text-green-500 font-semibold dark:text-[#00f836]";
      }

      return <span className={textColorClass}>{cell}</span>;
    }

    // Default cell rendering
    return cell;
  };

  const handleRemoveScript = async (script: MarketDataRow) => {
    if (!onRemoveScript || !script.Token || !existingTokens) return;

    try {
      // Filter out the token we're removing
      const remainingTokens = existingTokens.filter(
        (token) => token != script.Token
      );

      console.log("Remaining tokens after removal:", remainingTokens);

      // Pass only the remaining tokens to the parent
      onRemoveScript(remainingTokens);

      console.log(
        `Script ${script.Script} (Token: ${script.Token}) removed successfully`
      );
    } catch (error) {
      console.error("Failed to remove script:", error);
    }
  };

  // Columns configuration for DataTable
  const columns = [
    {
      name: "Script",
      selector: (row: MarketDataRow) => row.Script,
      sortable: true,
      cell: (row: MarketDataRow) => {
        // Determine conditions
        const ltpValue = Number(row.LTP);
        const changePercentString = String(row["Change(%)"]);
        const changePercentNumber = parseFloat(changePercentString);
        const netChangeValue = Number(row["Net Change"]);

        const isSpecialGrayRow =
          ltpValue === 0 &&
          (changePercentNumber === 0 || changePercentString === "0") &&
          netChangeValue === 0;

        const isNegativeRow =
          !isSpecialGrayRow &&
          !isNaN(changePercentNumber) &&
          changePercentNumber < 0;

        const isPositiveRow =
          !isSpecialGrayRow &&
          !isNaN(changePercentNumber) &&
          changePercentNumber > 0;

        // Set border color
        let borderColor = "";
        if (isSpecialGrayRow) {
          borderColor = "#6B7280"; // gray-500
        } else if (isNegativeRow) {
          borderColor = "red"; // red-500
        } else if (isPositiveRow) {
          borderColor = "#00f836"; // green-500
        }

        return (
          <div
            className="relative group"
            style={{
              borderLeft: `2px solid ${borderColor}`,
              paddingLeft: "6px",
              height: "100%",
              display: "flex",
              alignItems: "center",
            }}
          >
            {row.Script}
            <div className="absolute z-10 hidden group-hover:block bg-gray-800 text-white text-xs rounded py-1 px-2 bottom-full mb-2 left-15 transform -translate-x-1/2 whitespace-nowrap">
              Last Trade: {row["Last Trade Time"]}
              <div className="absolute w-2 h-2 bg-gray-800 rotate-45 bottom-0 left-1/2 -mb-1 -translate-x-1/2"></div>
            </div>
          </div>
        );
      },
    },
    {
      name: "Bid Rate",
      selector: (row: MarketDataRow) => row["Bid Rate"],
      sortable: true,
      cell: (row: MarketDataRow) => (
        <div
          onClick={() => handleCellClick("Bid Rate", row)}
          className="text-blue-600 cursor-pointer hover:underline text-sm"
        >
          {formatCell(row["Bid Rate"], row, { selector: "Bid Rate" })}
        </div>
      ),
    },
    {
      name: "Ask Rate",
      selector: (row: MarketDataRow) => row["Ask Rate"],
      sortable: true,
      cell: (row: MarketDataRow) => (
        <div
          onClick={() => handleCellClick("Ask Rate", row)}
          className="text-red-600 cursor-pointer hover:underline"
        >
          {formatCell(row["Ask Rate"], row, { selector: "Ask Rate" })}
        </div>
      ),
    },
    {
      name: "LTP",
      selector: (row: MarketDataRow) => row.LTP,
      sortable: true,
      cell: (row: MarketDataRow) =>
        formatCell(row.LTP, row, { selector: "LTP" }),
    },
    {
      name: "Change(%)",
      selector: (row: MarketDataRow) => row["Change(%)"],
      sortable: true,
      cell: (row: MarketDataRow) =>
        formatCell(row["Change(%)"], row, { selector: "Change(%)" }),
    },
    {
      name: "Net Change",
      selector: (row: MarketDataRow) => row["Net Change"],
      sortable: true,
    },
    {
      name: "High",
      selector: (row: MarketDataRow) => row.High,
      sortable: true,
    },
    {
      name: "Low",
      selector: (row: MarketDataRow) => row.Low,
      sortable: true,
    },
    {
      name: "Open",
      selector: (row: MarketDataRow) => row.Open,
      sortable: true,
    },
    {
      name: "Close",
      selector: (row: MarketDataRow) => row.Close,
      sortable: true,
    },
    // {
    //   name: "Ltt",
    //   selector: (row: MarketDataRow) => row.Ltt,
    //   sortable: true,
    // },
    // {
    //   name: "Last Trade Time",
    //   selector: (row: MarketDataRow) => row["Last Trade Time"],
    //   sortable: true,
    // },
    {
      name: "Volume",
      selector: (row: MarketDataRow) => row.Volume,
      sortable: true,
    },
    // {
    //   name: "Chart",
    //   selector: (row: MarketDataRow) => row.Chart,
    //   cell: () => <span>Chart</span>, // Replace with actual chart component if needed
    // },
    {
      name: "Remove",
      cell: (row: MarketDataRow) => (
        <span
          className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 cursor-pointer"
          onClick={() => handleRemoveScript(row)}
        >
          ✕
        </span>
      ),
      button: true,
      ignoreRowClick: true,
      allowOverflow: true,
    },
  ];

  const handleAddAllScripts = async (scriptsToAdd: any[]) => {
    console.log("🚀 ~ handleAddAllScripts ~ scriptsToAdd:", scriptsToAdd);
    if (!onAddScript || !scriptsToAdd.length) return;

    try {
      // Filter out scripts that are already in the watchlist
      const newScripts = scriptsToAdd.filter(
        (script) => !existingTokens?.includes(script.instrument_token)
      );

      if (newScripts.length === 0) {
        console.log("All scripts are already in the watchlist");
        setShowModal(false);
        return;
      }

      // Prepare tokens to add (only new ones)
      const tokensToAdd = newScripts.map((script) => script.instrument_token);

      // Call the API to add all scripts
      const response = await dispatch(
        addScriptToWatchlist({
          instrument_tokens: tokensToAdd,
          market_access: exchange,
        })
      );

      if (addScriptToWatchlist.fulfilled.match(response)) {
        // Add each new script to the local state
        newScripts.forEach((script) => {
          const newScript: MarketDataRow = {
            Token: script.instrument_token,
            Script: script.tradingsymbol,
            "Bid Rate": "N/A",
            "Ask Rate": "N/A",
            LTP: script.last_price || 0,
            "Change(%)": "0%",
            "Net Change": "0%",
            High: "N/A",
            Low: "N/A",
            Open: "N/A",
            Close: "N/A",
            Ltt: "N/A",
            "Last Trade Time": "N/A",
            Chart: "N/A",
            Volume: "N/A",
          };
          onAddScript(newScript);
        });
        setShowModal(false);
      }
    } catch (error) {
      console.error("Failed to add all scripts:", error);
    }
  };

  return (
    <>
      <div
        className={`rounded-t-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]   overflow-auto transition-all duration-300 ${
          isFullscreen
            ? "fixed top-20 left-0 w-full  h-full bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] z-50"
            : "w-full"
        }`}
      >
        <div className="rounded-t-xl  border border-gray-200 bg-white p-2 dark:border-[rgb(5,5,6)] dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] md:px-3 py-4 ">
          {/* Title, Search, Buttons Row */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 ">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full md:w-auto">
              <h2
                className="font-semibold text-xl text-gray-800 dark:text-white cursor-pointer whitespace-nowrap"
                onClick={() => setShowTable((prev) => !prev)}
              >
                {title}
              </h2>
              <input
                type="text"
                placeholder="Search here..."
                className="p-2 border border-gray-300 dark:border-[#2d2d2d] rounded-md bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] text-gray-900 dark:text-gray-100 w-full sm:w-auto md:max-w-xs focus:ring-2 focus:ring-blue-500 outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="flex flex-wrap gap-2 justify-start md:justify-end">
              <button
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md text-sm shadow-md transition-colors dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b]"
                onClick={() => setShowModal(true)}
              >
                Add All Script
              </button>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md text-sm shadow-md transition-colors dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b]">
                Add New Expiry
              </button>
              <button
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md text-sm shadow-md transition-colors dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b]"
                onClick={handleAddScriptClick}
              >
                Add New Script
              </button>
              <button
                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md text-sm shadow-md transition-colors dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b]"
                onClick={handleRemoveAll}
              >
                Remove All
              </button>
              <button
                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md text-sm shadow-md transition-colors dark:bg-gradient-to-r dark:from-[#6659b0] dark:to-[#b4735b]"
                onClick={handleFullscreen}
              >
                {isFullscreen ? (
                  <HiArrowsPointingIn />
                ) : (
                  <HiOutlineArrowsExpand />
                )}
              </button>
              <button
                onClick={() => setShowTable((prev) => !prev)}
                className="text-lg p-1 text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 flex items-center rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label={showTable ? "Hide table" : "Show table"}
              >
                {showTable ? <ChevronUpIcon /> : <ChevronDownIcon />}
              </button>
            </div>
          </div>
        </div>

        {showTable && (
          <div className="rounded shadow-md">
            <DataTable
              columns={columns}
              data={filteredData}
              className="w-full"
              customStyles={customStyles}
              pagination
              {...paginationOptions}
              highlightOnHover
              pointerOnHover
              responsive
              striped
              noDataComponent={
                <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                  No data matches your search or no data available.
                </div>
              }
            />
          </div>
        )}
      </div>
      {/* Script List Modal */}
      {showScriptList && (
        <ScriptList
          onClose={() => setShowScriptList(false)}
          onAddScript={onAddScript}
          exchange={exchange}
          scripts={localScripts}
          loading={loadingScripts}
          error={errorScripts}
          existingTokens={existingTokens}
        />
      )}
      {showModal && (
        <AllScriptModal
          onClose={() => setShowModal(false)}
          onConfirm={handleAddAllScripts}
          scripts={localScripts}
          existingTokens={existingTokens}
        />
      )}
      {/* {isModalOpen && <TradeOrderModal onClose={() => setIsModalOpen(false)} />} */}
      {isModalOpen && (
        <TradeOrderModal
          onClose={() => setIsModalOpen(false)}
          selectedSymbol={selectedSymbol}
          selectedPrice={selectedPrice}
          action={modalAction}
          rowData={selectedRow}
          onTradeComplete={refreshData}
        />
      )}
    </>
  );
};

export default MarketSection;

{
  /* <table className="w-full text-sm text-center border-collapse dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))]">
            <thead className="bg-gray-100 text-gray-900 dark:text-gray-200 dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)]">
              <tr>
                {headers.map((header) => (
                  <th key={header} className="p-3 border border-gray-300 dark:border-[#2d2d2d] font-semibold">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredData.length > 0 ? (
                filteredData.map((rowItem, idx) => {
                  const ltpValue = rowItem.LTP;
                  const changePercentString = String(rowItem["Change(%)"]);
                  const netChangeValue = rowItem["Net Change"];
                  const changePercentNumber = parseFloat(changePercentString);

                  const isSpecialGrayRow =
                    Number(ltpValue) === 0 &&
                    (changePercentNumber === 0 || changePercentString === "0") &&
                    Number(netChangeValue) === 0;

                  const isNegativeRow =
                    !isSpecialGrayRow && !isNaN(changePercentNumber) && changePercentNumber < 0;

                  const isPositiveRow =
                    !isSpecialGrayRow && !isNaN(changePercentNumber) && changePercentNumber > 0;

                  const trClasses = "bg-white  hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors duration-150 ease-in-out dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:border !border-[#444444]";

                  return (
                    <tr key={idx} className={trClasses}>
                      {headers.map((header) => {
                        if (header === "Remove") {
                          return (
                            <td key={header} className="p-3 border border-gray-300 dark:border-[#2d2d2d] text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 cursor-pointer">
                              ✕
                            </td>
                          );
                        }

                        const cellValue = String(rowItem[header as keyof MarketDataRow] ?? '');

                        let cellBgClass = "";
                        let cellTextColorClass = "text-gray-800 dark:text-gray-100";
                        let cursorClass = "";

                        if (backgroundColoredColumns.includes(header)) {
                          if (isSpecialGrayRow) {
                            // cellBgClass = "bg-gray-500 dark:bg-gray-600";
                            cellTextColorClass = "text-gray-500 dark:text-[#a7a7a7]";
                          } else if (isNegativeRow) {
                            // cellBgClass = "bg-red-500 dark:bg-red-600";
                            cellTextColorClass = "text-red-500 font-semibold dark:text-red-600";
                          } else if (isPositiveRow) {
                            // cellBgClass = "bg-green-500 dark:bg-green-600";
                            cellTextColorClass = "text-green-500 font-semibold dark:text-[#00f836]";
                          }
                        }

                        if (clickableColumns.includes(header)) {
                          cursorClass = "cursor-pointer hover:opacity-80";
                        }

                        if (arrowColumns.includes(header)) {
                          let arrowIcon = null;
                          let arrowColor = "";

                          if (isSpecialGrayRow) {
                            arrowIcon = null;
                          } else if (isNegativeRow) {
                            arrowIcon = <ArrowDownIcon />;
                            arrowColor = "text-red-500 dark:text-red-400";
                          } else if (isPositiveRow) {
                            arrowIcon = <ArrowUpIcon />;
                            arrowColor = "text-green-500 dark:text-[#00f836]";
                          }

                          return (
                            <td
                              key={header}
                              className={`p-3 border border-gray-300 dark:border-[#2d2d2d] ${cellTextColorClass}`}
                            >

                              <div className="flex items-center justify-center gap-1">
                                <span>{cellValue}</span>
                                {arrowIcon && (
                                  <span className={arrowColor}>
                                    {arrowIcon}
                                  </span>
                                )}

                              </div>
                            </td>
                          );
                        }

                        return (
                          <td
                            key={header}
                            className={`p-3 border border-gray-300 dark:border-[#2d2d2d] ${cellBgClass} ${cellTextColorClass} ${cursorClass}`}
                            onClick={() => clickableColumns.includes(header) && handleCellClick(header, rowItem)}
                          >
                            {cellValue}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={headers.length} className="p-4 text-center text-gray-500 dark:text-gray-400">
                    No data matches your search or no data available.
                  </td>
                </tr>
              )}
            </tbody>
              </table> */
}
