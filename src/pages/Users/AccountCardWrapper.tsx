import React from "react";
import AccountCard from "./AccountCard";
import AccountActions from "./AccountActions";
import { Account } from "../../components/common/Customer";

interface WrapperProps {
  account: Account;
  index: number;
  isOn: boolean;
  onToggleLedger: (index: number) => void;
  onToggleActive: (index: number) => void;
  onEdit: (index: number) => void;
  onResetP: (index: number) => void;
  onClearL: (index: number) => void;
  onLedger: (index: number) => void;
}

const AccountCardWrapper: React.FC<WrapperProps> = ({
  account,
  index,
  isOn,
  onToggleLedger,
  onToggleActive,
  onEdit,
  onResetP,
  onClearL,
  onLedger,
}) => {
  return (
    <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b] w-full">
      <div className="bg-white dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] shadow-lg rounded-xl p-3 text-sm border dark:border-gray-700 w-full space-y-4">
        
        {/* Card content */}
        <AccountCard
          account={account}
          isOn={isOn}
          onToggleLedger={() => onToggleLedger(index)}
        />

        {/* Actions are now inside the same card box */}
        <AccountActions
          isActive={account.isActive}
          onToggleActive={() => onToggleActive(index)}
          onEdit={() => onEdit(index)}
          onResetP={() => onResetP(index)}
          onClearL={() => onClearL(index)}
          onLedger={() => onLedger(index)}
        />
      </div>
    </div>
  );
};

export default AccountCardWrapper;
