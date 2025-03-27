import * as React from "react";
import { Text } from "@repo/ui";

export interface InfoRowProps {
  label: string;
  value?: number | string;
  unit?: string;
  icon?: React.ReactNode;
  button?: React.ReactNode;
}

const InfoRow = ({ label, value, unit, icon, button }: InfoRowProps) => {
  return (
    <div className="flex h-[46px] items-center justify-between rounded-xl border border-neutral-50 bg-white px-3 py-2">
      <div className="flex items-center gap-2">
        {icon}
        <Text className={"flex-1 text-xs"}>{label}</Text>
      </div>

      {button ?? (
        <div className="flex items-center gap-0.5">
          <Text variant={"secondary"} size={"xs"}>
            {value || "- "}
          </Text>
          {unit && <span className="text-xs">{unit}</span>}
        </div>
      )}
    </div>
  );
};

export default InfoRow;
