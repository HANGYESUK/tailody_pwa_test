import { Card, Text } from "@repo/ui";
import React from "react";
import EnvChart from "./EnvChart.tsx";
import { METRIC_ENUM } from "@repo/api/@types/metric.ts";
import { useQuery } from "@tanstack/react-query";
import { getNodeDetail, getNodeDetailByGroupId } from "@repo/api";
import { useGroups } from "@/hook/useGroups.ts";

interface EnvChatTabProps {
  nodeId: number;
}

const EnvChatTab = ({ nodeId }: EnvChatTabProps) => {
  const { selectedGroup } = useGroups();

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
    <div className="grid grid-cols-2 gap-6 min-h-full">
      {/* 온도 상태 */}
      <Card className="p-4 h-fit">
        <div className="flex justify-between items-center mb-4">
          <div className="flex-col items-center gap-2 w-full">
            <div>
              <Text variant="label" size="lg">
                온도상태
              </Text>
            </div>
          </div>
        </div>

        <div>
          <EnvChart envType={METRIC_ENUM.TEMPERATURE} nodeId={nodeId} />
        </div>
      </Card>

      {/* 습도 상태 */}
      <Card className="p-4 h-fit">
        <div className="flex justify-between items-center mb-4">
          <div className="flex-col items-center gap-2 w-full">
            <div>
              <Text variant="label" size="lg">
                습도상태
              </Text>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <EnvChart envType={METRIC_ENUM.HUMIDITY} nodeId={nodeId} />
        </div>
      </Card>

      {/* 공기질 상태 */}
      <Card className="p-4 h-fit">
        <div className="flex justify-between items-center mb-4">
          <div className="flex-col items-center gap-2 w-full">
            <div>
              <Text variant="label" size="lg">
                공기질상태
              </Text>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <EnvChart envType={METRIC_ENUM.DUST} nodeId={nodeId} />
        </div>
      </Card>

      {/* 소음 상태 */}
      <Card className="p-4 h-fit">
        <div className="flex justify-between items-center mb-4">
          <div className="flex-col items-center gap-2 w-full">
            <div>
              <Text variant="label" size="lg">
                소음상태
              </Text>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <EnvChart envType={METRIC_ENUM.NOISE} nodeId={nodeId} />
        </div>
      </Card>
    </div>
  );
};

export default EnvChatTab;
