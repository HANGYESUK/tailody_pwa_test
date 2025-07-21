import { Card, Text } from "@repo/ui";
import React from "react";
import EnvChart from "./EnvChart.tsx";
import { METRIC_ENUM } from "@repo/api";
import { useQuery } from "@tanstack/react-query";
import { getNodeDetail, getNodeDetailByGroupId } from "@repo/api";
import { useAllGroups } from "@/hook/useAllGroups.ts";

interface EnvChatTabProps {
  nodeId: number;
}

const EnvChatTab = ({ nodeId }: EnvChatTabProps) => {
  const { selectedGroup } = useAllGroups();

  const { data: nodeDetail, isLoading: isNodeDetailLoading } = useQuery({
    queryKey: ["getNodeDetailByGroupId", nodeId, selectedGroup],
    queryFn: () =>
      getNodeDetailByGroupId({
        pathParams: { nodeId },
        queryParams: { groupId: selectedGroup?.id || -1 },
      }),
    enabled: selectedGroup?.id !== undefined,
  });

  return (
    <div className="grid grid-cols-2 gap-4 h-full min-h-0">
      {/* 온도 상태 */}
      <Card className="p-4 h-fit">
        <div className="flex justify-between items-center">
          <div className="flex-col items-center gap-2 w-full">
            <div>
              <Text variant="label" size="lg">
                온도상태
              </Text>
            </div>
          </div>
        </div>

        <div className={"h-full"}>
          <EnvChart envType={METRIC_ENUM.TEMPERATURE} nodeId={nodeId} />
        </div>
      </Card>

      {/* 습도 상태 */}
      <Card className="p-4 h-fit">
        <div className="flex justify-between items-center">
          <div className="flex-col items-center gap-2 w-full">
            <div>
              <Text variant="label" size="lg">
                습도상태
              </Text>
            </div>
          </div>
        </div>

        <div className={"h-full"}>
          <EnvChart envType={METRIC_ENUM.HUMIDITY} nodeId={nodeId} />
        </div>
      </Card>

      {/* 공기질 상태 */}
      <Card className="p-4 h-fit">
        <div className="flex justify-between items-center">
          <div className="flex-col items-center gap-2 w-full">
            <div>
              <Text variant="label" size="lg">
                공기질상태
              </Text>
            </div>
          </div>
        </div>

        <div className={"h-full"}>
          <EnvChart envType={METRIC_ENUM.DUST} nodeId={nodeId} />
        </div>
      </Card>

      {/* 소음 상태 */}
      <Card className="p-4 h-fit">
        <div className="flex justify-between items-center">
          <div className="flex-col items-center gap-2 w-full">
            <div>
              <Text variant="label" size="lg">
                소음상태
              </Text>
            </div>
          </div>
        </div>

        <div className={"h-full"}>
          <EnvChart envType={METRIC_ENUM.NOISE} nodeId={nodeId} />
        </div>
      </Card>
    </div>
  );
};

export default EnvChatTab;
