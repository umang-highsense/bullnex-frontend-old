import React from "react";
import DataTable, { TableColumn } from "react-data-table-component";
import { ArrowUpIcon, ArrowDownIcon } from "@heroicons/react/24/solid";

type MarketDataRow = {
  [key: string]: any;
};

interface MarketDataTableProps {
  data: MarketDataRow[];
  headers: string[];
  isDarkMode?: boolean;
}

const MarketDataTable: React.FC<MarketDataTableProps> = ({ data, headers, isDarkMode = false }) => {
  const backgroundColoredColumns = ["Change(%)", "Net Change"];
  const clickableColumns = ["Script"];
  const arrowColumns = ["Change(%)"];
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
        borderBottom: isDarkMode ? "1px solid #2d2d2d !important" : "1px solid #e5e7eb",
      },
    },
    cells: {
      style: {
        background: isDarkMode
          ? "linear-gradient(to right, rgb(10,10,10), rgb(14,14,15), rgba(5,5,5,0.86))"
          : "#fff",
        color: isDarkMode ? "#fff" : "#000",
        borderBottom: isDarkMode ? "1px solid #2d2d2d" : "1px solid #e5e7eb",
      },
    },
  };


  const columns: TableColumn<MarketDataRow>[] = headers.map((header) => {
    return {
      name: header,
      selector: (row) => row[header] ?? "",
      cell: (row) => {
        const cellValue = String(row[header] ?? "");
        const ltpValue = Number(row.LTP);
        const changePercentString = String(row["Change(%)"]);
        const netChangeValue = Number(row["Net Change"]);
        const changePercentNumber = parseFloat(changePercentString);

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

        let cellClass = "text-gray-800 dark:text-gray-100";

        if (backgroundColoredColumns.includes(header)) {
          if (isSpecialGrayRow) {
            cellClass = "text-gray-500 dark:text-[#a7a7a7]";
          } else if (isNegativeRow) {
            cellClass = "text-red-500 font-semibold dark:text-red-600";
          } else if (isPositiveRow) {
            cellClass = "text-green-500 font-semibold dark:text-[#00f836]";
          }
        }

        let arrowIcon: React.ReactNode = null;
        if (arrowColumns.includes(header)) {
          if (isNegativeRow) {
            arrowIcon = <ArrowDownIcon className="w-4 h-4 text-red-500 dark:text-red-400" />;
          } else if (isPositiveRow) {
            arrowIcon = <ArrowUpIcon className="w-4 h-4 text-green-500 dark:text-[#00f836]" />;
          }
        }

        if (header === "Remove") {
          return (
            <span className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 cursor-pointer">
              ✕
            </span>
          );
        }

        return (
          <div
            className={`flex items-center gap-1 ${clickableColumns.includes(header) ? "cursor-pointer hover:opacity-80" : ""}`}
          >
            <span className={cellClass}>{cellValue}</span>
            {arrowIcon}
          </div>
        );
      },
      sortable: true,
      wrap: true,
      center: true,
    };
  });

  return (
    <div className="w-full">
      <DataTable
        columns={columns}
        data={data}
        responsive
        highlightOnHover
        striped
        dense
        pagination
        paginationPerPage={10} // default rows per page
        paginationRowsPerPageOptions={[10, 20, 30, 50, 100]} // options for rows per page
        paginationComponentOptions={{
          rowsPerPageText: "Rows per page:",
          rangeSeparatorText: "of",
          selectAllRowsItem: true,
          selectAllRowsItemText: "All"
        }}
        customStyles={customStyles}
        noDataComponent={
          <div className="p-4 text-center text-gray-500 dark:text-gray-400">
            No data matches your search or no data available.
          </div>
        }
      />
    </div>


  );
};

export default MarketDataTable;
