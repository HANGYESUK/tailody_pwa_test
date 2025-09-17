// ScheduleIconCard
import { memo, ReactNode } from "react";
import { Text } from "@repo/ui";

interface ScheduleIconCardProps {
  label: string;
  value: string;
  icon: ReactNode;
}

const ScheduleIconCard = ({ label, value, icon }: ScheduleIconCardProps) => {
  return (
    <div className="flex items-start justify-between rounded-lg p-6 border border-neutral-100">
      <div className={"flex flex-col items-start justify-between gap-2 w-full"}>
        <div>
          <Text size={"lg"} bold className="text-neutral-400 mb-1">
            {label}
          </Text>
        </div>
        <div>
          <Text size={"xl"} bold className="text-neutral-600 mb-1">
            {value}
          </Text>
        </div>
      </div>
      <div role="img" aria-label={value}>
        {icon}
      </div>
    </div>
  );
};

export default ScheduleIconCard;
