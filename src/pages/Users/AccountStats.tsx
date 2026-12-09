import React from "react";
// import { Account } from "../../components/common/Sub_Master";
interface Props {
  client: number;
  Broker: number;
  dealer: number;
  Master: number;
  suparmaster: number;
  showSuparmaster?: boolean;
}

const AccountStats: React.FC<Props> = ({ client, Broker, dealer, Master, suparmaster, showSuparmaster }) => (
  <div className="flex flex-wrap gap-2 pt-4 text-black dark:text-white">
    <div><strong>Client:</strong> <span className="text-yellow-600">{client}</span></div>
    <div><strong>Broker:</strong> <span className="text-yellow-600">{Broker}</span></div>
    <div><strong>Dealer:</strong> <span className="text-yellow-600">{dealer}</span></div>
    <div><strong>Master:</strong> <span className="text-yellow-600">{Master}</span></div>
     {showSuparmaster && (
      <div><strong>Super Master:</strong> <span className="text-yellow-600">{suparmaster}</span></div>
    )}
  </div>
);

export default AccountStats;
