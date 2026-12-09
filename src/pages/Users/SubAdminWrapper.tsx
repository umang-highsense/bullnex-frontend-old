import React from "react";
import SubAdminCard from "./SubAdminCard";
import SubAdminActions from "./SubAdminActions";

type SubAdmin = {
  name: string;
  loginId: number;
  master: string;
  joinDate: string;
};

type Props = {
  subAdmin: SubAdmin;
  isActive: boolean;
  onToggleActive: () => void;
  onResetP: () => void;
  onClearL: () => void;
};

const SubAdminWrapper: React.FC<Props> = ({
  subAdmin,
  isActive,
  onToggleActive,
  onResetP,
  onClearL,
}) => {
  return (
    <SubAdminCard
      name={subAdmin.name}
      loginId={subAdmin.loginId}
      master={subAdmin.master}
      joinDate={subAdmin.joinDate}
    >
      <SubAdminActions
        isActive={isActive}
        onToggleActive={onToggleActive}
        onResetP={onResetP}
        onClearL={onClearL}
      />
    </SubAdminCard>
  );
};

export default SubAdminWrapper;
