import React from "react";
import { Account } from "../../components/common/Customer";

interface AccountCardProps {
  account: Account;
  isOn: boolean;
  onToggleLedger: () => void;
}

const AccountCard: React.FC<AccountCardProps> = ({ account, isOn, onToggleLedger }) => {
  return (
    <div>
      <div className="   rounded-xl dark:text-white text-black text-sm  w-full">
        <div className="space-y-1">
          <div><strong>Name:</strong> <span className="text-blue-600 dark:text-blue-200">{account.name}</span></div>
          <div className="flex justify-between">
            <div><strong>Login ID:</strong> <span className="text-yellow-600">{account.loginId}</span></div>
            <div><strong>Status:</strong> <span className={account.isActive ? "text-green-500" : "text-red-500"}>{account.isActive ? "Active" : "Inactive"}</span></div>
          </div>
          <div className="flex justify-between items-center">
            <div><strong>Broker:</strong> <span className="text-blue-600 dark:text-blue-200">{account.broker}</span></div>
            <div onClick={onToggleLedger} className={`cursor-pointer w-12 h-5 rounded-full flex items-center px-1 ${isOn ? "bg-green-500 justify-end" : "bg-red-400 justify-start"}`}>
              <div className="w-3 h-3 bg-white rounded-full shadow" />
            </div>
          </div>
          <div className="flex justify-between">
            <div><strong>Master:</strong> <span className="text-blue-600 dark:text-blue-200">{account.master}</span></div>
            <div><strong>Aco Type:</strong> <span className="text-blue-600 dark:text-blue-200">{account.acoType}</span></div>
          </div>
          <div className="flex justify-between">
            <div><strong>Join:</strong> <span className="text-blue-600 dark:text-blue-200">{account.joinDate}</span> </div>
            <div><strong>End:</strong> <span className="text-blue-600 dark:text-blue-200">{account.endDate}</span> </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountCard;
