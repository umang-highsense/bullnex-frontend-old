import { Combobox } from "@headlessui/react";
import { useState } from "react";
import DataTable from "react-data-table-component";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/16/solid";

const markets = ["NSE", "MCX", "NOPT"];

type OpenSectionsType = {
  executeTrades: boolean;
};

const Customer = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [openSections, setOpenSections] = useState<OpenSectionsType>({
    executeTrades: true,
  });

  const toggleSection = (key: keyof OpenSectionsType) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredMarkets =
    query === ""
      ? markets
      : markets.filter((market) =>
        market.toLowerCase().includes(query.toLowerCase())
      );

  const columns = [
    {
      name: "Name",
      selector: (row: any) => row.name,
      sortable: true,
    },
    {
      name: "Login ID",
      cell: (row: any) => (
        <a
          href={`/user/${row.login_id}`}
          className="text-blue-600 hover:text-blue-800 underline"
        >
          {row.login_id}
        </a>
      ),
      sortable: true,
    },
    {
      name: "Broker",
      selector: (row: any) => row.broker,
      sortable: true,
    },
    {
      name: "Master",
      selector: (row: any) => row.master,
      sortable: true,
    },
    {
      name: "Join DateTime",
      selector: (row: any) => row.join_datea_time,
      sortable: true,
    },
    {
      name: "Action",
      cell: () => (
        <div className="flex flex-wrap gap-2">
          <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-2 rounded transition-colors">
            Edit
          </button>
          <button className="bg-teal-500 hover:bg-teal-600 text-white text-xs px-3 py-2 rounded transition-colors">
            Reset P
          </button>
          <button className="bg-indigo-500 hover:bg-indigo-600 text-white text-xs px-3 py-2 rounded transition-colors">
            Active
          </button>
          <button className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-2 rounded transition-colors">
            Clear L
          </button>
          <button className="bg-purple-600 hover:bg-purple-700 text-white text-xs px-3 py-2 rounded transition-colors">
            Ledger
          </button>
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
      minWidth: "380px",
    },
    {
      name: "Ledger View",
      cell: () => (
        <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 text-xs px-3 py-1 rounded">
          Ledger
        </button>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
  ];

  const data = [
    {
      name: "P6 - P3",
      login_id: "445863",
      broker: "SSS01(0), RRR(0)",
      master: "GANESH (JAYBHAI JAMNAGAR) 50-Dealer (gjj)",
      join_datea_time: "19-12-2023 10:01 PM",
    },
    {
      name: "Alpha - Beta",
      login_id: "552341",
      broker: "XYZ01(3), ABC(2)",
      master: "RAHUL (DELHI) 20-Dealer (rdl)",
      join_datea_time: "05-01-2024 09:30 AM",
    },
    {
      name: "Gamma - Delta",
      login_id: "778899",
      broker: "LMN01(1), OPQ(4)",
      master: "SURESH (MUMBAI) 10-Dealer (smu)",
      join_datea_time: "11-03-2024 03:15 PM",
    },
    {
      name: "Theta - Sigma",
      login_id: "998877",
      broker: "PQR01(0), TUV(1)",
      master: "RAJU (KOLKATA) 5-Dealer (rko)",
      join_datea_time: "22-04-2024 08:45 AM",
    },
  ];

  return (
    <section className="bg-[#ededff] py-6 mb-10 rounded-xl">
      <div className="container mx-auto px-4">
        <div className="flex justify-center">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-7xl">
            <div className="p-6">
              <h2 className="text-lg font-medium text-gray-800 mb-4">Customer Management</h2>

              {/* Filter Section */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
                {/* Master */}
                <div>
                  <label className="text-sm text-gray-600 block mb-1">Master</label>
                  <Combobox value={selected} onChange={setSelected}>
                    <div className="relative">
                      <Combobox.Input
                        className="w-full px-3 py-2 text-xs text-gray-700 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5B58EF]"
                        onChange={(event) => setQuery(event.target.value)}
                        onFocus={() => setOpen(true)}
                        onBlur={() => setTimeout(() => setOpen(false), 100)}
                        displayValue={(market: string) => market || ""}
                        placeholder="Select Master"
                      />
                      {open && (
                        <Combobox.Options className="absolute mt-1 max-h-60 w-full overflow-auto bg-white border border-gray-200 rounded-md shadow-lg z-10">
                          {filteredMarkets.map((market, index) => (
                            <Combobox.Option
                              key={index}
                              value={market}
                              className={({ active }) =>
                                `cursor-pointer px-4 py-2 text-xs ${active ? "bg-blue-100 text-gray-900" : "text-gray-900"
                                }`
                              }
                            >
                              {market}
                            </Combobox.Option>
                          ))}
                          {filteredMarkets.length === 0 && (
                            <div className="px-4 py-2 text-xs text-gray-500">
                              No results found.
                            </div>
                          )}
                        </Combobox.Options>
                      )}
                    </div>
                  </Combobox>
                </div>

                {/* Broker */}
                <div>
                  <label className="text-sm text-gray-600 block mb-1">Broker</label>
                  <Combobox value={selected} onChange={setSelected}>
                    <div className="relative">
                      <Combobox.Input
                        className="w-full px-3 py-2 text-xs text-gray-700 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5B58EF]"
                        onChange={(event) => setQuery(event.target.value)}
                        onFocus={() => setOpen(true)}
                        onBlur={() => setTimeout(() => setOpen(false), 100)}
                        displayValue={(market: string) => market || ""}
                        placeholder="Select Broker"
                      />
                      {open && (
                        <Combobox.Options className="absolute mt-1 max-h-60 w-full overflow-auto bg-white border border-gray-200 rounded-md shadow-lg z-10">
                          {filteredMarkets.map((market, index) => (
                            <Combobox.Option
                              key={index}
                              value={market}
                              className={({ active }) =>
                                `cursor-pointer px-4 py-2 text-xs ${active ? "bg-blue-100 text-gray-900" : "text-gray-900"
                                }`
                              }
                            >
                              {market}
                            </Combobox.Option>
                          ))}
                          {filteredMarkets.length === 0 && (
                            <div className="px-4 py-2 text-xs text-gray-500">
                              No results found.
                            </div>
                          )}
                        </Combobox.Options>
                      )}
                    </div>
                  </Combobox>
                </div>

                {/* Join Before */}
                <div>
                  <label className="text-sm text-gray-600 block mb-1">Join Before</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 text-xs text-gray-700 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5B58EF]"
                  />
                </div>

                {/* Join After */}
                <div>
                  <label className="text-sm text-gray-600 block mb-1">Join After</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 text-xs text-gray-700 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5B58EF]"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex items-end gap-1">
                  <button className="px-4 py-2 text-xs font-medium text-white bg-[#5B58EF] rounded-md hover:bg-[#4e4bd9] focus:outline-none focus:ring-2 focus:ring-[#5B58EF]">
                    Search
                  </button>
                  <button className="px-4 py-2 text-xs font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500">
                    Clear
                  </button>
                  <button className="px-4 py-1 text-xs font-small text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500">
                    + Add Account
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="mt-6 flex justify-center">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-7xl">
            <div className="flex justify-between items-center bg-[#5B58EF] p-3 rounded-t-lg">
              <div className="font-medium text-white">Customer Accounts</div>
              <button
                onClick={() => toggleSection("executeTrades")}
                className="text-white hover:text-gray-200"
              >
                {openSections.executeTrades ? (
                  <ChevronUpIcon className="h-5 w-5" />
                ) : (
                  <ChevronDownIcon className="h-5 w-5" />
                )}
              </button>
            </div>
            {openSections.executeTrades && (
              <div className="p-6">
                <div className="overflow-x-auto">
                  <DataTable
                    columns={columns}
                    data={data}
                    pagination
                    paginationPerPage={10}
                    paginationRowsPerPageOptions={[5, 10, 15, 20]}
                    paginationComponentOptions={{
                      rowsPerPageText: "Rows:",
                      rangeSeparatorText: "of",
                    }}
                    customStyles={{
                      headRow: {
                        style: {
                          backgroundColor: "#f9fafb",
                          color: "#374151",
                          borderBottom: "1px solid #e5e7eb",
                          fontSize: "0.875rem",
                          fontWeight: "600",
                        },
                      },
                      rows: {
                        style: {
                          fontSize: "0.875rem",
                          color: "#4b5563",
                          '&:nth-of-type(even)': {
                            backgroundColor: "#f9fafb",
                          },
                        },
                        highlightOnHoverStyle: {
                          backgroundColor: "#f3f4f6",
                        },
                      },
                      pagination: {
                        style: {
                          color: "#4b5563",
                          fontSize: "0.875rem",
                          borderTop: "1px solid #e5e7eb",
                          minHeight: "56px",
                        },
                      },
                      headCells: {
                        style: {
                          paddingLeft: "16px",
                          paddingRight: "16px",
                          paddingTop: "12px",
                          paddingBottom: "12px",
                        },
                      },
                      cells: {
                        style: {
                          paddingLeft: "16px",
                          paddingRight: "16px",
                          paddingTop: "12px",
                          paddingBottom: "12px",
                        },
                      },
                    }}
                    noDataComponent={
                      <div className="w-full text-center py-4 text-gray-500">
                        No records found.
                      </div>
                    }
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Customer;