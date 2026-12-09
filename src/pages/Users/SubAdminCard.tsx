import React from "react";

type SubAdminCardProps = {
  name: string;
  loginId: number;
  master: string;
  joinDate: string;
  children?: React.ReactNode;
};

const SubAdminCard: React.FC<SubAdminCardProps> = ({
  name,
  loginId,
  master,
  joinDate,
  children,
}) => {
  return (
    <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
      <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] shadow-lg rounded-xl p-4 text-sm border dark:border-gray-700">
        <div className="space-y-1">
          <div>
            <strong>Sub Admin Name:</strong>{" "}
            <span className="text-blue-600 dark:text-blue-200">{name}</span>
          </div>
          <div>
            <strong>Sub Admin ID:</strong>{" "}
            <span className="text-yellow-600 font-semibold">{loginId}</span>
          </div>
          <div>
            <strong>Master:</strong>{" "}
            <span className="text-blue-600 dark:text-blue-200">{master}</span>
          </div>
          <div>
            <strong>Join Date:</strong>{" "}
            <span className="text-blue-600 dark:text-blue-200">{joinDate}</span>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
};

export default SubAdminCard;
