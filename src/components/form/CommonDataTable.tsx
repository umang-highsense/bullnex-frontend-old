import DataTable, { TableColumn } from "react-data-table-component";

interface CommonDataTableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  title?: string;
  isDarkMode?: boolean;
}

function CommonDataTable<T>({
  columns,
  data,
  title,
  isDarkMode = false,
}: CommonDataTableProps<T>) {
  console.log("🚀 ~ isDarkMode:", isDarkMode);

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
      },
    },
  };

  return (
    // <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
    <div
      className={`rounded-2xl border p-5 md:p-6
        ${
          isDarkMode
            ? "!border-[#2d2d2d] bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))]"
            : "border-gray-300 bg-white"
        }`}
    >
      {title && (
        <h3
          className={`text-lg mb-4 leading-snug  ${
            isDarkMode ? "text-white dark:border-[#2d2d2d]" : "text-gray-900"
          }`}
        >
          {title}
        </h3>
      )}
      <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
        <DataTable
          columns={columns}
          data={data}
          striped
          highlightOnHover
          persistTableHead
          responsive
          customStyles={customStyles}
        />
      </div>
    </div>
    // </div>
  );
}

export default CommonDataTable;
