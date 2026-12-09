
import React, { useState, } from "react";
// import { FiSearch } from "react-icons/fi";
interface FormState {
    master: string;
    client: string;
    userType: string;
    userStatus: string;
    startDate: string;
    endDate: string;
    clientCode: string;
}





const ReportFilter: React.FC = () => {
    const [reportType, setReportType] = useState("Cash");
    // const [searchText, setSearchText] = useState("");
    const [form, setForm] = useState<FormState>({
        master: "",
        client: "",
        userType: "",
        userStatus: "",
        startDate: "",
        endDate: "",
        clientCode: "",
    });


    const handleSearch = () => {
        console.log("Search data:", form);
    };

    const handleClear = () => {
        setForm({
            master: "",
            client: "",
            userType: "",
            userStatus: "",
            startDate: "",
            endDate: "",
            clientCode: "",
        });
    };
     const handleChange = (
              e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
          ) => {
              const { name, value } = e.target;
              setForm((prev) => ({ ...prev, [name]: value }));
          };
   

    return (
    <>    
    <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
        <div className=" bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] p-6 rounded-xl text-black dark:text-white shadow-lg border border-gray-300 dark:border-gray-600 w-full">
            <div className="flex flex-col md:flex-row md:items-center  md:justify-between my-4 gap-4 w-full md:w-auto">
                {/* Report Type Section */}
                <div className="flex flex-wrap items-center  gap-3">    
                    <span className="text-sm">Report Type:</span>
                    {["Cash", "Deposit", "Settlement"].map((type) => (
                        <label key={type} className="flex items-center gap-1 text-sm cursor-pointer">
                            <input
                                type="radio"
                                name="reportType"
                                value={type}
                                checked={reportType === type}
                                onChange={() => setReportType(type)}
                                className="accent-blue-500"
                            />
                            {type}
                        </label>
                    ))}
                </div>

            
            </div>
            <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                 <div>
              <label className="block text-sm mb-1">Client</label>
              <div className="rounded-md p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] ">
              <input
                type="text"
                name="client"
                value={form.client}
                onChange={handleChange}
                placeholder="Search client"
                className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] dark:text-white border border-gray-300 dark:border-gray-600 rounded px-3 py-2 w-full"
              />
              </div>
            </div>
                <div className="flex flex-wrap gap-4 mt-5">
                    <button
                        onClick={handleSearch}
                        className="bg-indigo-600 hover:bg-indigo-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] px-6 py-1 rounded text-white font-semibold"
                    >
                        Search
                    </button>
                    <button
                        onClick={handleClear}
                        className="bg-transparent border dark:border-white px-6 py-2 rounded  dark:text-white font-semibold"
                    >
                        Clear
                    </button>

                </div>
            </div>

        </div>
    </div>    
     
    </>
    );
};

export default ReportFilter;
