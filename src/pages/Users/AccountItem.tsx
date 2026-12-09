import React from "react";
import AccountCard from "./AccountCard";
import AccountActions from "./AccountActions";
import AccountStats from "./AccountStats";
import { Account } from "../../components/common/Sub_Master";

interface AccountItemProps {
  account: Account;
   index: number;
   isOn: boolean;
   onToggleLedger: (index: number) => void;
   onToggleActive: (index: number) => void;
   onEdit: (index: number) => void;
   onResetP: (index: number) => void;
   onClearL: (index: number) => void;
   onLedger: (index: number) => void;
  showDeactivate?: boolean;
   showSuparmaster?: boolean;
}


const AccountItem: React.FC<AccountItemProps> = ({
  account,
    isOn,
    index,
    onToggleLedger,
  onToggleActive,
  onEdit,
  onResetP,
  onClearL,
  onLedger,
  showDeactivate,
    showSuparmaster = false,
}) => {
  return (
      <div className="rounded-md p-[1px] bg-white dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
    <div className="p-4 border rounded-lg shadow dark:border-gray-700 bg-white  dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] space-y-3">
        
      <AccountCard account={account} isOn={isOn} onToggleLedger={() => onToggleLedger(index)} />
       <AccountStats
        client={account.client}
        Broker={account.Broker}
        dealer={account.dealer}
        Master={account.Master}
        suparmaster={account.suparmaster}
          showSuparmaster={showSuparmaster}
      />
      <AccountActions
         isActive={account.isActive}
       
          onToggleActive={() => onToggleActive(index)}
          onEdit={() => onEdit(index)}
          onResetP={() => onResetP(index)}
          onClearL={() => onClearL(index)}
          onLedger={() => onLedger(index)}
         showDeactivate={showDeactivate}
      />
      </div>
     
    </div>
  );
};

export default AccountItem;
